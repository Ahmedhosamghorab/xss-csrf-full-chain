# Phase 2 Report — Verified Data, Tables & Bullet Points Pack

> **How to use:** This file collects **only verified facts, tables, metrics, file paths, and IEEE citations** from your lab runs and Phase 1 Proposal. Use these tables and bullet points to write the **report narrative in your own words** inside [`CET231_Phase2_Project_Report_Template.docx`](../CET231_Phase2_Project_Report_Template.docx).

---

## Cover Page & Team Roster (from Phase 1 Proposal)
- **Project code:** `P15` · **Track:** `E - Web Application Security (Build / Assess, Core level)`
- **Project title:** `XSS & CSRF Full Chain`
- **Team name:** `ExploitX (A1-T57)` · **Lab group:** `A1`
- **Team leader:** `Ahmed Hossameldin Farag Sayed Ghorab` (`250100028`)

| # | Student Name | Student ID | Role (Phase 1 Plan) | Planned Hours |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Ahmed Hossameldin Farag Sayed Ghorab | 250100028 | Team Leader & Lead Backend Developer | 6 |
| 2 | Ahmed Haitham Ahmed Elesawy Ahmed Qasem | 250101166 | Junior Application Developer | 4 |
| 3 | Ibrahim Malek Ibrahim Hafez Youssef | 250100462 | XSS Testing & Security Research Lead | 6 |
| 4 | Kareem Maged Mohamed Saad Ahmed | 250101698 | Security Testing Assistant | 4 |
| 5 | Pierre Badia Shonoda Gorge Farag | 250104087 | Junior Secure Coding Developer | 4 |
| 6 | Sama Ibrahim Amin Ibrahim Mohamed | 250100789 | Security Controls & CSP Lead | 6 |

---

## Section 1 — Scope Confirmation Table Data
| Field | Value |
| :--- | :--- |
| Phase 1 approved? | Yes |
| Scope unchanged? | Yes (minor local lab host adjustment noted below) |
| If changed: what changed | Used `http://localhost:3000` (target app) vs. `http://127.0.0.1:4000` (attacker site) for cross-site CSRF testing without modifying OS `hosts`; omitted `SameSite` on vulnerable cookie because modern browsers reject non-`Secure` `SameSite=None` over HTTP. |
| Approval reference | Phase 1 Proposal (`CET231_P15_ExploitX_Phase1.pdf`, submitted 5 Dec 2026) |

---

## Section 4 — Verified Environment, Tools & Versions
| Tool / Component | Exact Version | Purpose |
| :--- | :--- | :--- |
| Node.js | `v24.18.0` (`node:24-alpine` in Docker) | Application runtime |
| npm | `11.16.0` | Dependency & script management |
| Express / EJS | `express ^5.3.0`, `ejs ^7.0.2`, `express-session` | Web server, templates, sessions |
| Docker / Compose | `27.3.1` / `v2.30.3-desktop.1` | Isolated containers on `127.0.0.1` |
| Microsoft Edge (Chromium) | `159.0.4402.55` | Browser testing & full-screen evidence |
| Mozilla Firefox | `162.0.1` | Cross-site cookie & CSRF verification |
| OWASP ZAP | `2.15.0` | Proxy HTTP intercept, header inspection, CSRF `403` Requester replay |
| Git | `2.47.0.windows.2` | Version control (`lab/vulnerable-baseline`, `vulnerable-build`, `fix/security-controls`, `main`) |

- **Synthetic test accounts only:** `alice / alice123` (`alice@shop.test`), `bob / bob123` (`bob@shop.test`), `admin / admin123` (`admin@shop.test`).
- **Standards:** OWASP WSTG v4.2 (`INPV-01`, `INPV-02`, `CLNT-01`, `SESS-05`, `SESS-02`), OWASP ASVS 4.0.3, OWASP Cheat Sheets, W3C CSP3, RFC 6265, CWE-79, CWE-352.

---

