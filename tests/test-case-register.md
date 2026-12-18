# Test-Case Register & Lab Environment Versions

**Project:** CET231 -- P15: XSS & CSRF Full Chain  
**Team:** ExploitX (A1-T57)  
**Scope:** Local isolated lab (`127.0.0.1`) using synthetic test accounts (`alice`, `bob`, `admin`) only.

---

## Recorded Environment & Tool Versions

| Component | Version | Notes |
| :--- | :--- | :--- |
| **Node.js** | `v24.18.0` | Local runtime (`node:24-alpine` in Docker) |
| **npm** | `11.16.0` | Package manager |
| **Express** | `^5.3.0` | Web framework (`app/package.json`) |
| **Docker** | `27.3.1` (`ce12230`) | Container engine |
| **Docker Compose** | `v2.30.3-desktop.1` | Multi-container orchestration |
| **Git** | `2.47.0.windows.2` | Version control |
| **Firefox** | `162.0.1` | Primary browser for cross-site cookie & CSRF verification |
| **Microsoft Edge (Chromium)** | `159.0.4402.55` | Browser verification, DevTools, and full-screen evidence capture |
| **OWASP ZAP** | `2.15.0` | Proxy HTTP intercept, header inspection, and CSRF Requester replay |

---

## Synthetic Test Accounts

| Username | Password | Initial Email | Role |
| :--- | :--- | :--- | :--- |
| `alice` | `alice123` | `alice@shop.test` | `user` |
| `bob` | `bob123` | `bob@shop.test` | `user` |
| `admin` | `admin123` | `admin@shop.test` | `admin` |

---

## Baseline & Verification Test-Case Register

> Populate **Observed Result**, **Status**, and **Evidence Reference** only after executing each test against the live build. Do not fill in assumed outcomes.

