# XSS & CSRF Full Chain (CET231 -- P15)

**Team:** ExploitX (A1-T57)  
**Stack:** Node.js / Express, Docker & Docker Compose  
**Scope:** Local isolated lab only (`127.0.0.1`) using synthetic test accounts and data.

## Project Structure

```text
xss-csrf-full-chain/
├── app/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── views/
│   │   ├── public/
│   │   └── server.js
│   └── package.json          # Added in P1-S2
├── attacker-site/
│   └── public/
├── tests/
│   ├── xss/
│   ├── csrf/
│   └── regression/
├── evidence/
│   ├── vulnerable/
│   │   ├── reflected-xss/
│   │   ├── stored-xss/
│   │   ├── dom-xss/
│   │   └── csrf/
│   └── fixed/
│       ├── xss-retests/
│       ├── csrf-retests/
│       ├── csp-reports/
│       └── regression-tests/
├── docker-compose.yml        # Added in P1-S2
└── README.md
```
