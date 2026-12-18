# XSS & CSRF Full Chain (CET231 -- P15)

**Team:** ExploitX (A1-T57)  
**Stack:** Node.js `v24.18.0`, Express `^5.3.0`, EJS, Docker `27.3.1` / Docker Compose `v2.30.3-desktop.1`  
**Browsers & Proxy Tested:** Microsoft Edge `159.0.4402.55` (Chromium), Mozilla Firefox `162.0.1`, OWASP ZAP `2.15.0`  
**Scope:** Local isolated lab only (`127.0.0.1`) using synthetic test accounts (`alice`, `bob`, `admin`).

## Quick Start

```powershell
# Start app (127.0.0.1:3000) and attacker-site (127.0.0.1:4000)
npm run infra:up

# Check status / logs
npm run infra:ps
npm run infra:logs

# Stop & clean up containers and volumes
npm run infra:down:v
```

For local development with `nodemon`:
```powershell
npm run dev
```

## Demonstrating Both Builds
- **Vulnerable Build:** `git checkout vulnerable-build` (tag preserved at end of Phase 3)
- **Fixed Build:** `git checkout main` (all 6 security controls active)

## Running Automated Verification Tests
- **Vulnerable baseline:** `node tests/run-vulnerable-baseline.js`
- **Fixed verification (2x replay + `TC-01`–`TC-05`):** `node tests/run-fixed-verification.js`

## Key Documentation & Evidence
- [Implementation Plan](./docs/ExploitX_Technical_Implementation_Plan.md)
- [Checklist & Progress Tracker](./docs/CHECKLIST.md)
- [Run Guide](./docs/RUN_GUIDE.md)
- [Test-Case Register](./tests/test-case-register.md)
- [Residual Risk Analysis](./docs/RESIDUAL_RISK_ANALYSIS.md)
- [Evidence SHA-256 Hashes](./evidence/SHA256SUMS.txt)
