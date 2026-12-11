const { updateEmail } = require('../data/store');

function showChangeEmail(req, res) {
  res.render('change-email', {
    title: 'Change Email',
    user: req.user,
    message: null
  });
}

function submitChangeEmail(req, res) {
  const newEmail = req.body.email || '';
  if (!newEmail.trim()) {
    return res.status(400).render('change-email', {
      title: 'Change Email',
      user: req.user,
      message: 'Please enter an email address.'
    });
  }
  const result = updateEmail(req.user.id, newEmail.trim());
  return res.render('change-email', {
    title: 'Change Email',
    user: result.user,
    message: `Email updated to ${result.user.email}.`
  });
}

module.exports = {
  showChangeEmail,
  submitChangeEmail
};
