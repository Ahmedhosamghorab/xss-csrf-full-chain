# How to Run the ExploitX Lab Application

**Project:** CET231 -- P15: XSS & CSRF Full Chain  
**Team:** ExploitX (A1-T57)  
**Scope:** Local isolated lab only (`127.0.0.1`) using synthetic test accounts and sample data.

---

## Prerequisites

- **Docker Engine & Docker Compose** (recommended), **or**
- **Node.js (LTS / v24+)** and **npm** (for running directly without Docker)

All commands below assume your terminal is in the repository root:

```powershell
cd e:\SUT\CyberSecurity\xss-csrf-full-chain
```

---

## Option 1: Run with Docker Compose (Recommended)

### Shorthand Commands (`npm run infra:*`)

From the repository root (or `app/`):

```powershell
npm run infra:up      # Build and start containers in the background
npm run infra:ps      # Check container status & health (root)
npm run infra:logs    # Follow container logs (root)
npm run infra:down    # Stop and remove containers
npm run infra:down:v  # Stop and remove containers + volumes (root)
```

### Raw Docker Compose Commands

1. **Build and start the container:**

   ```powershell
   docker compose up --build
   ```

   To run in the background (detached):

   ```powershell
   docker compose up -d --build
   ```

2. **Check container status and health:**

   ```powershell
   docker compose ps
   ```

   Wait until `exploitx-lab-app` reports `healthy`.

3. **View logs (if running detached):**

   ```powershell
   docker compose logs -f app
   ```

4. **Stop and clean up:**

   ```powershell
   docker compose down
   ```

   To also remove networks/volumes:

   ```powershell
   docker compose down -v
   ```

---

## Option 2: Run Locally with Node.js

1. **(Optional) Create a local `.env` file** from [`.env.example`](../.env.example):

   ```powershell
   Copy-Item .env.example app\.env
   ```

   Default environment variables:
   - `PORT=3000`
   - `HOST=127.0.0.1`
   - `NODE_ENV=development`

2. **Install dependencies:**

   ```powershell
   cd app
   npm install
   ```

3. **Start the server:**

   - Standard start:
     ```powershell
     npm start
     ```
   - Development auto-reload mode (`nodemon`):
     ```powershell
     npm run dev
     ```
     *(You can also run `npm run dev` directly from the repository root.)*

4. **Stop the server:** Press `Ctrl + C` in the terminal.

---

## Accessing & Verifying the Application

Once running, the app is bound strictly to `127.0.0.1:3000`:

- **Home:** `http://127.0.0.1:3000/`
- **Health check:** `http://127.0.0.1:3000/health`  
  Expected response (`200 OK`):
  ```json
  {"status":"ok","service":"xss-csrf-full-chain-app","port":3000,"env":"development"}
  ```

### Available Routes

| Route | Auth Required | Purpose |
| :--- | :--- | :--- |
| `GET /` | No | Home page with navigation links |
| `GET /health` | No | JSON health-check endpoint |
| `GET /login`, `POST /login` | No | Sign in with a synthetic test account |
| `POST /logout` | Yes | Destroy the current session |
| `GET /comments`, `POST /comments` | No | View and submit comments |
| `GET /search?q=...` | No | Search comments and synthetic users |
| `GET /profile`, `POST /profile` | Yes | View and update display name and bio |
| `GET /change-email`, `POST /change-email` | Yes | Update the signed-in user's email |

### Synthetic Test Accounts

Defined in [`app/src/data/store.js`](../app/src/data/store.js):

| Username | Password | Initial Email | Role |
| :--- | :--- | :--- | :--- |
| `alice` | `alice123` | `alice@shop.test` | `user` |
| `bob` | `bob123` | `bob@shop.test` | `user` |
| `admin` | `admin123` | `admin@shop.test` | `admin` |

> **Note:** Data is stored in memory, so restarting the container or Node.js process resets all comments, profile edits, and email changes back to their initial seeded state.
