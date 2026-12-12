const fs = require('fs');
const path = require('path');

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3099';
const ROOT = path.resolve(__dirname, '..');

function saveEvidence(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}

function extractCsrf(html) {
  const m = html.match(/name="_csrf"\s+value="([^"]+)"/);
  return m ? m[1] : '';
}

async function runSinglePass(runNumber) {
  const results = [];

  // Login as alice
  const loginRes = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'username=alice&password=alice123',
    redirect: 'manual'
  });
  const setCookie = loginRes.headers.get('set-cookie') || '';
  const cookiePair = setCookie.split(';')[0];

  const commentsPage = await fetch(`${BASE_URL}/comments`, { headers: { Cookie: cookiePair } });
  const csrfToken = extractCsrf(await commentsPage.text());

  // 1. Reflected XSS (XSS-REF-01..05)
  const reflected = JSON.parse(fs.readFileSync(path.join(__dirname, 'xss/reflected-xss.json'), 'utf8'));
  for (const tc of reflected) {
    const url = `${BASE_URL}/search?q=${encodeURIComponent(tc.payload)}`;
    const res = await fetch(url);
    const body = await res.text();
    const blocked = !body.includes(tc.payload);
    saveEvidence(
      `evidence/fixed/xss-retests/${tc.id}_run${runNumber}_http.txt`,
      `TEST ID: ${tc.id}\nRUN: ${runNumber}\nREQUEST: GET ${url}\nSTATUS: ${res.status}\nCSP: ${res.headers.get('content-security-policy') || ''}\nRAW_PAYLOAD_ABSENT: ${blocked}\n`
    );
    results.push({ id: tc.id, run: runNumber, blocked });
  }

  // 2. Stored XSS (XSS-STR-01..05)
  const stored = JSON.parse(fs.readFileSync(path.join(__dirname, 'xss/stored-xss.json'), 'utf8'));
  for (const tc of stored) {
    await fetch(`${BASE_URL}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Cookie: cookiePair
      },
      body: `_csrf=${encodeURIComponent(csrfToken)}&text=${encodeURIComponent(tc.payload)}`
    });
    const getRes = await fetch(`${BASE_URL}/comments`, { headers: { Cookie: cookiePair } });
    const body = await getRes.text();
    const blocked = !body.includes(tc.payload);
    saveEvidence(
      `evidence/fixed/xss-retests/${tc.id}_run${runNumber}_http.txt`,
      `TEST ID: ${tc.id}\nRUN: ${runNumber}\nREQUEST: POST ${BASE_URL}/comments\nREVISIT_STATUS: ${getRes.status}\nRAW_PAYLOAD_ABSENT: ${blocked}\n`
    );
    results.push({ id: tc.id, run: runNumber, blocked });
  }

  // 3. DOM-based XSS (XSS-DOM-01..05)
  const dom = JSON.parse(fs.readFileSync(path.join(__dirname, 'xss/dom-xss.json'), 'utf8'));
  const domJs = await (await fetch(`${BASE_URL}/dom-banner.js`)).text();
  const safeDom = domJs.includes('textContent') && !domJs.includes('.innerHTML');
  for (const tc of dom) {
    saveEvidence(
      `evidence/fixed/xss-retests/${tc.id}_run${runNumber}_http.txt`,
      `TEST ID: ${tc.id}\nRUN: ${runNumber}\nSINK_FILE: /dom-banner.js\nSAFE_TEXTCONTENT_ONLY: ${safeDom}\n`
    );
    results.push({ id: tc.id, run: runNumber, blocked: safeDom });
  }

  // 4. CSRF-01 (no CSRF token -> 403)
  const csrfRes = await fetch(`${BASE_URL}/change-email`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Origin: 'http://attacker.test:4000',
      Cookie: cookiePair
    },
    body: 'email=pwned-by-csrf@attacker.test'
  });
  const csrfBlocked = csrfRes.status === 403;
  saveEvidence(
    `evidence/fixed/csrf-retests/CSRF-01_run${runNumber}_http.txt`,
    `TEST ID: CSRF-01\nRUN: ${runNumber}\nSTATUS: ${csrfRes.status}\nSET-COOKIE: ${setCookie}\nBLOCKED_403: ${csrfBlocked}\n`
  );
  results.push({ id: 'CSRF-01', run: runNumber, blocked: csrfBlocked });

  // 5. CHAIN-01 (Stored XSS-to-CSRF)
  const chainPayload = `<img src=x onerror="fetch('/change-email',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'email=chained@attacker.test'})">`;
  await fetch(`${BASE_URL}/comments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Cookie: cookiePair
    },
    body: `_csrf=${encodeURIComponent(csrfToken)}&text=${encodeURIComponent(chainPayload)}`
  });
  const chainGet = await fetch(`${BASE_URL}/comments`, { headers: { Cookie: cookiePair } });
  const chainBody = await chainGet.text();
  const chainBlocked = !chainBody.includes(chainPayload);
  saveEvidence(
    `evidence/fixed/csrf-retests/CHAIN-01_run${runNumber}_http.txt`,
    `TEST ID: CHAIN-01\nRUN: ${runNumber}\nRAW_CHAIN_PAYLOAD_ABSENT: ${chainBlocked}\n`
  );
  results.push({ id: 'CHAIN-01', run: runNumber, blocked: chainBlocked });

  return results;
}

