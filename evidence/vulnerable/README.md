# Vulnerable Build Evidence Guide

**Project:** CET231 -- P15: XSS & CSRF Full Chain  
**Team:** ExploitX (A1-T57)  
**Branch / Tag:** `lab/vulnerable-baseline` (`vulnerable-build`)

---

## Local Lab URLs (Cross-Site Setup Without Editing `hosts`)

- **Target Application (Vulnerable Build):** `http://localhost:3000` *(shows red `VULNERABLE BUILD` badge)*
- **Attacker Site (Local CSRF PoC):** `http://127.0.0.1:4000`

> Browsers treat `localhost` and `127.0.0.1` as **different sites (cross-site)** for `Origin` and `SameSite` cookie checks, allowing realistic cross-site CSRF testing locally without modifying the OS `hosts` file.

## Synthetic Test Accounts

| Username | Password | Initial Email | Role |
| :--- | :--- | :--- | :--- |
| `alice` | `alice123` | `alice@shop.test` | `user` |
| `bob` | `bob123` | `bob@shop.test` | `user` |
| `admin` | `admin123` | `admin@shop.test` | `admin` |

---

## Captured Evidence Index

### 1. Reflected XSS (`reflected-xss/`)
- `XSS-REF-01.png` – `XSS-REF-05.png`: Five reflected XSS variants executed via `/search?q=`.

### 2. Stored XSS (`stored-xss/`)
- `XSS-STR-01.png` – `XSS-STR-04.png`: Stored XSS variants executing on `/comments`.
- `XSS-STR-05_comments.png`: Stored `<a href="javascript:...">Click</a>` link rendered in comments list.
- `XSS-STR-05.png`: Alert triggered after clicking the stored `javascript:` link.

### 3. DOM-based XSS (`dom-xss/`)
- `XSS-DOM-01.png` – `XSS-DOM-05.png`: Five DOM-based XSS variants via `/?msg=` and `/#<payload>` (`innerHTML` sink in `dom-banner.js`).

### 4. CSRF & Stored-XSS-to-CSRF Chain (`csrf/`)
- `CSRF-01_attacker_site.png`: Attacker page on `http://127.0.0.1:4000` targeting `POST http://localhost:3000/change-email`.
- `CSRF-01_email_changed.png`: Forged cross-site request succeeded (`Email updated to pwned-by-csrf@attacker.test.`).
- `CSRF-01_profile_verified.png`: Profile page on `http://localhost:3000/profile` confirming the changed email.
- `CHAIN-01_payload_comment.png`: Stored XSS payload submitted to `/comments` to trigger `fetch('/change-email', ...)`.
- `CHAIN-01_email_changed.png`: Profile page confirming `alice`'s email was changed to `chained@attacker.test`.