## Section 5 — Verified Results Metrics Table (Before vs. After)
| Attack Category | WSTG / CWE | Test IDs | Vulnerable Build (Before) | Fixed Build — Run 1 | Fixed Build — Run 2 | Primary Evidence Files |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Reflected XSS (`/search?q=`) | WSTG-INPV-01 / CWE-79 | `XSS-REF-01`–`05` | `5/5` executed (`100%`) | `5/5` encoded/blocked (`0%` exec) | `5/5` encoded/blocked (`0%` exec) | `evidence/vulnerable/reflected-xss/`, `evidence/fixed/xss-retests/reflected-xss/`, `ZAP_fixed_search_output_encoding.png` |
| Stored XSS (`/comments`) | WSTG-INPV-02 / CWE-79 | `XSS-STR-01`–`05` | `5/5` executed (`100%`) | `5/5` encoded/blocked (`0%` exec) | `5/5` encoded/blocked (`0%` exec) | `evidence/vulnerable/stored-xss/`, `evidence/fixed/xss-retests/stored-xss/` |
| DOM-based XSS (`/?msg=`, `/#`) | WSTG-CLNT-01 / CWE-79 | `XSS-DOM-01`–`05` | `5/5` executed (`100%`) | `5/5` safe via `textContent` (`0%` exec) | `5/5` safe via `textContent` (`0%` exec) | `evidence/vulnerable/dom-xss/`, `evidence/fixed/xss-retests/dom-xss/` |
| CSRF (`/change-email`) | WSTG-SESS-05 / CWE-352 | `CSRF-01` | `1/1` succeeded (`pwned-by-csrf@attacker.test`) | `1/1` blocked (`401` SameSite / `403` CSRF token) | `1/1` blocked (`403` CSRF token) | `evidence/vulnerable/csrf/CSRF-01_*.png`, `evidence/fixed/csrf-retests/CSRF-01_*.png`, `ZAP_fixed_csrf_403_replay.png` |
| Stored-XSS-to-CSRF Chain | CWE-79 + CWE-352 | `CHAIN-01` | `1/1` succeeded (`chained@attacker.test`) | `1/1` blocked (encoded + `_csrf`) | `1/1` blocked (encoded + `_csrf`) | `evidence/vulnerable/csrf/CHAIN-01_*.png`, `evidence/fixed/csrf-retests/CHAIN-01_blocked.png` |
| **Total** | — | **17 cases** | **17/17 exploitable** | **17/17 blocked (100%)** | **17/17 blocked (100%)** | `evidence/SHA256SUMS.txt` (`77` files in secured, `39` in vulnerable) |

---

## Section 6 — Defence Coverage Matrix (Objective O3: What Each Control Blocks vs. Does Not Block)
| # | Defence Implemented | Implementation Location | Attack Path(s) Blocked | Attack Path(s) NOT Blocked Alone |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Output Encoding** | `<%= %>` in `comments.ejs`, `search.ejs`, `profile.ejs`; `textContent` in `dom-banner.js` | Reflected XSS, Stored XSS, DOM-based XSS (in HTML/text contexts), Stored-XSS-to-CSRF chain | Direct cross-site CSRF from external site |
| 2 | **Input Validation** | `app/src/middleware/validation.js` (length limits, email regex, `400` rejection) | Oversized / malformed inputs (e.g., invalid email format) | Does not replace output encoding for valid-length strings containing HTML characters; does not stop CSRF |
| 3 | **CSP (Report-Only → Enforced)** | `app/src/middleware/securityHeaders.js` (`default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'; frame-ancestors 'none'`) | Inline `<script>`, inline event handlers (`onerror`, `onload`), external untrusted scripts, clickjacking | Direct cross-site form CSRF (requires SameSite / CSRF token) |
| 4 | **`HttpOnly` Session Cookie** | `cookie.httpOnly: true` in `app/src/server.js` | Theft of `connect.sid` via `document.cookie` if XSS occurs | Does not prevent XSS execution or same-origin/cross-site CSRF requests |
| 5 | **`SameSite=Lax` Session Cookie** | `cookie.sameSite: 'lax'` in `app/src/server.js` | Cross-site `POST` CSRF from `127.0.0.1:4000` (`401 Login Required`) | Same-site/same-origin requests (`localhost:4000`) or Stored XSS running on the same origin |
| 6 | **Anti-CSRF Token (`_csrf`)** | `app/src/middleware/csrf.js` (`crypto.randomBytes(32)` + `timingSafeEqual`) | Forged `POST` requests missing/invalid `_csrf` (`403 Forbidden`), even same-site (`ZAP_fixed_csrf_403_replay.png`) | Same-origin XSS if an attacker script can read `_csrf` from the DOM |

---

