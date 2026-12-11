const express = require('express');
const { requireAuth } = require('../middleware/auth');
const authController = require('../controllers/authController');
const commentsController = require('../controllers/commentsController');
const profileController = require('../controllers/profileController');
const searchController = require('../controllers/searchController');
const emailController = require('../controllers/emailController');

const router = express.Router();

router.get('/', (_req, res) => {
  res.render('home', {
    title: 'ExploitX Lab App',
    port: Number(process.env.PORT) || 3000
  });
});

router.get('/login', authController.showLogin);
router.post('/login', authController.login);
router.post('/logout', authController.logout);

router.get('/comments', commentsController.listComments);
router.post('/comments', commentsController.createComment);

router.get('/profile', requireAuth, profileController.showProfile);
router.post('/profile', requireAuth, profileController.saveProfile);

router.get('/search', searchController.search);

router.get('/change-email', requireAuth, emailController.showChangeEmail);
router.post('/change-email', requireAuth, emailController.submitChangeEmail);

module.exports = router;
