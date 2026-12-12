const fs = require('fs');
const path = require('path');
const { chromium } = require('../app/node_modules/playwright-core');

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3099';
const TARGET_BUILD = process.env.TARGET_BUILD || 'fixed';
const ROOT = path.resolve(__dirname, '..');

const CASES = [
  { id: 'XSS-DOM-01', mode: 'query', marker: '<b>XSS-DOM-01_MARKER</b>', tag: 'b' },
  { id: 'XSS-DOM-02', mode: 'query', marker: '<u>XSS-DOM-02_MARKER</u>', tag: 'u' },
  { id: 'XSS-DOM-03', mode: 'hash', marker: '<i>XSS-DOM-03_MARKER</i>', tag: 'i' },
  { id: 'XSS-DOM-04', mode: 'query', marker: '<mark>XSS-DOM-04_MARKER</mark>', tag: 'mark' },
  { id: 'XSS-DOM-05', mode: 'query', marker: '<s>XSS-DOM-05_MARKER</s>', tag: 's' }
];

async function main() {
  const outDir = path.join(ROOT, 'evidence', TARGET_BUILD, 'dom-xss');
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage({ viewport: { width: 1024, height: 720 } });
  const results = [];

  for (const tc of CASES) {
    const url =
      tc.mode === 'hash'
        ? `${BASE_URL}/#${encodeURIComponent(tc.marker)}`
        : `${BASE_URL}/?msg=${encodeURIComponent(tc.marker)}`;

    await page.goto(url, { waitUntil: 'networkidle' });

    const htmlElementCount = await page.locator(`#dom-welcome ${tc.tag}`).count();
    const bannerText = await page.locator('#dom-welcome').innerText();

    // Display the active URL cleanly at the top of the viewport for screenshot evidence
    await page.evaluate((currentUrl) => {
      const bar = document.createElement('div');
      bar.textContent = 'URL: ' + currentUrl;
      bar.style.cssText =
        'background:#1e293b;color:#f8fafc;padding:8px 12px;border-radius:6px;font-family:monospace;font-size:12px;margin-bottom:12px;word-break:break-all;border:1px solid #475569;';
      document.body.prepend(bar);
    }, url);

    const screenshotPath = path.join(outDir, `${tc.id}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true });

    results.push({
      id: tc.id,
      build: TARGET_BUILD,
      url,
      renderedAsHtml: htmlElementCount > 0,
      bannerText,
      screenshot: `evidence/${TARGET_BUILD}/dom-xss/${tc.id}.png`
    });
  }

  await browser.close();
  console.log(JSON.stringify(results, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
