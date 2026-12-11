const { findUserByUsername } = require('../data/store');

function showLogin(req, res) {
  if (req.user) {
    return res.redirect('/profile');
  }
  return res.render('login', { title: 'Login', error: null });
}

function login(req, res) {
  const { username, password } = req.body;
  const user = findUserByUsername(username);
  if (!user || user.password !== password) {
    return res.status(401).render('login', {
      title: 'Login',
      error: 'Invalid synthetic username or password.'
    });
  }
  req.session.userId = user.id;
  return res.redirect('/profile');
}

function logout(req, res) {
  req.session.destroy(() => {
    res.redirect('/');
  });
}

module.exports = {
  showLogin,
  login,
  logout
};
