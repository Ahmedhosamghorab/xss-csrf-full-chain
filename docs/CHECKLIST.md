# ExploitX (CET231 -- P15) Implementation Checklist & Git Branch Plan

**Project:** XSS & CSRF Full Chain  
**Team:** ExploitX (A1-T57)  
**Source Plan:** [ExploitX_Technical_Implementation_Plan.md](./ExploitX_Technical_Implementation_Plan.md)  
**Proposal Reference:** `CET231_P15_ExploitX_Phase1.pdf`

> **Git Strategy Note:**  
> Keep `main` as the clean integration branch for reviewed code, Docker configuration, documentation, and final deliverables. Preserve a dedicated `vulnerable-build` branch or tag at the end of Phase 3 so the vulnerable build stays separate from the fixed build and both remain demonstrable side by side.

## Recommended Base Branches

- `main` — clean integration branch for reviewed code, Docker configuration, documentation, and final deliverables.
- `vulnerable-build` — preserved branch/tag created at the end of Phase 3 so the vulnerable application remains separate and demonstrable alongside the fixed build on `main`.

---

## Step-by-Step Progress Tracker

**Status Legend:** `✅ Done` · `🔄 In Progress` · `⏳ Pending` · `⚠️ Blocked`

| ID | Phase | Phase Branch | Step | Specific Branch | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `P1-S1` | **Phase 1: Development Environment** | `chore/dev-environment` | Step 1: Create the project workspace | `chore/workspace-scaffold` | ✅ Done |
| `P1-S2` | **Phase 1: Development Environment** | `chore/dev-environment` | Step 2: Install and configure dependencies | `chore/express-docker-setup` | ✅ Done |
| `P2-S3` | **Phase 2: Build the Application** | `feat/core-application` | Step 3: Design application routes, data models & four features | `feat/data-model-and-sessions`, `feat/comments`, `feat/profile`, `feat/search`, `feat/change-email` | ✅ Done |
| `P2-S4` | **Phase 2: Build the Application** | `feat/core-application` | Step 4: Implement & verify normal application behaviour | `feat/core-application` | ✅ Done |
| `P3-S5` | **Phase 3: Vulnerable Build and Baseline Testing** | `lab/vulnerable-baseline` | Step 5: Establish the vulnerable test build | `lab/vulnerable-build-setup` | ✅ Done |
| `P3-S6.1` | **Phase 3: Vulnerable Build and Baseline Testing** | `lab/vulnerable-baseline` | Step 6.1: Reflected XSS assessment (5+ variants) | `test/xss-reflected` | ⏳ Pending |
| `P3-S6.2` | **Phase 3: Vulnerable Build and Baseline Testing** | `lab/vulnerable-baseline` | Step 6.2: Stored XSS assessment (5+ variants) | `test/xss-stored` | ⏳ Pending |
| `P3-S6.3` | **Phase 3: Vulnerable Build and Baseline Testing** | `lab/vulnerable-baseline` | Step 6.3: DOM-based XSS assessment (5+ variants) | `test/xss-dom` | ⏳ Pending |
| `P3-S7` | **Phase 3: Vulnerable Build and Baseline Testing** | `lab/vulnerable-baseline` | Step 7: CSRF assessment & stored-XSS-to-CSRF chain | `lab/attacker-site`, `test/csrf-and-chain` | ⏳ Pending |
| `P4-S8` | **Phase 4: Implement the Security Controls** | `fix/security-controls` | Step 8: Apply output encoding | `fix/output-encoding` | ⏳ Pending |
| `P4-S9` | **Phase 4: Implement the Security Controls** | `fix/security-controls` | Step 9: Add input validation | `fix/input-validation` | ⏳ Pending |
| `P4-S10` | **Phase 4: Implement the Security Controls** | `fix/security-controls` | Step 10: Configure CSP (Report-Only & Enforced) | `security/csp-report-only` → `security/csp-enforced` | ⏳ Pending |
| `P4-S11` | **Phase 4: Implement the Security Controls** | `fix/security-controls` | Step 11: Secure session cookies (`HttpOnly` & `SameSite`) | `security/cookie-flags` | ⏳ Pending |
| `P4-S12` | **Phase 4: Implement the Security Controls** | `fix/security-controls` | Step 12: Add CSRF token protection | `security/csrf-tokens` | ⏳ Pending |
| `P5-S13` | **Phase 5: Security Verification** | `test/security-verification` | Step 13: Re-test the fixed application | `test/fixed-retests` | ⏳ Pending |
| `P5-S14` | **Phase 5: Security Verification** | `test/security-verification` | Step 14: Run validation cases (`TC-01` to `TC-05`) | `test/validation-tc01-tc05` | ⏳ Pending |
| `P5-S15` | **Phase 5: Security Verification** | `test/security-verification` | Step 15: Repeat and compare (two-run replay) | `test/two-run-comparison` | ⏳ Pending |
| `P5-S16` | **Phase 5: Security Verification** | `test/security-verification` | Step 16: Analyse residual risk | `docs/residual-risk-analysis` | ⏳ Pending |
| `P6-S17` | **Phase 6: Evidence and Technical Delivery** | `docs/evidence-and-delivery` | Step 17: Organise the evidence | `docs/evidence-and-sha256` | ⏳ Pending |
| `P6-S18` | **Phase 6: Evidence and Technical Delivery** | `docs/evidence-and-delivery` | Step 18: Finalise the technical package & SHA-256 hashes | `docs/evidence-and-sha256`, `docs/readme-and-final-package` | ⏳ Pending |
| `P6-S19` | **Phase 6: Evidence and Technical Delivery** | `docs/evidence-and-delivery` | Step 19: Verify the final environment | `docs/readme-and-final-package` | ⏳ Pending |

