require('dotenv').config();
const path = require('path');
const express = require('express');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'xss-csrf-full-chain-app',
    port: PORT,
    env: process.env.NODE_ENV || 'development'
  });
});

app.get('/', (_req, res) => {
  res.render('home', {
    title: 'ExploitX Lab App',
    port: PORT
  });
});

app.listen(PORT, HOST, () => {
  console.log(`ExploitX lab app listening on http://${HOST}:${PORT}`);
});
