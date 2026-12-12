const crypto = require('crypto');

function ensureCsrfToken(req, res, next) {
  if (req.session && !req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  }
  res.locals.csrfToken = req.session ? req.session.csrfToken : '';
  next();
}

function verifyCsrfToken(req, res, next) {
  const sessionToken = req.session && req.session.csrfToken;
  const submitted = (req.body && req.body._csrf) || req.headers['x-csrf-token'];

  if (
    typeof sessionToken !== 'string' ||
    typeof submitted !== 'string' ||
    sessionToken.length !== submitted.length
  ) {
    return res.status(403).send('Forbidden: Invalid or missing CSRF token.');
  }

  const valid = crypto.timingSafeEqual(
    Buffer.from(sessionToken, 'utf8'),
    Buffer.from(submitted, 'utf8')
  );

  if (!valid) {
    return res.status(403).send('Forbidden: Invalid or missing CSRF token.');
  }

  return next();
}

module.exports = {
  ensureCsrfToken,
  verifyCsrfToken
};
