const axios = require('axios');

exports.translateText = async (req, res) => {
  try {
    const { text, targetLang, sourceLang = 'auto' } = req.body;
    const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;

    if (!apiKey || apiKey === 'your_google_translate_api_key_here') {
      return res.json({ success: true, translatedText: text, note: 'Translation API not configured' });
    }

    const response = await axios.post(
      `https://translation.googleapis.com/language/translate/v2?key=${apiKey}`,
      { q: text, target: targetLang, source: sourceLang === 'auto' ? undefined : sourceLang, format: 'text' }
    );

    res.json({ success: true, translatedText: response.data.data.translations[0].translatedText });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
