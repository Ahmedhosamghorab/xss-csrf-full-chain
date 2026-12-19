const { CSP_DIRECTIVES, readCspViolations } = require('../middleware/securityHeaders');

function showDashboard(_req, res) {
  const violations = readCspViolations();
  const directiveCounts = {};
  let reportOnlyCount = 0;
  let enforcedCount = 0;

  for (const entry of violations) {
    if (entry.mode === 'report-only') {
      reportOnlyCount += 1;
    } else {
      enforcedCount += 1;
    }
    const r = entry.report || {};
    const directive = r['effective-directive'] || r['violated-directive'] || 'unknown';
    directiveCounts[directive] = (directiveCounts[directive] || 0) + 1;
  }

  const directiveSummary = Object.entries(directiveCounts)
    .map(([directive, count]) => ({ directive, count }))
    .sort((a, b) => b.count - a.count);

  res.render('csp-dashboard', {
    title: 'CSP Report-Only Dashboard',
    cspMode: process.env.CSP_MODE || 'enforced',
    policy: CSP_DIRECTIVES,
    totalCount: violations.length,
    reportOnlyCount,
    enforcedCount,
    directiveSummary,
    violations
  });
}

function getViolationsJson(_req, res) {
  const violations = readCspViolations();
  res.status(200).json({
    mode: process.env.CSP_MODE || 'enforced',
    policy: CSP_DIRECTIVES,
    total: violations.length,
    violations
  });
}

/**
 * Isolated Stretch-Bonus Lab Route: demonstrates the CSP `base-uri` bypass
 * when a site uses a script nonce without `base-uri 'self'`, and shows how
 * our hardened CSP (`base-uri 'self'; script-src 'self'`) blocks and reports it.
 */
function showBypassLab(req, res) {
  const variant = req.query.variant === 'weak' ? 'weak' : 'hardened';
  const inject = typeof req.query.inject === 'string' ? req.query.inject : '';
  const nonce = 'labdemo2026nonce';

  let activePolicy;
  if (variant === 'weak') {
    // Misconfigured CSP: uses script nonce but omits `base-uri 'self'`
    activePolicy = `default-src 'self'; script-src 'nonce-${nonce}'; style-src 'self'; object-src 'none'; report-uri /csp-report`;
    res.setHeader('Content-Security-Policy', activePolicy);
    res.removeHeader('Content-Security-Policy-Report-Only');
  } else {
    // Hardened CSP: includes `base-uri 'self'` and strict `script-src 'self'`
    activePolicy = CSP_DIRECTIVES;
  }

  res.render('csp-bypass-lab', {
    title: 'CSP Bypass Lab (base-uri)',
    variant,
    inject,
    nonce,
    activePolicy
  });
}

module.exports = {
  showDashboard,
  getViolationsJson,
  showBypassLab
};
