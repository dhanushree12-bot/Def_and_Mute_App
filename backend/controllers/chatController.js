const axios = require('axios');
const ChatHistory = require('../models/ChatHistory');
const { buildGeminiPrompt, parseGeminiResponse } = require('../services/geminiService');

exports.sendMessage = async (req, res) => {
  try {
    const { message, emotion = 'neutral', context = 'general' } = req.body;
    const userId = req.user.id;
    const language = req.user.language || 'en';

    // Retrieve last 10 messages for context
    const history = await ChatHistory.find({ userId }).sort({ timestamp: -1 }).limit(10).lean();
    const historyFormatted = history.reverse().map(h => ({ role: h.sender === 'user' ? 'user' : 'model', parts: [{ text: h.message }] }));

    // Save user message
    await ChatHistory.create({ userId, message, sender: 'user', context, emotion, language });

    // Build prompt and call Gemini
    const botReply = await buildGeminiPrompt({ message, history: historyFormatted, language, context, emotion });

    // Save bot reply
    await ChatHistory.create({ userId, message: botReply, sender: 'bot', context, emotion, language });

    res.json({ success: true, reply: botReply, language, context });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const { limit = 50, page = 1 } = req.query;
    const history = await ChatHistory.find({ userId: req.user.id })
      .sort({ timestamp: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));
    res.json({ success: true, history: history.reverse() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.clearHistory = async (req, res) => {
  try {
    await ChatHistory.deleteMany({ userId: req.user.id });
    res.json({ success: true, message: 'Chat history cleared' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getSummary = async (req, res) => {
  try {
    const history = await ChatHistory.find({ userId: req.user.id }).sort({ timestamp: -1 }).limit(20).lean();
    if (!history.length) return res.json({ success: true, summary: 'No conversation history yet.' });

    const convo = history.reverse().map(h => `${h.sender}: ${h.message}`).join('\n');
    const summary = await buildGeminiPrompt({
      message: `Summarize this conversation in 2-3 sentences:\n${convo}`,
      history: [],
      language: req.user.language || 'en',
      context: 'summary',
      emotion: 'neutral',
    });

    res.json({ success: true, summary });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
