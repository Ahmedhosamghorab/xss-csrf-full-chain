/**
 * Server-side input validation middleware (decoupled from output encoding).
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateComment(req, res, next) {
  const text = typeof req.body.text === 'string' ? req.body.text.trim() : '';
  if (!text || text.length > 500) {
    return res.status(400).render('comments', {
      title: 'Comments',
      comments: require('../data/store').getAllComments(),
      message: 'Validation error: comment must be between 1 and 500 characters.'
    });
  }
  req.body.text = text;
  return next();
}

function validateProfile(req, res, next) {
  const displayName = typeof req.body.displayName === 'string' ? req.body.displayName.trim() : '';
  const bio = typeof req.body.bio === 'string' ? req.body.bio.trim() : '';
  if (displayName.length < 2 || displayName.length > 50 || bio.length > 300) {
    return res.status(400).render('profile', {
      title: 'Profile',
      user: req.user,
      message: 'Validation error: display name must be 2-50 chars and bio max 300 chars.'
    });
  }
  req.body.displayName = displayName;
  req.body.bio = bio;
  return next();
}

function validateSearch(req, res, next) {
  const q = typeof req.query.q === 'string' ? req.query.q : '';
  if (q.length > 100) {
    return res.status(400).render('search', {
      title: 'Search',
      query: q.slice(0, 100),
      results: { comments: [], users: [] }
    });
  }
  return next();
}

function validateEmailChange(req, res, next) {
  const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
  if (!email || email.length > 120 || !EMAIL_REGEX.test(email)) {
    return res.status(400).render('change-email', {
      title: 'Change Email',
      user: req.user,
      message: 'Validation error: please provide a valid email address (max 120 chars).'
    });
  }
  req.body.email = email;
  return next();
}

module.exports = {
  validateComment,
  validateProfile,
  validateSearch,
  validateEmailChange
};
