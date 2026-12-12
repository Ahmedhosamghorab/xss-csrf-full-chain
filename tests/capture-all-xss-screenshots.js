const fs = require('fs');
const path = require('path');
const { chromium } = require('../app/node_modules/playwright-core');

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3099';
const TARGET_BUILD = process.env.TARGET_BUILD || 'fixed';
const ROOT = path.resolve(__dirname, '..');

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

  const headless = process.env.HEADLESS !== 'false';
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
  page.on('dialog', async (dialog) => {
    lastDialog = dialog.message();
    await dialog.dismiss();
  });

  const results = [];

  // 1. Reflected XSS
  for (const tc of reflected) {
    lastDialog = null;
    const url = `${BASE_URL}/search?q=${encodeURIComponent(tc.payload)}`;
    await page.goto(url, { waitUntil: 'networkidle' });
    const outPath = path.join(ROOT, 'evidence', TARGET_BUILD, 'reflected-xss', `${tc.id}.png`);
    await annotateAndScreenshot(page, outPath, url, lastDialog);
    results.push({ id: tc.id, build: TARGET_BUILD, dialogTriggered: Boolean(lastDialog), dialogMsg: lastDialog });
  }

  // 2. Stored XSS
  for (const tc of stored) {
    lastDialog = null;
    await page.goto(`${BASE_URL}/comments`, { waitUntil: 'networkidle' });
    await page.fill('#text', tc.payload);
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle' }),
      page.click('form[action="/comments"] button[type="submit"]')
    ]);
    const outPath = path.join(ROOT, 'evidence', TARGET_BUILD, 'stored-xss', `${tc.id}.png`);
    await annotateAndScreenshot(page, outPath, page.url(), lastDialog);
    results.push({ id: tc.id, build: TARGET_BUILD, dialogTriggered: Boolean(lastDialog), dialogMsg: lastDialog });
  }

  // 3. DOM-based XSS
  for (const tc of dom) {
    lastDialog = null;
    const url = tc.target.includes('#')
      ? `${BASE_URL}/#${encodeURIComponent(tc.payload)}`
      : `${BASE_URL}/?msg=${encodeURIComponent(tc.payload)}`;
    await page.goto(url, { waitUntil: 'networkidle' });
    const outPath = path.join(ROOT, 'evidence', TARGET_BUILD, 'dom-xss', `${tc.id}.png`);
    await annotateAndScreenshot(page, outPath, url, lastDialog);
    results.push({ id: tc.id, build: TARGET_BUILD, dialogTriggered: Boolean(lastDialog), dialogMsg: lastDialog });
  }

  await browser.close();
  console.log(JSON.stringify(results, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
