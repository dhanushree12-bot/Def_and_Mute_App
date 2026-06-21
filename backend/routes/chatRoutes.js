const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { sendMessage, getHistory, clearHistory, getSummary } = require('../controllers/chatController');

router.post('/send', protect, sendMessage);
router.get('/history', protect, getHistory);
router.delete('/clear', protect, clearHistory);
router.get('/summary', protect, getSummary);

module.exports = router;
