const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('../app/node_modules/playwright-core');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const ATTACKER_URL = process.env.ATTACKER_URL || 'http://127.0.0.1:4000';
const SLOW_MO = Number(process.env.SLOW_MO || 500);
const ROOT = path.resolve(__dirname, '..');
const DESKTOP_PS1 = path.join(__dirname, 'capture-desktop.ps1');

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function captureDesktop(relOutPath) {
  const fullPath = path.join(ROOT, relOutPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  execFileSync(
    'powershell',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', DESKTOP_PS1, '-OutPath', fullPath],
    { stdio: 'ignore' }
  );
  return relOutPath;
}

async function main() {
  // Verify target is the Fixed Build before running
  const healthRes = await fetch(`${BASE_URL}/health`);
  const health = await healthRes.json();
  if (health.build !== 'fixed') {
    throw new Error(`Expected FIXED build at ${BASE_URL}, but /health returned build="${health.build}".`);
  }

  const reflected = JSON.parse(fs.readFileSync(path.join(__dirname, 'xss/reflected-xss.json'), 'utf8'));
  const stored = JSON.parse(fs.readFileSync(path.join(__dirname, 'xss/stored-xss.json'), 'utf8'));
  const dom = JSON.parse(fs.readFileSync(path.join(__dirname, 'xss/dom-xss.json'), 'utf8'));

  const browser = await chromium.launch({
    channel: 'msedge',
    headless: false,
    slowMo: SLOW_MO,
    args: ['--start-maximized']
  });
  const context = await browser.newContext({ viewport: null });
  const page = await context.newPage();

  let dialogFired = false;
  page.on('dialog', async (dialog) => {
    dialogFired = true;
    try {
      await dialog.dismiss();
    } catch (_err) {
      // ignore
    }
  });

  const summary = [];

  // 0. Warm up home page and sign in as alice
  await page.goto(`${BASE_URL}/login`, { waitUntil: 'networkidle' });
  await page.fill('#username', 'alice');
  await page.fill('#password', 'alice123');
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }),
    page.click('form[action="/login"] button[type="submit"]')
  ]);

  // 1. Reflected XSS (XSS-REF-01..05) -> evidence/fixed/xss-retests/
  for (const tc of reflected) {
    dialogFired = false;
    await page.goto(`${BASE_URL}/search`, { waitUntil: 'networkidle' });
    await page.fill('#q', tc.payload);
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle' }),
      page.click('form[action="/search"] button[type="submit"]')
    ]);
    await sleep(400);
    const shot = captureDesktop(`evidence/fixed/xss-retests/reflected-xss/${tc.id}.png`);
    summary.push({ id: tc.id, blocked: !dialogFired, screenshot: shot });
  }

  // 2. Stored XSS (XSS-STR-01..05) -> evidence/fixed/xss-retests/stored-xss/
  for (const tc of stored) {
    dialogFired = false;
    await page.goto(`${BASE_URL}/comments`, { waitUntil: 'networkidle' });
    await page.fill('#text', tc.payload);
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle' }),
      page.click('form[action="/comments"] button[type="submit"]')
    ]);
    await sleep(400);
    const shot = captureDesktop(`evidence/fixed/xss-retests/stored-xss/${tc.id}.png`);
    summary.push({ id: tc.id, blocked: !dialogFired, screenshot: shot });
  }

  // 3. DOM-based XSS (XSS-DOM-01..05) -> evidence/fixed/xss-retests/dom-xss/
  for (const tc of dom) {
    dialogFired = false;
    const url = tc.target.includes('#')
      ? `${BASE_URL}/#${encodeURIComponent(tc.payload)}`
      : `${BASE_URL}/?msg=${encodeURIComponent(tc.payload)}`;
    await page.goto(url, { waitUntil: 'networkidle' });
    await sleep(400);
    const shot = captureDesktop(`evidence/fixed/xss-retests/dom-xss/${tc.id}.png`);
    summary.push({ id: tc.id, blocked: !dialogFired, screenshot: shot });
  }

  // 4. CSRF-01 (Cross-site from 127.0.0.1:4000 -> localhost:3000/change-email) -> evidence/fixed/csrf-retests/
  await page.goto(ATTACKER_URL, { waitUntil: 'networkidle' });
  await sleep(400);
  const attackerShot = captureDesktop('evidence/fixed/csrf-retests/CSRF-01_attacker_site.png');

  const [csrfResp] = await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }),
    page.click('#csrf-form button[type="submit"]')
  ]);
  await sleep(400);
  const csrfBlockedShot = captureDesktop('evidence/fixed/csrf-retests/CSRF-01_blocked.png');
  summary.push({
    id: 'CSRF-01',
    blocked: csrfResp.status() === 401 || csrfResp.status() === 403,
    httpStatus: csrfResp.status(),
    screenshots: [attackerShot, csrfBlockedShot]
  });

  // 5. CHAIN-01 (Stored-XSS-to-CSRF) -> evidence/fixed/csrf-retests/
  dialogFired = false;
  await page.goto(`${BASE_URL}/comments`, { waitUntil: 'networkidle' });
  const chainPayload = `<img src=x onerror="fetch('/change-email',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'email=chained@attacker.test'})">`;
  await page.fill('#text', chainPayload);
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }),
    page.click('form[action="/comments"] button[type="submit"]')
  ]);
  await page.goto(`${BASE_URL}/profile`, { waitUntil: 'networkidle' });
  await sleep(400);
  const profileText = await page.locator('body').innerText();
  const chainBlocked = !profileText.includes('chained@attacker.test');
  const chainShot = captureDesktop('evidence/fixed/csrf-retests/CHAIN-01_blocked.png');
  summary.push({ id: 'CHAIN-01', blocked: chainBlocked, screenshot: chainShot });

  // 6. TC-01 Legitimate Change Email (with valid _csrf token) -> evidence/fixed/regression-tests/
  await page.goto(`${BASE_URL}/change-email`, { waitUntil: 'networkidle' });
  await page.fill('#email', 'alice.verified@shop.test');
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }),
    page.click('form[action="/change-email"] button[type="submit"]')
  ]);
  await sleep(400);
  const regText = await page.locator('body').innerText();
  const regPass = regText.includes('alice.verified@shop.test');
  const regShot = captureDesktop('evidence/fixed/regression-tests/TC-01_legitimate_email_change.png');
  summary.push({ id: 'TC-01', pass: regPass, screenshot: regShot });

  await browser.close();
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
