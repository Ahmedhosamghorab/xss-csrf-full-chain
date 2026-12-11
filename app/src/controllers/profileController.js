const { updateProfile } = require('../data/store');

function showProfile(req, res) {
  res.render('profile', {
    title: 'Profile',
    user: req.user,
    message: null
  });
}

function saveProfile(req, res) {
  const { displayName, bio } = req.body;
  const updated = updateProfile(req.user.id, { displayName, bio });
  res.render('profile', {
    title: 'Profile',
    user: updated,
    message: 'Profile updated.'
  });
}

module.exports = {
  showProfile,
  saveProfile
};