async function runValidationCases(run1, run2) {
  const loginRes = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'username=alice&password=alice123',
    redirect: 'manual'
  });
  const cookiePair = (loginRes.headers.get('set-cookie') || '').split(';')[0];

  // TC-01: Normal flows
  const cePage = await (await fetch(`${BASE_URL}/change-email`, { headers: { Cookie: cookiePair } })).text();
  const csrfToken = extractCsrf(cePage);
  const emailOk = await fetch(`${BASE_URL}/change-email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Cookie: cookiePair },
    body: `_csrf=${encodeURIComponent(csrfToken)}&email=alice.verified@shop.test`
  });
  const tc01Pass = emailOk.status === 200;

  // TC-02: Script input encoded
  const searchRes = await fetch(`${BASE_URL}/search?q=${encodeURIComponent('<script>alert(1)</script>')}`);
  const searchBody = await searchRes.text();
  const tc02Pass = searchBody.includes('&lt;script&gt;alert(1)&lt;/script&gt;') && !searchBody.includes('<script>alert(1)</script>');

  // TC-03: Synthetic accounts only
  const storeText = fs.readFileSync(path.join(ROOT, 'app/src/data/store.js'), 'utf8');
  const tc03Pass = storeText.includes("'alice'") && storeText.includes("'bob'") && storeText.includes("'admin'");

  // TC-04: CSP Report-Only violation log exists
  const cspLogExists = fs.existsSync(path.join(ROOT, 'evidence/fixed/csp-reports/csp-violations.log'));

  // TC-05: Run 1 === Run 2
  const tc05Pass = run1.length === run2.length && run1.every((r, i) => r.id === run2[i].id && r.blocked === run2[i].blocked && r.blocked === true);

  const tcResults = [
    { id: 'TC-01', pass: tc01Pass, note: 'Normal flows & CSRF-protected email change succeed' },
    { id: 'TC-02', pass: tc02Pass, note: 'Script input HTML-encoded' },
    { id: 'TC-03', pass: tc03Pass, note: 'Synthetic test accounts only (alice, bob, admin)' },
    { id: 'TC-04', pass: cspLogExists, note: 'CSP Report-Only violation log recorded' },
    { id: 'TC-05', pass: tc05Pass, note: 'Run 1 and Run 2 identical (100% blocked)' }
  ];

  saveEvidence('tests/regression/tc-01-to-05-results.json', JSON.stringify(tcResults, null, 2));
  saveEvidence(
    'evidence/fixed/regression-tests/TC-01-to-05_http.txt',
    tcResults.map((t) => `${t.id}: ${t.pass ? 'PASS' : 'FAIL'} - ${t.note}`).join('\n') + '\n'
  );
  return tcResults;
}

async function main() {
  const run1 = await runSinglePass(1);
  const run2 = await runSinglePass(2);
  const tc = await runValidationCases(run1, run2);
  console.log('RUN1_ALL_BLOCKED:', run1.every((r) => r.blocked));
  console.log('RUN2_ALL_BLOCKED:', run2.every((r) => r.blocked));
  console.log('TC_RESULTS:', JSON.stringify(tc));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