---

## Before vs. After Evidence Tracker (Vulnerable vs. Fixed Code)

> **Rule:** Capture and save **all "Before" evidence** on `vulnerable-build` (Phase 3) **before** applying fixes in Phase 4, and keep `vulnerable-build` separate so both states remain reproducible. Every fixed attack re-test must be run **twice** (Run 1 & Run 2), and all screenshots must use **synthetic data only** (`alice`, `bob`, `admin`) with no personal information.

| Vulnerability / Control Area | Before Solving (`vulnerable-build`) | After Solving (Fixed Build on `main`) | Before Status | After Status |
| :--- | :--- | :--- | :--- | :--- |
| **Reflected XSS** *(Search)* | `evidence/vulnerable/reflected-xss/` — 5+ variants, HTTP req/res (Burp/ZAP), screenshot showing script execution | `evidence/fixed/xss-retests/` — same Test IDs replayed **2x** (Run 1 & Run 2), HTTP req/res + screenshot showing encoding/validation/CSP block | ⏳ Pending | ⏳ Pending |
| **Stored XSS** *(Comments)* | `evidence/vulnerable/stored-xss/` — 5+ variants submitted by test user, HTTP req/res, revisit screenshot showing execution | `evidence/fixed/xss-retests/` — same Test IDs replayed **2x** (Run 1 & Run 2), HTTP req/res + screenshot showing safe rendering/rejection/CSP | ⏳ Pending | ⏳ Pending |
| **DOM-based XSS** *(Client JS sinks)* | `evidence/vulnerable/dom-xss/` — 5+ variants, unsafe DOM sink trace, browser DevTools/console screenshot | `evidence/fixed/xss-retests/` — same Test IDs replayed **2x** (Run 1 & Run 2), DevTools/DOM screenshot confirming safe DOM handling & CSP | ⏳ Pending | ⏳ Pending |
| **CSRF & XSS-to-CSRF Chain** *(Change Email + `attacker-site`)* | `evidence/vulnerable/csrf/` — forged request from `attacker.test` & stored-XSS chain, HTTP req/res proving email changed, screenshot + DevTools cookie view | `evidence/fixed/csrf-retests/` — replayed **2x** (Run 1 & Run 2), HTTP 403/rejection evidence, screenshot + DevTools proving `HttpOnly` & `SameSite` cookies + CSRF token | ⏳ Pending | ⏳ Pending |
| **CSP (Report-Only → Enforced)** | Baseline without CSP (normal behaviour + unrestricted inline/script execution in Phase 3) | `evidence/fixed/csp-reports/` — Stage 1 `Content-Security-Policy-Report-Only` violation JSON logs + Stage 2 enforced CSP headers & zero errors on `TC-01` | ⏳ Pending | ⏳ Pending |
| **Normal & Validation Flows (`TC-01`–`TC-05`)** | Phase 2 Step 4 confirmation that comments, profile, search, and authenticated email change work pre-fix | `evidence/fixed/regression-tests/` — `TC-01`–`TC-05` expected vs. actual pass/fail logs, HTTP req/res & screenshots (legitimate flows pass; invalid input rejected) | ⏳ Pending | ⏳ Pending |
| **Comparison, Residual Risk & Integrity** | Baseline test-case register (Phase 3) + SHA-256 hashes of vulnerable evidence | Run 1 vs. Run 2 comparison, Before/After residual-risk table (actual outcomes), and SHA-256 hashes (`sha256sum`) for key `evidence/` files | ⏳ Pending | ⏳ Pending |

