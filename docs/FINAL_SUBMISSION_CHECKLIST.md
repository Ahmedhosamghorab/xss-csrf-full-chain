# ExploitX (CET231 -- P15) Final Submission Checklist

**Project:** XSS & CSRF Full Chain  
**Team:** ExploitX (A1-T57)  
**Status Legend:** `✅ Done` · `⏳ Pending`

---

## Summary Table

| Area | Item | Status |
| :--- | :--- | :--- |
| **Code & Lab** | Phase 1: Workspace, Express 5, Docker Compose (`127.0.0.1` only) | ✅ Done |
| **Code & Lab** | Phase 2: Four features (Comments, Profile, Search, Change Email) + Synthetic Auth | ✅ Done |
| **Code & Lab** | Phase 3: Vulnerable Build (`lab/vulnerable-baseline` / `vulnerable-build`) + Attacker Site | ✅ Done |
| **Code & Lab** | Phase 4: Fixed Build (`main`) with all 6 defences (Encoding, Validation, CSP, HttpOnly, SameSite, CSRF) | ✅ Done |
| **Code & Lab** | Standalone University Folders (`xss-csrf-full-chain-vulnerable` & `xss-csrf-full-chain-secured`) | ✅ Done |
| **Evidence** | Vulnerable Full-Screen Screenshots (21 PNGs: 15 XSS + 5 CSRF/Chain + `README.md`) | ✅ Done |
| **Evidence** | Fixed Full-Screen Screenshots (19 PNGs: 15 XSS split in 3 folders + 4 CSRF/Chain) | ✅ Done |
| **Evidence** | Vulnerable & Fixed 2x Replay (`Run 1` & `Run 2`) Automated HTTP Logs (Node `fetch`) | ✅ Done |
| **Evidence** | OWASP ZAP `2.15.0` Intercept & Replay Evidence (Cookie, CSP, Encoding, CSRF `403` Replay) | ✅ Done |
| **Evidence** | CSP Report-Only Log (`csp-violations.log`) + Enforced CSP & Cookie Headers Log | ✅ Done |
| **Evidence** | `TC-01`–`TC-05` Validation Results (`5/5 PASS`) | ✅ Done |
| **Evidence** | Residual Risk Analysis, Test Register, Browser Versions & Completed CSV Sheet | ✅ Done |
| **Evidence** | SHA-256 Hashes (`evidence/SHA256SUMS.txt` — 73 files in secured, 39 in vulnerable) | ✅ Done |
| **Evidence (Optional Polish)** | DevTools Screenshots (Cookies `HttpOnly`/`SameSite=Lax`, CSP Headers, `TC-01` UI) | ⏳ Pending |
| **Evidence (Privacy Check)** | Review/crop screenshots to confirm zero personal data/notifications (Proposal Sec. 6) | ⏳ Pending |
| **Git** | Commit & `git push` latest local evidence updates to GitHub (`origin/main`) | ⏳ Pending |
| **Submission Docs** | Final Report PDF (12–15 pages excluding appendices) | ⏳ Pending |
| **Submission Docs** | AI Disclosure Log (Proposal Sec. 6) | ⏳ Pending |
| **Submission Docs** | Contribution Ledger for all 6 team members (Proposal Sec. 8–9) | ⏳ Pending |
| **Submission Docs** | Individual Peer Evaluation (Week 13) | ⏳ Pending |
| **Demo & Viva** | Demo Slides (10 min) & Individual Artefact Q&A Prep (Week 14) | ⏳ Pending |
| **Cleanup** | Remove lab Docker containers & volumes after final submission (`npm run infra:down:v`) | ⏳ Pending |

---

## 1. Completed Items (`✅ Done`)

### Application & Security Controls
- [x] Node.js (`v24.18.0`) / Express (`^5.3.0`) + EJS + Docker Compose local lab bound strictly to `127.0.0.1`.
- [x] Synthetic test accounts (`alice`, `bob`, `admin`) and sample data only.
- [x] Four core features implemented: Comments, Profile, Search, and authenticated Change Email.
- [x] Vulnerable build isolated (`lab/vulnerable-baseline` + tag `vulnerable-build` + standalone `xss-csrf-full-chain-vulnerable/`).
- [x] Attacker site (`attacker-site/public/index.html`) running on `http://127.0.0.1:4000` targeting `http://localhost:3000/change-email`.
- [x] Fixed build (`main` + standalone `xss-csrf-full-chain-secured/`) implementing all 6 controls:
  - [x] Output encoding (`<%= %>` in EJS + `textContent` in `dom-banner.js`)
  - [x] Server-side input validation (`app/src/middleware/validation.js`)
  - [x] CSP Report-Only (`POST /csp-report`) → Enforced CSP (`style-src 'self'` with zero inline styles)
  - [x] `HttpOnly` session cookie flag
  - [x] `SameSite=Lax` session cookie flag
  - [x] Anti-CSRF token (`_csrf` + `timingSafeEqual` in `app/src/middleware/csrf.js`)

