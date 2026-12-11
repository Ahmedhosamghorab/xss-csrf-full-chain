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
| **Firefox** | *(record exact version at test time)* | Primary browser for non-Secure `SameSite=None` CSRF PoC |
| **Chromium / Chrome** | *(record exact version at test time)* | Secondary browser verification |
| **Burp Suite / OWASP ZAP** | *(record exact version at test time)* | HTTP request/response capture |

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
| `XSS-REF-01` | Reflected XSS (WSTG-INPV-01) | Search (`/search?q=`) | Payload executes in vulnerable build; encoded/blocked in fixed build | *Pending* | Pending | `evidence/vulnerable/reflected-xss/` |
| `XSS-REF-02` | Reflected XSS (WSTG-INPV-01) | Search (`/search?q=`) | Payload executes in vulnerable build; encoded/blocked in fixed build | *Pending* | Pending | `evidence/vulnerable/reflected-xss/` |
| `XSS-REF-03` | Reflected XSS (WSTG-INPV-01) | Search (`/search?q=`) | Payload executes in vulnerable build; encoded/blocked in fixed build | *Pending* | Pending | `evidence/vulnerable/reflected-xss/` |
| `XSS-REF-04` | Reflected XSS (WSTG-INPV-01) | Search (`/search?q=`) | Payload executes in vulnerable build; encoded/blocked in fixed build | *Pending* | Pending | `evidence/vulnerable/reflected-xss/` |
| `XSS-REF-05` | Reflected XSS (WSTG-INPV-01) | Search (`/search?q=`) | Payload executes in vulnerable build; encoded/blocked in fixed build | *Pending* | Pending | `evidence/vulnerable/reflected-xss/` |
| `XSS-STR-01` | Stored XSS (WSTG-INPV-02) | Comments (`/comments`) | Payload executes on revisit in vulnerable build; encoded/blocked in fixed build | *Pending* | Pending | `evidence/vulnerable/stored-xss/` |
| `XSS-STR-02` | Stored XSS (WSTG-INPV-02) | Comments (`/comments`) | Payload executes on revisit in vulnerable build; encoded/blocked in fixed build | *Pending* | Pending | `evidence/vulnerable/stored-xss/` |
| `XSS-STR-03` | Stored XSS (WSTG-INPV-02) | Comments (`/comments`) | Payload executes on revisit in vulnerable build; encoded/blocked in fixed build | *Pending* | Pending | `evidence/vulnerable/stored-xss/` |
| `XSS-STR-04` | Stored XSS (WSTG-INPV-02) | Comments (`/comments`) | Payload executes on revisit in vulnerable build; encoded/blocked in fixed build | *Pending* | Pending | `evidence/vulnerable/stored-xss/` |
| `XSS-STR-05` | Stored XSS (WSTG-INPV-02) | Comments (`/comments`) | Payload executes on revisit in vulnerable build; encoded/blocked in fixed build | *Pending* | Pending | `evidence/vulnerable/stored-xss/` |
| `XSS-DOM-01` | DOM-based XSS (WSTG-CLNT-01) | Home banner (`/?msg=` / `#`) | Payload executes via `innerHTML` in vulnerable build; safe DOM API in fixed build | *Pending* | Pending | `evidence/vulnerable/dom-xss/` |
| `XSS-DOM-02` | DOM-based XSS (WSTG-CLNT-01) | Home banner (`/?msg=` / `#`) | Payload executes via `innerHTML` in vulnerable build; safe DOM API in fixed build | *Pending* | Pending | `evidence/vulnerable/dom-xss/` |
| `XSS-DOM-03` | DOM-based XSS (WSTG-CLNT-01) | Home banner (`/?msg=` / `#`) | Payload executes via `innerHTML` in vulnerable build; safe DOM API in fixed build | *Pending* | Pending | `evidence/vulnerable/dom-xss/` |
| `XSS-DOM-04` | DOM-based XSS (WSTG-CLNT-01) | Home banner (`/?msg=` / `#`) | Payload executes via `innerHTML` in vulnerable build; safe DOM API in fixed build | *Pending* | Pending | `evidence/vulnerable/dom-xss/` |
| `XSS-DOM-05` | DOM-based XSS (WSTG-CLNT-01) | Home banner (`/?msg=` / `#`) | Payload executes via `innerHTML` in vulnerable build; safe DOM API in fixed build | *Pending* | Pending | `evidence/vulnerable/dom-xss/` |
| `CSRF-01` | Cross-Site Request Forgery (WSTG-SESS-05) | Change Email (`/change-email`) | Cross-site email change succeeds in vulnerable build; rejected in fixed build | *Pending* | Pending | `evidence/vulnerable/csrf/` |
| `CHAIN-01` | Stored-XSS-to-CSRF Chain | Comments → Change Email | Stored XSS triggers authenticated email change in vulnerable build; blocked in fixed build | *Pending* | Pending | `evidence/vulnerable/csrf/` |
| `TC-01` | Benign Regression | All 4 features + Enforced CSP | Normal comments, profile, search, and email change work with zero CSP failures | *N/A (Fixed)* | Pending | `evidence/fixed/regression-tests/` |
| `TC-02` | Validation Case | Comments & Profile | Normal text renders; invalid/oversized input rejected server-side | *N/A (Fixed)* | Pending | `evidence/fixed/regression-tests/` |
| `TC-03` | Validation Case | Search | Normal search works; XSS payload rendered safely as text | *N/A (Fixed)* | Pending | `evidence/fixed/regression-tests/` |
| `TC-04` | Validation Case | Change Email & CSRF | Legitimate email change with valid CSRF token succeeds; missing/invalid token rejected | *N/A (Fixed)* | Pending | `evidence/fixed/regression-tests/` |
| `TC-05` | Cookie & CSP Validation | Session Cookie & Headers | `HttpOnly` and `SameSite` attributes set; enforced CSP active | *N/A (Fixed)* | Pending | `evidence/fixed/regression-tests/` |
