const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { logSession, getDashboardStats, signToText, textToSign } = require('../controllers/communicationController');
const { translateText } = require('../controllers/translationController');

router.get('/stats', protect, getDashboardStats);
router.post('/session', protect, logSession);
router.post('/sign-to-text', protect, signToText);
router.post('/text-to-sign', protect, textToSign);
router.post('/translate', protect, translateText);

module.exports = router;
