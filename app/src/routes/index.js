const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { verifyCsrfToken } = require('../middleware/csrf');
const {
  validateComment,
  validateProfile,
  validateSearch,
  validateEmailChange
} = require('../middleware/validation');
const authController = require('../controllers/authController');
const commentsController = require('../controllers/commentsController');
const profileController = require('../controllers/profileController');
const searchController = require('../controllers/searchController');
const emailController = require('../controllers/emailController');
const cspController = require('../controllers/cspController');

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
router.post('/comments', verifyCsrfToken, validateComment, commentsController.createComment);

router.get('/profile', requireAuth, profileController.showProfile);
router.post('/profile', requireAuth, verifyCsrfToken, validateProfile, profileController.saveProfile);

router.get('/search', validateSearch, searchController.search);

router.get('/change-email', requireAuth, emailController.showChangeEmail);
router.post('/change-email', requireAuth, verifyCsrfToken, validateEmailChange, emailController.submitChangeEmail);

router.get('/csp-dashboard', cspController.showDashboard);
router.get('/csp-dashboard/api', cspController.getViolationsJson);
router.get('/csp-bypass-lab', cspController.showBypassLab);

module.exports = router;
