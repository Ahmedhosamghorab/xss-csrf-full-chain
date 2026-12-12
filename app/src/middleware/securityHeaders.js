const fs = require('fs');
const path = require('path');

const CSP_DIRECTIVES = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  'report-uri /csp-report'
].join('; ');

function cspMiddleware(req, res, next) {
  const mode = process.env.CSP_MODE || 'enforced';
  if (mode === 'report-only') {
    res.setHeader('Content-Security-Policy-Report-Only', CSP_DIRECTIVES);
  } else {
    res.setHeader('Content-Security-Policy', CSP_DIRECTIVES);
  }
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
}

function handleCspReport(req, res) {
  const report = req.body && (req.body['csp-report'] || req.body);
  const logDir = path.resolve(__dirname, '../../../evidence/fixed/csp-reports');
  const logFile = path.join(logDir, 'csp-violations.log');
  const entry = JSON.stringify({
    timestamp: new Date().toISOString(),
    mode: process.env.CSP_MODE || 'enforced',
    report
  });
  try {
    fs.mkdirSync(logDir, { recursive: true });
    fs.appendFileSync(logFile, entry + '\n', 'utf8');
  } catch (_err) {
    // Ignore file write errors in read-only containers
  }
  res.status(204).end();
}

module.exports = {
  CSP_DIRECTIVES,
  cspMiddleware,
  handleCspReport
};