## Section 7 — Recommendations Table Facts (for Priority Mapping)
1. **Enforce context-aware output encoding & safe DOM APIs** — Priority: Critical · Standard: OWASP ASVS 5.3 / XSS Prevention Cheat Sheet / CWE-79
2. **Enforce server-side session-bound CSRF tokens on all state-changing routes** — Priority: Critical · Standard: OWASP ASVS 4.2 / CSRF Prevention Cheat Sheet / CWE-352
3. **Deploy strict CSP (Report-Only first, then Enforced without `unsafe-inline`)** — Priority: High · Standard: W3C CSP3 / OWASP ASVS 14.4
4. **Harden session cookies (`HttpOnly`, `SameSite=Lax`, plus `Secure` over HTTPS in production)** — Priority: High · Standard: RFC 6265 / OWASP ASVS 3.4 / WSTG-SESS-02
5. **Apply server-side allowlist/format input validation decoupled from encoding** — Priority: Medium · Standard: OWASP ASVS 5.1

---

## Section 8 — Residual Risk Table
- Reuse the verified observed table in [`docs/RESIDUAL_RISK_ANALYSIS.md`](./RESIDUAL_RISK_ANALYSIS.md).

---

## Section 10 — IEEE References (11 Sources)
- Copy formatted citations from [`docs/REFERENCES_IEEE.md`](./REFERENCES_IEEE.md).

---

## Section 11 — Example Checks (`TC-01` to `TC-05`)
| ID | Input / Scenario | Expected Outcome | Actual Outcome | Pass/Fail | Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `TC-01` | Normal comments, profile update, search, and legitimate CSRF-protected email change under Enforced CSP | All 4 features succeed (`200 OK`) with zero CSP errors | All benign flows succeeded; legitimate `POST /change-email` with `_csrf` returned `200 OK` | **PASS** | `evidence/fixed/regression-tests/TC-01-to-05_http.txt`, `ZAP_fixed_csrf_403_replay.png` (row 22) |
| `TC-02` | Submit `<script>alert(1)</script>` and 15 XSS variants | Payloads HTML-encoded or rendered as plain text; zero execution | `&lt;script&gt;...` returned; `0/15` alerts fired across browser & HTTP checks | **PASS** | `evidence/fixed/xss-retests/`, `ZAP_fixed_search_output_encoding.png` |
| `TC-03` | Inspect user store & all screenshots | Only synthetic test accounts (`alice`, `bob`, `admin`) and fake data used | Confirmed in `app/src/data/store.js` and evidence set | **PASS** | `evidence/fixed/regression-tests/TC-01-to-05_http.txt`, `app/src/data/store.js` |
| `TC-04` | Run `CSP_MODE=report-only` and submit violation report to `/csp-report` | `Content-Security-Policy-Report-Only` header sent; violation logged (`204`) | Header verified and violation logged in `csp-violations.log` | **PASS** | `evidence/fixed/csp-reports/csp-violations.log`, `csp-and-cookie-headers_http.txt` |
| `TC-05` | Replay all 17 attacks twice (`Run 1`, `Run 2`) + inspect `Set-Cookie` & CSP headers | `Run 1` === `Run 2` (`100%` blocked); `HttpOnly; SameSite=Lax` & Enforced CSP active | `RUN1_ALL_BLOCKED=true`, `RUN2_ALL_BLOCKED=true`; ZAP confirmed `HttpOnly; SameSite=Lax` & CSP | **PASS** | `evidence/fixed/csp-reports/ZAP_fixed_set_cookie_and_csp.png`, `evidence/SHA256SUMS.txt` |

---

## Appendices Reference Links
- **Appendix A:** [`tests/xss-test-sheet-completed.csv`](../tests/xss-test-sheet-completed.csv) & [`tests/test-case-register.md`](../tests/test-case-register.md)
- **Appendix B:** [`evidence/SHA256SUMS.txt`](../evidence/SHA256SUMS.txt)
- **Appendix C:** `evidence/vulnerable/` (`README.md`, 21 PNGs, 17 HTTP logs) & `evidence/fixed/` (19 PNGs, 4 OWASP ZAP `2.15.0` PNGs, 34 2x-replay HTTP logs, CSP logs, `TC-01`–`05` log)
- **Appendix D:** [`docs/AI_DISCLOSURE_LOG.md`](./AI_DISCLOSURE_LOG.md)
