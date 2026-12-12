require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');
const { attachUser } = require('./middleware/auth');
const { cspMiddleware, handleCspReport } = require('./middleware/securityHeaders');
const { ensureCsrfToken } = require('./middleware/csrf');
const routes = require('./routes');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const BUILD_MODE = process.env.APP_BUILD || 'fixed';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.json({ type: ['application/json', 'application/csp-report'] }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(cspMiddleware);

// Hardened session cookie configuration (HttpOnly + SameSite=Lax)
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'exploitx-local-lab-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: false
    }
  })
);

app.use(attachUser);
app.use(ensureCsrfToken);
app.use((_req, res, next) => {
  res.locals.buildMode = BUILD_MODE;
  next();
});

app.post('/csp-report', handleCspReport);

app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'xss-csrf-full-chain-app',
    build: BUILD_MODE,
    port: PORT,
    env: process.env.NODE_ENV || 'development'
  });
});

app.use('/', routes);

app.listen(PORT, HOST, () => {
  console.log(`ExploitX lab app listening on http://${HOST}:${PORT}`);
});
