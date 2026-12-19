# XSS & CSRF Full Chain — Secured Build (CET231 — P15)

**Team:** ExploitX (A1-T57) | **Lab Group:** A1 | **Term:** Fall 2026  
**Stack:** Node.js `v24.18.0`, Express `^5.3.0`, EJS `^7.0.2`, Docker `27.3.1` / Docker Compose `v2.30.3-desktop.1`  
**Browsers & Proxy Verified:** Microsoft Edge `159.0.4402.55` (Chromium), Mozilla Firefox `162.0.1`, OWASP ZAP `2.15.0`  
**Scope:** Local isolated lab only (`127.0.0.1`) using synthetic test accounts — no external targets or real user data.

---

## Quick Start (Docker — Recommended)

```powershell
# Build & start target app (http://localhost:3000) and attacker site (http://127.0.0.1:4000)
docker compose up -d --build

# Or start existing images
npm run infra:up

# Check status / logs
npm run infra:ps
npm run infra:logs

# Stop & remove containers and volumes after demo/submission
npm run infra:down:v
```

For local Node.js development without Docker:
```powershell
npm run dev
```

## Synthetic Test Accounts (`app/src/data/store.js`)

| Username | Password | Email | Role |
| :--- | :--- | :--- | :--- |
| `alice` | `alice123` | `alice@shop.test` | Standard user |
| `bob` | `bob123` | `bob@shop.test` | Standard user |
| `admin` | `admin123` | `admin@shop.test` | Lab admin |

---

## Implemented Security Controls (6 Layered Defences)

1. **Output Encoding:** EJS `<%= %>` escaping across `comments.ejs`, `search.ejs`, and `profile.ejs`, plus safe DOM API (`textContent`) in `app/src/public/dom-banner.js`.
2. **Server-Side Input Validation:** Length limits and email format checks in `app/src/middleware/validation.js` (`400 Bad Request` on invalid input).
3. **Staged Content Security Policy (Report-Only → Enforced):** `app/src/middleware/securityHeaders.js` enforces `default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; report-uri /csp-report` alongside `X-Content-Type-Options: nosniff`.
4. **`HttpOnly` Session Cookie:** `cookie.httpOnly: true` in `app/src/server.js` prevents `document.cookie` theft.
5. **`SameSite=Lax` Session Cookie:** `cookie.sameSite: 'lax'` blocks cross-site POST requests from `http://127.0.0.1:4000` (`401 Login Required`).
6. **Anti-CSRF Token (`_csrf`):** Per-session 32-byte random token verified with `crypto.timingSafeEqual` in `app/src/middleware/csrf.js` (`403 Forbidden` on missing/invalid token).

---

## Optional Stretch Bonus: CSP Dashboard & `base-uri` Bypass Lab

- **Live CSP Report-Only & Violation Dashboard:** `http://localhost:3000/csp-dashboard` (JSON feed: `/csp-dashboard/api`) reads `evidence/fixed/csp-reports/csp-violations.log` populated by `POST /csp-report`.
- **CSP Bypass Demonstration (`base-uri` Injection):** `http://localhost:3000/csp-bypass-lab` compares a misconfigured nonce-based CSP missing `base-uri 'self'` (hijacked via `<base href="http://127.0.0.1:4000/">`) against our hardened CSP (`base-uri 'self'` blocks the hijack and logs the violation live to `/csp-dashboard`).

---

## Automated Verification & Evidence

- **Fixed verification (2x replay across all 17 attack cases + `TC-01`–`TC-05`):**
  ```powershell
  node tests/run-fixed-verification.js
  ```
- **CSP Dashboard & `base-uri` bypass verification:**
  ```powershell
  node tests/capture-csp-bonus.js
  ```
- **Switching builds in Git:** `git checkout vulnerable-build` (vulnerable baseline) vs. `git checkout main` (secured build).

## Key Documentation & Evidence
- [Run Guide](./docs/RUN_GUIDE.md)
- [Checklist & Progress Tracker](./docs/CHECKLIST.md)
- [Test-Case Register](./tests/test-case-register.md)
- [Residual Risk Analysis](./docs/RESIDUAL_RISK_ANALYSIS.md)
- [AI Assistance Disclosure Log](./docs/AI_DISCLOSURE_LOG.md)
- [Evidence SHA-256 Hashes](./evidence/SHA256SUMS.txt)
