const fs = require('fs');
const path = require('path');
const { chromium } = require('../app/node_modules/playwright-core');

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3099';
const TARGET_BUILD = process.env.TARGET_BUILD || 'fixed';
const ROOT = path.resolve(__dirname, '..');

const CASES = [
  { id: 'XSS-REF-01', marker: '<b>XSS-REF-01_MARKER</b>', tag: 'b' },
  { id: 'XSS-REF-02', marker: '<u>XSS-REF-02_MARKER</u>', tag: 'u' },
  { id: 'XSS-REF-03', marker: '<i>XSS-REF-03_MARKER</i>', tag: 'i' },
  { id: 'XSS-REF-04', marker: '<mark>XSS-REF-04_MARKER</mark>', tag: 'mark' },
  { id: 'XSS-REF-05', marker: '<s>XSS-REF-05_MARKER</s>', tag: 's' }
];

async function main() {
  const outDir = path.join(ROOT, 'evidence', TARGET_BUILD, 'reflected-xss');
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage({ viewport: { width: 1024, height: 720 } });
  const results = [];

  for (const tc of CASES) {
    await page.goto(`${BASE_URL}/search`, { waitUntil: 'networkidle' });
    await page.fill('#q', tc.marker);
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle' }),
      page.click('button[type="submit"]')
    ]);

    const htmlElementCount = await page.locator(`h2 code ${tc.tag}`).count();
    const headingText = await page.locator('h2').innerText();
    const screenshotPath = path.join(outDir, `${tc.id}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true });

    results.push({
      id: tc.id,
      build: TARGET_BUILD,
      renderedAsHtml: htmlElementCount > 0,
      headingText,
      screenshot: `evidence/${TARGET_BUILD}/reflected-xss/${tc.id}.png`
    });
  }

  await browser.close();
  console.log(JSON.stringify(results, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