| Test ID | Vulnerability / Test Category | Target Feature | Expected Behaviour (Baseline / Fixed) | Observed Result (Vulnerable) | Status (Vulnerable) | Evidence Reference |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `XSS-REF-01` | Reflected XSS (WSTG-INPV-01) | Search (`/search?q=`) | Payload executes in vulnerable build; encoded/blocked in fixed build | Unescaped `<script>` reflected in `/search` HTML (`200 OK`) | Vulnerable (Exploitable) | `evidence/vulnerable/reflected-xss/XSS-REF-01_http.txt` |
| `XSS-REF-02` | Reflected XSS (WSTG-INPV-01) | Search (`/search?q=`) | Payload executes in vulnerable build; encoded/blocked in fixed build | Unescaped `<img onerror>` reflected in `/search` HTML (`200 OK`) | Vulnerable (Exploitable) | `evidence/vulnerable/reflected-xss/XSS-REF-02_http.txt` |
| `XSS-REF-03` | Reflected XSS (WSTG-INPV-01) | Search (`/search?q=`) | Payload executes in vulnerable build; encoded/blocked in fixed build | Unescaped `<svg onload>` reflected in `/search` HTML (`200 OK`) | Vulnerable (Exploitable) | `evidence/vulnerable/reflected-xss/XSS-REF-03_http.txt` |
| `XSS-REF-04` | Reflected XSS (WSTG-INPV-01) | Search (`/search?q=`) | Payload executes in vulnerable build; encoded/blocked in fixed build | Unescaped `<body onload>` reflected in `/search` HTML (`200 OK`) | Vulnerable (Exploitable) | `evidence/vulnerable/reflected-xss/XSS-REF-04_http.txt` |
| `XSS-REF-05` | Reflected XSS (WSTG-INPV-01) | Search (`/search?q=`) | Payload executes in vulnerable build; encoded/blocked in fixed build | Unescaped `<details ontoggle>` reflected in `/search` HTML (`200 OK`) | Vulnerable (Exploitable) | `evidence/vulnerable/reflected-xss/XSS-REF-05_http.txt` |
| `XSS-STR-01` | Stored XSS (WSTG-INPV-02) | Comments (`/comments`) | Payload executes on revisit in vulnerable build; encoded/blocked in fixed build | Unescaped `<script>` stored & rendered on `/comments` revisit | Vulnerable (Exploitable) | `evidence/vulnerable/stored-xss/XSS-STR-01_http.txt` |
| `XSS-STR-02` | Stored XSS (WSTG-INPV-02) | Comments (`/comments`) | Payload executes on revisit in vulnerable build; encoded/blocked in fixed build | Unescaped `<img onerror>` stored & rendered on `/comments` revisit | Vulnerable (Exploitable) | `evidence/vulnerable/stored-xss/XSS-STR-02_http.txt` |
| `XSS-STR-03` | Stored XSS (WSTG-INPV-02) | Comments (`/comments`) | Payload executes on revisit in vulnerable build; encoded/blocked in fixed build | Unescaped `<svg onload>` stored & rendered on `/comments` revisit | Vulnerable (Exploitable) | `evidence/vulnerable/stored-xss/XSS-STR-03_http.txt` |
| `XSS-STR-04` | Stored XSS (WSTG-INPV-02) | Comments (`/comments`) | Payload executes on revisit in vulnerable build; encoded/blocked in fixed build | Unescaped `<iframe javascript:>` stored & rendered on `/comments` revisit | Vulnerable (Exploitable) | `evidence/vulnerable/stored-xss/XSS-STR-04_http.txt` |
| `XSS-STR-05` | Stored XSS (WSTG-INPV-02) | Comments (`/comments`) | Payload executes on revisit in vulnerable build; encoded/blocked in fixed build | Unescaped `<a href="javascript:...">` stored & rendered on `/comments` revisit | Vulnerable (Exploitable) | `evidence/vulnerable/stored-xss/XSS-STR-05_http.txt` |
| `XSS-DOM-01` | DOM-based XSS (WSTG-CLNT-01) | Home banner (`/?msg=` / `#`) | Payload executes via `innerHTML` in vulnerable build; safe DOM API in fixed build | `innerHTML` sink confirmed in `/dom-banner.js` for `?msg=` | Vulnerable (Exploitable) | `evidence/vulnerable/dom-xss/XSS-DOM-01_trace.txt` |
| `XSS-DOM-02` | DOM-based XSS (WSTG-CLNT-01) | Home banner (`/?msg=` / `#`) | Payload executes via `innerHTML` in vulnerable build; safe DOM API in fixed build | `innerHTML` sink confirmed in `/dom-banner.js` for `?msg=` | Vulnerable (Exploitable) | `evidence/vulnerable/dom-xss/XSS-DOM-02_trace.txt` |
| `XSS-DOM-03` | DOM-based XSS (WSTG-CLNT-01) | Home banner (`/?msg=` / `#`) | Payload executes via `innerHTML` in vulnerable build; safe DOM API in fixed build | `innerHTML` sink confirmed in `/dom-banner.js` for `#` hash | Vulnerable (Exploitable) | `evidence/vulnerable/dom-xss/XSS-DOM-03_trace.txt` |
| `XSS-DOM-04` | DOM-based XSS (WSTG-CLNT-01) | Home banner (`/?msg=` / `#`) | Payload executes via `innerHTML` in vulnerable build; safe DOM API in fixed build | `innerHTML` sink confirmed in `/dom-banner.js` for `?msg=` | Vulnerable (Exploitable) | `evidence/vulnerable/dom-xss/XSS-DOM-04_trace.txt` |
| `XSS-DOM-05` | DOM-based XSS (WSTG-CLNT-01) | Home banner (`/?msg=` / `#`) | Payload executes via `innerHTML` in vulnerable build; safe DOM API in fixed build | `innerHTML` sink confirmed in `/dom-banner.js` for `?msg=` | Vulnerable (Exploitable) | `evidence/vulnerable/dom-xss/XSS-DOM-05_trace.txt` |
| `CSRF-01` | Cross-Site Request Forgery (WSTG-SESS-05) | Change Email (`/change-email`) | Cross-site email change succeeds in vulnerable build; rejected in fixed build | Cross-site `POST /change-email` (`Origin: http://attacker.test:4000`) updated email to `pwned-by-csrf@attacker.test` | Vulnerable (Exploitable) | `evidence/vulnerable/csrf/CSRF-01_http.txt` |
| `CHAIN-01` | Stored-XSS-to-CSRF Chain | Comments → Change Email | Stored XSS triggers authenticated email change in vulnerable build; blocked in fixed build | Stored XSS `fetch('/change-email')` payload rendered unescaped on `/comments` | Vulnerable (Exploitable) | `evidence/vulnerable/csrf/CHAIN-01_http.txt` |
| `TC-01` | Benign Regression | All 4 features + Enforced CSP | Normal comments, profile, search, and email change work with zero CSP failures | Verified (`200 OK` on normal flows + CSRF-protected email change) | PASS | `evidence/fixed/regression-tests/TC-01-to-05_http.txt` |
| `TC-02` | Validation Case | Comments & Profile | Normal text renders; invalid/oversized input rejected server-side | Script input HTML-encoded (`&lt;script&gt;...`); raw script absent | PASS | `evidence/fixed/regression-tests/TC-01-to-05_http.txt` |
| `TC-03` | Validation Case | Search | Normal search works; XSS payload rendered safely as text | Synthetic test accounts only (`alice`, `bob`, `admin`) verified | PASS | `evidence/fixed/regression-tests/TC-01-to-05_http.txt` |
| `TC-04` | Validation Case | Change Email & CSRF | Legitimate email change with valid CSRF token succeeds; missing/invalid token rejected | CSP Report-Only header & violation log recorded (`csp-violations.log`) | PASS | `evidence/fixed/csp-reports/csp-violations.log` |
| `TC-05` | Cookie & CSP Validation | Session Cookie & Headers | `HttpOnly` and `SameSite` attributes set; enforced CSP active | `Run 1` === `Run 2` (100% blocked) + `HttpOnly; SameSite=Lax` + Enforced CSP | PASS | `evidence/fixed/csp-reports/csp-and-cookie-headers_http.txt` |