### Testing, Evidence & Technical Documentation
- [x] 15 XSS payload variants tested (5 Reflected, 5 Stored, 5 DOM-based) + `CSRF-01` + `CHAIN-01`.
- [x] Full-screen vulnerable screenshots saved (21 PNGs in `xss-csrf-full-chain-vulnerable/evidence/vulnerable/`).
- [x] Full-screen fixed screenshots saved (19 PNGs in `evidence/fixed/xss-retests/{reflected-xss,stored-xss,dom-xss}/` and `evidence/fixed/csrf-retests/`).
- [x] Vulnerable HTTP request/response logs (`17` files) generated.
- [x] Fixed two-run replay (`Run 1` & `Run 2` — 100% blocked & identical) HTTP logs (`34` files) generated.
- [x] CSP Report-Only violation log (`evidence/fixed/csp-reports/csp-violations.log`) and Enforced CSP/Cookie header log (`csp-and-cookie-headers_http.txt`) saved.
- [x] `TC-01`–`TC-05` validation cases executed (`5/5 PASS`) and saved in `evidence/fixed/regression-tests/TC-01-to-05_http.txt`.
- [x] Residual risk analysis documented in `docs/RESIDUAL_RISK_ANALYSIS.md`.
- [x] Browser versions (`Microsoft Edge 159.0.4402.55`, `Mozilla Firefox 162.0.1`) recorded in `README.md` and `tests/test-case-register.md`.
- [x] Completed Excel-ready test sheet saved in `tests/xss-test-sheet-completed.csv`.
- [x] SHA-256 hashes generated in `evidence/SHA256SUMS.txt` (both secured and vulnerable folders).

---

## 2. Remaining Items (`⏳ Pending`)

### Optional Technical Polish & Git Sync
- [x] **OWASP ZAP `2.15.0` HTTP Evidence:** Captured `Set-Cookie` (`HttpOnly; SameSite=Lax`), `Content-Security-Policy` headers, HTML-encoded `/search` response body, and `403` CSRF Requester replay (`ZAP_fixed_*.png`).
- [ ] *(Optional)* Capture DevTools screenshot of `connect.sid` showing `HttpOnly=true` and `SameSite=Lax` on the fixed build.
- [ ] *(Optional)* Capture DevTools Network screenshot showing `Content-Security-Policy` and `X-Content-Type-Options: nosniff` headers.
- [ ] *(Optional)* Capture screenshot of `TC-01` legitimate email change succeeding on `/change-email`.
- [ ] Review/crop screenshots to confirm no personal icons, notifications, or PII appear (Proposal Sec. 6).
- [ ] Commit and `git push` the latest local evidence/log updates to GitHub (`origin/main`) when ready.

### Academic Submission Deliverables (Week 13 & Week 14)
- [ ] Write and export **Final Report PDF** (12–15 pages excluding appendices):
  - [ ] Title page, team identity (`ExploitX A1-T57`), problem statement, objectives (`O1`–`O5`), and scope.
  - [ ] Methodology (OWASP WSTG v4.2, ASVS 4.0.3, CWE-79, CWE-352) and lab architecture.
  - [ ] Vulnerable build results (15 XSS + CSRF + Chain) with screenshots and HTTP snippets.
  - [ ] Explanation of all 6 defences — explicitly stating **which attack path each blocks and which it does not** (`O3`).
  - [ ] CSP Report-Only → Enforced findings and `TC-01`–`TC-05` pass/fail table (`O4`).
  - [ ] Two-run replay comparison and Residual-Risk analysis table (`O5`).
  - [ ] Ethics & scope compliance, SHA-256 verification summary, conclusion, and references.
- [ ] Create **AI Disclosure Log** (Proposal Sec. 6).
- [ ] Complete **Contribution Ledger** for all 6 members (hours & deliverables).
- [ ] Submit individual **Peer Evaluation** forms (Week 13).
- [ ] Prepare **Demo Slides** (10-minute presentation) and individual Viva Q&A prep (Week 14).
- [ ] **Post-submission cleanup:** Run `npm run infra:down:v` after final submission to remove Docker containers and volumes.
