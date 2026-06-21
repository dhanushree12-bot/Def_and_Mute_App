const Session = require('../models/Session');

exports.logSession = async (req, res) => {
  try {
    const { module, inputData, outputData, language, emotion, duration } = req.body;
    const session = await Session.create({ userId: req.user.id, module, inputData, outputData, language, emotion, duration });
    res.status(201).json({ success: true, session });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const sessions = await Session.find({ userId: req.user.id });
    const stats = {
      totalSessions: sessions.length,
      byModule: {},
      recentActivity: sessions.slice(-5).reverse(),
    };
    sessions.forEach(s => {
      stats.byModule[s.module] = (stats.byModule[s.module] || 0) + 1;
    });
    res.json({ success: true, stats });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Placeholder route for future custom model integration
exports.signToText = async (req, res) => {
  res.json({ success: true, text: 'Sign language recognition placeholder — connect sign_model.h5 here', emotion: 'neutral' });
};

exports.textToSign = async (req, res) => {
  const { text } = req.body;
  res.json({ success: true, signs: text?.split(' ').map(word => ({ word, gesture: `gesture_${word.toLowerCase()}` })) || [] });
};
