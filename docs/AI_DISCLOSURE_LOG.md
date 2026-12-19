# AI-Assisted Code & Debugging Disclosure Log (Appendix D)

**Project:** CET231 -- P15: XSS & CSRF Full Chain  
**Team:** ExploitX (A1-T57)  
**Policy Reference:** Phase 1 Proposal Section 6 & Phase 2 Report Template (*"Do not use AI to write the report narrative. AI-assisted code or debugging must be disclosed, and you must explain every line in the viva."*)

> **Declaration:** AI assistance was used **only** for local lab application scaffolding, security control implementation/debugging, automated test scripts, and evidence organization/hashing. The **Phase 2 report narrative**, analysis prose, viva preparation, and team evaluations are written by the ExploitX team members themselves.

| Date | Area | AI Assistance Used | Verification by Team |
| :--- | :--- | :--- | :--- |
| 2026-12-11 | Phase 1–2 Lab Setup & Core App | Assisted with Express 5 / EJS / Docker Compose scaffolding, synthetic in-memory store (`alice`, `bob`, `admin`), and core routes (`Comments`, `Profile`, `Search`, `Change Email`). | Verified locally via Docker Compose (`127.0.0.1:3000`), `/health`, and end-to-end route/session tests. |
| 2026-12-11 – 2026-12-12 | Phase 3–4 Vulnerable & Fixed Builds | Assisted with intentionally vulnerable baseline sinks (`<%- %>`, `innerHTML`), the 6 defences (`<%= %>`, `textContent`, `validation.js`, `securityHeaders.js` CSP Report-Only/Enforced, `HttpOnly`/`SameSite=Lax`, `csrf.js`), and automated 2x replay scripts. | Tested manually in Microsoft Edge, Mozilla Firefox, and OWASP ZAP `2.15.0` across both vulnerable and fixed builds. |
| 2026-12-16 – 2026-12-18 | Debugging & Evidence Organization | Debugged HTTP `SameSite=None` browser cookie rejection (switched vulnerable build to omit `SameSite` and cross-site PoC to `localhost:3000` vs. `127.0.0.1:4000`), fixed inline-style CSP conflict on `#dom-welcome` (`styles.css`), and generated `evidence/SHA256SUMS.txt`. | Team manually executed XSS, CSRF, chain, and OWASP ZAP `2.15.0` captures and inspected every screenshot and HTTP header. |