### Required Details Inside Every Evidence Record (Before & After)
- [ ] **Test ID** (matching the test-case register in both `vulnerable` and `fixed` runs)
- [ ] **Short description** and **vulnerability/control category**
- [ ] **Browser & tool versions** (Firefox, Chromium, Burp Suite / OWASP ZAP, Node.js, Docker)
- [ ] **Observed result** (actual output, never assumed)
- [ ] **HTTP evidence** (full request & response headers/body)
- [ ] **Cropped screenshot** (synthetic test accounts/data only; zero PII)
- [ ] **Run number** (`Run 1` and `Run 2` for fixed-build verification)
- [ ] **SHA-256 hash** (`sha256sum` saved for important evidence files)

---

## Phase 1 -- Development Environment

**Phase Branch:** `chore/dev-environment`  
**More Specific Branches:**
- `chore/workspace-scaffold` *(Step 1)*
- `chore/express-docker-setup` *(Step 2)*

### Step 1: Create the project workspace (`chore/workspace-scaffold`)
- [x] Initialize the Git repository in the project root (`xss-csrf-full-chain/`).
- [x] Create the separated directory layout:
  - [x] `app/src/routes/`
  - [x] `app/src/controllers/`
  - [x] `app/src/middleware/`
  - [x] `app/src/views/`
  - [x] `app/src/public/`
  - [x] `app/src/server.js` *(placeholder; `app/package.json` added in `P1-S2`)*
  - [x] `attacker-site/public/`
  - [x] `tests/xss/`, `tests/csrf/`, and `tests/regression/`
  - [x] `evidence/vulnerable/` and `evidence/fixed/`
  - [x] `README.md` *(and `.gitignore`; `docker-compose.yml` added in `P1-S2`)*

### Step 2: Install and configure dependencies (`chore/express-docker-setup`)
- [x] Initialize `app/package.json`.
- [x] Install Express and only the view/template or frontend dependencies required for the four agreed features (`express`, `ejs`, `dotenv`).
- [x] Configure environment variables and the application port (`.env.example`, `PORT=3000`).
- [x] Implement a basic health-check route (`GET /health`).
- [x] Create `app/Dockerfile`, `app/.dockerignore`, and `docker-compose.yml`.
- [x] Restrict application and test services to the approved local lab only (`127.0.0.1:3000:3000`).
- [x] **Checkpoint:** Verify the Docker/Node.js application starts cleanly and its home page is reachable locally.

