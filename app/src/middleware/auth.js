const { findUserById } = require('../data/store');

/**
 * Attaches the currently logged-in synthetic user (if any) to req.user and res.locals.
 */
function attachUser(req, res, next) {
  const userId = req.session && req.session.userId;
  const user = userId ? findUserById(userId) : null;
  req.user = user;
  res.locals.currentUser = user;
  next();
}

/**
 * Requires an authenticated synthetic test session.
 */
function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).render('login', {
      title: 'Login Required',
      error: 'Please sign in with a synthetic test account to continue.'
    });
  }
  return next();
}

module.exports = {
  attachUser,
  requireAuth
};
