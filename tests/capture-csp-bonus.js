const path = require('path');
const fs = require('fs');
const { chromium } = require('../app/node_modules/playwright-core');

const BASE_URL = 'http://localhost:3000';
const CSP_DIR = path.resolve(__dirname, '../evidence/fixed/csp-reports');
const REG_DIR = path.resolve(__dirname, '../evidence/fixed/regression-tests');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

async function main() {
  fs.mkdirSync(CSP_DIR, { recursive: true });
  fs.mkdirSync(REG_DIR, { recursive: true });

  const browser = await chromium.launch({
    executablePath: EDGE_PATH,
    headless: true
  });

  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 820 } });
    const page = await context.newPage();

    const payload = encodeURIComponent('<base href="http://127.0.0.1:4000/">');

    // 1. Weak CSP (missing base-uri) -> Bypass succeeds
    await page.goto(`${BASE_URL}/csp-bypass-lab?variant=weak&inject=${payload}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    const weakBypassed = await page.evaluate(() => Boolean(window.__CSP_BYPASS_EXECUTED__));
    await page.screenshot({ path: path.join(CSP_DIR, 'CSP_BYPASS_01_weak_bypassed.png'), fullPage: true });
    console.log(`[1] Weak CSP bypass executed: ${weakBypassed}`);

    // 2. Hardened CSP (base-uri 'self' + script-src 'self') -> Bypass blocked & reported
    await page.goto(`${BASE_URL}/csp-bypass-lab?variant=hardened&inject=${payload}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200); // allow async browser POST /csp-report
    const hardenedBypassed = await page.evaluate(() => Boolean(window.__CSP_BYPASS_EXECUTED__));
    await page.screenshot({ path: path.join(CSP_DIR, 'CSP_BYPASS_02_hardened_blocked.png'), fullPage: true });
    console.log(`[2] Hardened CSP bypass executed (expect false): ${hardenedBypassed}`);

    // 3. CSP Report-Only & Violation Dashboard
    await page.goto(`${BASE_URL}/csp-dashboard`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(CSP_DIR, 'CSP_DASHBOARD_live.png'), fullPage: true });
    const apiResp = await page.request.get(`${BASE_URL}/csp-dashboard/api`);
    const apiJson = await apiResp.json();
    console.log(`[3] Dashboard API total violations: ${apiJson.total}`);

    // 4. Bonus polish: TC-01 benign comment screenshot
    await page.goto(`${BASE_URL}/login`, { waitUntil: 'networkidle' });
    await page.fill('input[name="username"]', 'alice');
    await page.fill('input[name="password"]', 'alice123');
    await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle' }), page.click('button[type="submit"]')]);
    await page.goto(`${BASE_URL}/comments`, { waitUntil: 'networkidle' });
    await page.fill('textarea[name="text"]', 'TC-01 verified benign comment renders safely after all 6 fixes.');
    await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle' }), page.click('form[action="/comments"] button[type="submit"]')]);
    await page.screenshot({ path: path.join(REG_DIR, 'TC-01_benign_comment.png'), fullPage: true });
    console.log('[4] Captured TC-01 benign comment screenshot.');

    if (!weakBypassed || hardenedBypassed) {
      throw new Error(`Unexpected bypass test result: weakBypassed=${weakBypassed}, hardenedBypassed=${hardenedBypassed}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