---

## Phase 2 -- Build the Application

**Phase Branch:** `feat/core-application`  
**More Specific Branches:**
- `feat/data-model-and-sessions` *(data models & synthetic test auth)*
- `feat/comments` *(Comments feature)*
- `feat/profile` *(Profile feature)*
- `feat/search` *(Search feature)*
- `feat/change-email` *(Change Email feature)*

### Step 3: Design the application routes and data
- [x] Define the minimum data models (using synthetic data only) for:
  - [x] Test users *(Phase 1 Proposal: e.g., `alice`, `bob`, `admin`; no real user data)*
  - [x] Comments
  - [x] Profile information
  - [x] Email-change requests or updates
- [x] Implement the four core features (`feat/comments`, `feat/profile`, `feat/search`, `feat/change-email`):
  - [x] **Comments:** Display and submit comments.
  - [x] **Profile:** Display and update synthetic user profile information.
  - [x] **Search:** Accept a search term and display the result.
  - [x] **Change Email:** Allow an authenticated test user to submit an email change.

### Step 4: Implement normal application behaviour
- [x] Verify all pages load without errors.
- [x] Verify all forms accept valid input and display stored/submitted data as expected.
- [x] Verify test-user login and session handling work.
- [x] Verify the change-email endpoint/workflow enforces an authenticated test session.
- [x] **Checkpoint:** Confirm all four features work normally **before** applying security controls.

---

## Phase 3 -- Vulnerable Build and Baseline Testing

**Phase Branch:** `lab/vulnerable-baseline` *(snapshot/preserve as `vulnerable-build` before moving to Phase 4)*  
**More Specific Branches:**
- `lab/vulnerable-build-setup` *(Step 5)*
- `test/xss-reflected` *(Step 6.1)*
- `test/xss-stored` *(Step 6.2)*
- `test/xss-dom` *(Step 6.3)*
- `lab/attacker-site` & `test/csrf-and-chain` *(Step 7)*

### Step 5: Establish the vulnerable test build (`lab/vulnerable-build-setup`)
- [x] Isolate a clearly labeled vulnerable build (`lab/vulnerable-baseline` + `APP_BUILD=vulnerable` badge) separate from the upcoming fixed version and disconnected from real services/accounts.
- [x] Seed synthetic test accounts, sample comments, and sample profile values.
- [x] Explicitly configure vulnerable session cookie attributes (`httpOnly: false`, `sameSite: 'none'`, `secure: false`) so the baseline CSRF test is not blocked by browser defaults *(Phase 1 Proposal note: browsers default to `SameSite=Lax`, and Chromium rejects non-`Secure` `SameSite=None`, so use Firefox or local HTTPS with `mkcert`)*.
- [x] Create the baseline **test-case register** (`tests/test-case-register.md`).
- [x] Record installed runtime/tool versions in `tests/test-case-register.md` *(Node, npm, Express, Docker, Compose, Git recorded; record Firefox/Chromium/Burp/ZAP versions when running browser tests)*.

### Step 6: Perform the agreed XSS assessments
- [ ] **6.1 Reflected XSS (`test/xss-reflected`):**
  - [ ] Trace the search input and result rendering path.
  - [ ] Execute approved test cases locally and record whether input renders as text or executable script.
  - [ ] Maintain and test **at least 5 Reflected XSS variants** in `tests/xss/`.
- [ ] **6.2 Stored XSS (`test/xss-stored`):**
  - [ ] Submit controlled test payloads via the comments feature using synthetic accounts.
  - [ ] Revisit the comments view and record unsafe rendering behaviour.
  - [ ] Maintain and test **at least 5 Stored XSS variants** in `tests/xss/`.
- [ ] **6.3 DOM-based XSS (`test/xss-dom`):**
  - [ ] Audit client-side JS reading/writing browser-controlled values and verify unsafe DOM sinks in the vulnerable build.
  - [ ] Record browser/DOM observations.
  - [ ] Maintain and test **at least 5 DOM-based XSS variants** in `tests/xss/`.
