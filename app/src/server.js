require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');
const { attachUser } = require('./middleware/auth');
const routes = require('./routes');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const BUILD_MODE = process.env.APP_BUILD || 'vulnerable';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Intentionally vulnerable session cookie configuration for Phase 3 baseline lab testing
// (omits HttpOnly and SameSite attributes so login works over HTTP and CSRF PoC succeeds).
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'exploitx-local-lab-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: false,
      sameSite: false,
      secure: false
    }
  })
);

app.use(attachUser);
app.use((_req, res, next) => {
  res.locals.buildMode = BUILD_MODE;
  next();
});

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
