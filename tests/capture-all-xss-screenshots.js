const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('../app/node_modules/playwright-core');

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3099';
const TARGET_BUILD = process.env.TARGET_BUILD || 'fixed';
const FULL_SCREEN = process.env.FULL_SCREEN === 'true';
const ROOT = path.resolve(__dirname, '..');
const DESKTOP_PS1 = path.join(__dirname, 'capture-desktop.ps1');

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function captureDesktop(outPath) {
  execFileSync(
    'powershell',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', DESKTOP_PS1, '-OutPath', outPath],
    { stdio: 'ignore' }
  );
}

async function annotateAndScreenshot(page, outPath, url, dialogMsg) {
  await page.evaluate(
    ({ u, msg }) => {
      const bar = document.createElement('div');
      bar.textContent = `URL: ${u} | JS Dialog: ${msg ? 'TRIGGERED (' + msg + ')' : 'NONE (Blocked / Encoded)'}`;
      bar.style.cssText =
        'background:#1e293b;color:#f8fafc;padding:8px 12px;border-radius:6px;font-family:monospace;font-size:12px;margin-bottom:12px;word-break:break-all;border:1px solid #475569;';
      document.body.prepend(bar);
    },
    { u: url, msg: dialogMsg }
  );
  await page.screenshot({ path: outPath, fullPage: true });
}

async function main() {
  const reflected = JSON.parse(fs.readFileSync(path.join(__dirname, 'xss/reflected-xss.json'), 'utf8'));
  const stored = JSON.parse(fs.readFileSync(path.join(__dirname, 'xss/stored-xss.json'), 'utf8'));
  const dom = JSON.parse(fs.readFileSync(path.join(__dirname, 'xss/dom-xss.json'), 'utf8'));

  for (const dir of ['reflected-xss', 'stored-xss', 'dom-xss']) {
    fs.mkdirSync(path.join(ROOT, 'evidence', TARGET_BUILD, dir), { recursive: true });
  }

  const headless = FULL_SCREEN ? false : process.env.HEADLESS !== 'false';
  const slowMo = Number(process.env.SLOW_MO || (headless ? 0 : 600));
  const browser = await chromium.launch({
    channel: 'msedge',
    headless,
    slowMo,
    args: headless ? [] : ['--start-maximized']
  });
  const context = await browser.newContext({
    viewport: headless ? { width: 1024, height: 720 } : null
  });
  const page = await context.newPage();

  let lastDialog = null;
  let activeTestId = null;
  let activeCapturePath = null;
  let capturedDuringDialog = false;

  page.on('dialog', async (dialog) => {
    const msg = dialog.message();
    lastDialog = msg;
    if (FULL_SCREEN && activeCapturePath && !capturedDuringDialog && (!activeTestId || msg.includes(activeTestId))) {
      await sleep(350);
      captureDesktop(activeCapturePath);
      capturedDuringDialog = true;
    }
    try {
      await dialog.dismiss();
    } catch (_err) {
      // Ignore if dialog/iframe already closed
    }
  });

  const results = [];

  // Warm up browser cache so /styles.css is cached before running payloads
  await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });

  // 1. Reflected XSS
  for (const tc of reflected) {
    activeCapturePath = null;
    activeTestId = null;
    await page.goto(`${BASE_URL}/search`, { waitUntil: 'networkidle' });

    lastDialog = null;
    capturedDuringDialog = false;
    activeTestId = tc.id;
    const outPath = path.join(ROOT, 'evidence', TARGET_BUILD, 'reflected-xss', `${tc.id}.png`);
    activeCapturePath = outPath;
    await page.fill('#q', tc.payload);
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle' }),
      page.click('form[action="/search"] button[type="submit"]')
    ]);
    const url = page.url();
    if (FULL_SCREEN) {
      if (!capturedDuringDialog) {
        await sleep(350);
        captureDesktop(outPath);
      }
    } else {
      await annotateAndScreenshot(page, outPath, url, lastDialog);
    }
    activeCapturePath = null;
    results.push({ id: tc.id, build: TARGET_BUILD, dialogTriggered: Boolean(lastDialog), dialogMsg: lastDialog });
  }

  // 2. Stored XSS
  for (const tc of stored) {
    activeCapturePath = null;
    activeTestId = null;
    await page.goto(`${BASE_URL}/comments`, { waitUntil: 'networkidle' });

    lastDialog = null;
    capturedDuringDialog = false;
    activeTestId = tc.id;
    const outPath = path.join(ROOT, 'evidence', TARGET_BUILD, 'stored-xss', `${tc.id}.png`);
    activeCapturePath = outPath;

    await page.fill('#text', tc.payload);
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle' }),
      page.click('form[action="/comments"] button[type="submit"]')
    ]);

    if (FULL_SCREEN) {
      if (!capturedDuringDialog) {
        await sleep(350);
        captureDesktop(outPath);
      }
    } else {
      await annotateAndScreenshot(page, outPath, page.url(), lastDialog);
    }
    activeCapturePath = null;
    results.push({ id: tc.id, build: TARGET_BUILD, dialogTriggered: Boolean(lastDialog), dialogMsg: lastDialog });
  }

  // 3. DOM-based XSS
  for (const tc of dom) {
    lastDialog = null;
    capturedDuringDialog = false;
    activeTestId = tc.id;
    const outPath = path.join(ROOT, 'evidence', TARGET_BUILD, 'dom-xss', `${tc.id}.png`);
    activeCapturePath = outPath;
    const url = tc.target.includes('#')
      ? `${BASE_URL}/#${encodeURIComponent(tc.payload)}`
      : `${BASE_URL}/?msg=${encodeURIComponent(tc.payload)}`;
    await page.goto(url, { waitUntil: 'networkidle' });
    if (FULL_SCREEN) {
      if (!capturedDuringDialog) {
        await sleep(350);
        captureDesktop(outPath);
      }
    } else {
      await annotateAndScreenshot(page, outPath, url, lastDialog);
    }
    activeCapturePath = null;
    results.push({ id: tc.id, build: TARGET_BUILD, dialogTriggered: Boolean(lastDialog), dialogMsg: lastDialog });
  }

  await browser.close();
  console.log(JSON.stringify(results, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