- [ ] Confirm **at least 15 XSS test variants total** are documented and tested.

### Step 7: Perform the agreed CSRF assessment (`lab/attacker-site`, `test/csrf-and-chain`)
- [ ] Build the separate local attacker test site in `attacker-site/public/` *(Phase 1 Proposal: serve under a distinct site name such as `shop.test` / `attacker.test` via hosts file so `SameSite` does not treat different ports on `localhost` as same-site)*.
- [ ] Target the local change-email feature using synthetic test accounts/sessions only.
- [ ] Verify the vulnerable build accepts unintended cross-site state-changing requests and save HTTP evidence.
- [ ] Assess the **stored-XSS-to-CSRF chain** strictly within the local lab and synthetic accounts.
- [ ] **Baseline output:** Complete the baseline test-case register with all observed results, pass/fail statuses, and evidence references.

---

## Phase 4 -- Implement the Security Controls

**Phase Branch:** `fix/security-controls`  
**More Specific Branches (one per control):**
- `fix/output-encoding` *(Step 8)*
- `fix/input-validation` *(Step 9)*
- `security/csp-report-only` -> `security/csp-enforced` *(Step 10)*
- `security/cookie-flags` *(Step 11)*
- `security/csrf-tokens` *(Step 12)*

### Step 8: Apply output encoding (`fix/output-encoding`)
- [ ] Audit every view and client-side script displaying user-controlled data (comments, profile values, search results, DOM sinks).
- [ ] Apply context-appropriate output encoding and safe DOM APIs.
- [ ] Verify benign/normal text displays properly.

### Step 9: Add input validation (`fix/input-validation`)
- [ ] Define accepted input formats and length limits for each user input field.
- [ ] Enforce server-side rejection of invalid input.
- [ ] Keep input validation decoupled from output encoding (validation never substitutes for encoding).

### Step 10: Configure Content Security Policy (`security/csp-report-only`, `security/csp-enforced`)
- [ ] **Stage 1 (Report-Only):** Enable `Content-Security-Policy-Report-Only`, exercise all normal features, and collect/review violation reports.
- [ ] **Stage 2 (Enforced):** Tune policy directives based on violation reports, then enable CSP enforcement.
- [ ] Verify benign test case `TC-01` passes with zero failures after enforcement.

### Step 11: Secure session cookies (`security/cookie-flags`)
- [ ] Set `HttpOnly` on session cookies.
- [ ] Set `SameSite` on session cookies.
- [ ] Verify and screenshot/record effective cookie attributes in browser DevTools (following the local site-name/browser setup from the proposal).

### Step 12: Add CSRF token protection (`security/csrf-tokens`)
- [ ] Generate a CSRF token tied to the authenticated test user's session.
- [ ] Include the CSRF token in the legitimate change-email workflow.
- [ ] Validate the CSRF token server-side before processing email updates.
- [ ] Verify legitimate email-change requests succeed.
- [ ] **Checkpoint:** Confirm the fixed build includes all six controls: output encoding, input validation, CSP, `HttpOnly`, `SameSite`, and CSRF tokens.

---

## Phase 5 -- Security Verification

**Phase Branch:** `test/security-verification`  
**More Specific Branches:**
- `test/fixed-retests` *(Step 13)*
- `test/validation-tc01-tc05` *(Step 14)*
- `test/two-run-comparison` *(Step 15)*
- `docs/residual-risk-analysis` *(Step 16)*

### Step 13: Re-test the fixed application (`test/fixed-retests`)
- [ ] Re-run all baseline XSS (15+ variants) and CSRF/chain test cases against the fixed build using the same Test IDs.
- [ ] Record each fixed-build result, supporting evidence, relevant security control, and any remaining limitation.

