# Residual Risk Analysis & Two-Run Comparison

**Project:** CET231 -- P15: XSS & CSRF Full Chain  
**Team:** ExploitX (A1-T57)  

## Two-Run Comparison Summary (`Run 1` vs `Run 2` on Fixed Build)
- **Reflected XSS (`XSS-REF-01`–`05`):** 5/5 Exploitable on Vulnerable → 5/5 Blocked/Encoded on Fixed (`Run 1` = `Run 2`, 100% consistent)
- **Stored XSS (`XSS-STR-01`–`05`):** 5/5 Exploitable on Vulnerable → 5/5 Blocked/Encoded on Fixed (`Run 1` = `Run 2`, 100% consistent)
- **DOM-based XSS (`XSS-DOM-01`–`05`):** 5/5 Exploitable on Vulnerable → 5/5 Blocked via `textContent` on Fixed (`Run 1` = `Run 2`, 100% consistent)
- **CSRF & Chain (`CSRF-01`, `CHAIN-01`):** 2/2 Exploitable on Vulnerable → 2/2 Blocked (`403` / encoded) on Fixed (`Run 1` = `Run 2`, 100% consistent)

## Residual Risk Table (Actual Observed Outcomes)

| Test Case | Vulnerable Build (Observed) | Fixed Build (Observed — Run 1 & Run 2) | Relevant Control(s) | Residual Risk / Remaining Limitation |
| :--- | :--- | :--- | :--- | :--- |
| `XSS-REF-01`–`05` *(Reflected XSS)* | Unescaped payload reflected in `/search` HTML (`200 OK`) | Payload HTML-encoded (`&lt;...&gt;`); raw payload absent; CSP `script-src 'self'` active | Output encoding (`<%= %>`), Input validation (`max 100`), Enforced CSP | Encoding is context-specific (HTML body); future attribute/JS contexts must be audited separately |
| `XSS-STR-01`–`05` *(Stored XSS)* | Unescaped payload stored & rendered on `/comments` | Payload HTML-encoded; `max 500` length limit; CSP `script-src 'self'` active | Output encoding (`<%= %>`), Input validation (`1-500`), Enforced CSP | In-memory store resets on restart; if rich-text HTML is ever added, a dedicated sanitizer (e.g., DOMPurify) is needed |
| `XSS-DOM-01`–`05` *(DOM-based XSS)* | `innerHTML` sink in `/dom-banner.js` renders raw HTML | Replaced with `textContent`; Enforced CSP active | Safe DOM API (`textContent`), Enforced CSP | Any future client-side script introducing `innerHTML` or `eval` would bypass server-side encoding |
| `CSRF-01` *(Change Email)* | Cross-site `POST /change-email` (`Origin: attacker.test`) succeeded (`200 OK`) | Rejected with `403 Forbidden` when `_csrf` token missing/invalid; `SameSite=Lax` + `HttpOnly` set | CSRF token (`timingSafeEqual`), `SameSite=Lax`, `HttpOnly`, Email format validation | `secure: false` is used for local `127.0.0.1` HTTP lab; production requires HTTPS with `Secure` flag |
| `CHAIN-01` *(Stored-XSS-to-CSRF)* | Stored XSS `fetch('/change-email')` rendered unescaped | Stored payload HTML-encoded AND `POST /change-email` requires valid `_csrf` token | Output encoding, Enforced CSP, CSRF token, `HttpOnly` cookie | If an XSS vulnerability were ever introduced on the same origin, it could read `_csrf` from the DOM |
