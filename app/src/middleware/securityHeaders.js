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

function getCspLogPath() {
  if (process.env.CSP_LOG_FILE) {
    return path.resolve(process.env.CSP_LOG_FILE);
  }
  return path.resolve(__dirname, '../../../evidence/fixed/csp-reports/csp-violations.log');
}

function handleCspReport(req, res) {
  const report = req.body && (req.body['csp-report'] || req.body);
  const logFile = getCspLogPath();
  const logDir = path.dirname(logFile);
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

function readCspViolations() {
  const logFile = getCspLogPath();
  if (!fs.existsSync(logFile)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(logFile, 'utf8');
    return raw
      .split(/\r?\n/)
      .filter((line) => line.trim().length > 0)
      .map((line) => {
        try {
          return JSON.parse(line);
        } catch (_err) {
          return null;
        }
      })
      .filter(Boolean)
      .reverse();
  } catch (_err) {
    return [];
  }
}

module.exports = {
  CSP_DIRECTIVES,
  cspMiddleware,
  handleCspReport,
  getCspLogPath,
  readCspViolations
};