### Step 14: Run validation cases (`test/validation-tc01-tc05`)
- [ ] Write exact expected results for `TC-01` through `TC-05` in the test register **before execution**.
- [ ] Execute `TC-01` to `TC-05` (saving scripts/records in `tests/regression/`) and record pass/fail results for:
  - [ ] Normal comments and profile behaviour.
  - [ ] Normal search behaviour.
  - [ ] Legitimate email changes.
  - [ ] CSP behaviour across ordinary application features.
  - [ ] Rejection or safe handling of invalid/security test cases.

### Step 15: Repeat and compare (`test/two-run-comparison`)
- [ ] Replay every agreed attack test **twice** against the fixed build.
- [ ] Compare and document: Run 1 vs. Run 2 results, vulnerable vs. fixed results, browser observations, HTTP evidence, and any inconsistencies.
- [ ] Ensure every test marked "blocked" is strictly backed by recorded evidence.

### Step 16: Analyse residual risk (`docs/residual-risk-analysis`)
- [ ] Build the residual-risk analysis table from **actual observed test outcomes** (no assumed results) with columns:
  - [ ] Test case (XSS tests & CSRF tests)
  - [ ] Vulnerable build observed result
  - [ ] Fixed build observed result
  - [ ] Relevant/applicable control
  - [ ] Residual risk / remaining limitation

---

## Phase 6 -- Evidence and Technical Delivery

**Phase Branch:** `docs/evidence-and-delivery`  
**More Specific Branches:**
- `docs/evidence-and-sha256` *(Step 17 & hashing)*
- `docs/readme-and-final-package` *(Step 18 & 19)*

### Step 17: Organise the evidence (`docs/evidence-and-sha256`)
- [ ] Populate the structured evidence directories:
  - [ ] `evidence/vulnerable/reflected-xss/`
  - [ ] `evidence/vulnerable/stored-xss/`
  - [ ] `evidence/vulnerable/dom-xss/`
  - [ ] `evidence/vulnerable/csrf/`
  - [ ] `evidence/fixed/xss-retests/`
  - [ ] `evidence/fixed/csrf-retests/`
  - [ ] `evidence/fixed/csp-reports/`
  - [ ] `evidence/fixed/regression-tests/`
- [ ] Verify every evidence entry includes: Test ID, short description, browser/tool version, observed result, relevant HTTP evidence, screenshot (where useful), and run number.
- [ ] Confirm all screenshots are cropped appropriately, use synthetic data only, and contain zero personal information.

### Step 18: Finalise the technical package (`docs/readme-and-final-package`)
- [ ] Assemble and verify all required package artefacts:
  - [ ] Vulnerable application source code (`vulnerable-build` / dedicated directory)
  - [ ] Fixed application source code (`main` / dedicated directory)
  - [ ] `Dockerfile` and `docker-compose.yml`
  - [ ] `README.md` with setup, run, test, cleanup instructions, and logged tool/browser versions
  - [ ] Complete test-case register and results
  - [ ] HTTP evidence and screenshots
  - [ ] CSP reports
  - [ ] `TC-01`–`TC-05` results
  - [ ] Two-run comparison results
  - [ ] Residual-risk analysis table
  - [ ] SHA-256 hashes for important evidence files
  - [ ] *(From Phase 1 Proposal, if bundling full course deliverables)*: 12-page report, AI disclosure log, contribution ledger, peer evaluation, and demo slides.

### Step 19: Verify the final environment
- [ ] Perform a clean run of the project following `README.md` instructions from scratch.
- [ ] Verify both vulnerable and fixed builds can be demonstrated cleanly.
- [ ] Cross-check that every evidence reference matches the test-case register.
- [ ] Confirm the lab remains strictly local and isolated.
- [ ] Prepare explanations for each security control and its test outcomes ahead of the demo/viva.
- [ ] **Post-submission cleanup:** Remove all lab Docker containers and volumes after final submission.
