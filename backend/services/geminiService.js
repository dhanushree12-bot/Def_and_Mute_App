const axios = require('axios');

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

const LANGUAGE_NAMES = { en: 'English', ta: 'Tamil', hi: 'Hindi' };

const SYSTEM_CONTEXT = `You are an AI accessibility assistant for "Unheard Voices", a platform helping deaf, mute, and hearing-impaired individuals communicate. 
You provide compassionate, clear, and practical assistance. You understand sign language contexts, communication barriers, and accessibility needs.
Always respond in the user's preferred language. Keep responses concise and helpful.`;

exports.buildGeminiPrompt = async ({ message, history, language, context, emotion }) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return getFallbackResponse(message, language, context, emotion);
  }

  const langName = LANGUAGE_NAMES[language] || 'English';
  const systemMsg = `${SYSTEM_CONTEXT}\nCurrent mode: ${context}. User emotion: ${emotion}. Respond in ${langName}.`;

  const contents = [
    ...history,
    { role: 'user', parts: [{ text: `${systemMsg}\n\nUser: ${message}` }] },
  ];

  try {
    const response = await axios.post(
      `${GEMINI_API_URL}?key=${apiKey}`,
      { contents, generationConfig: { temperature: 0.7, maxOutputTokens: 500 } },
      { timeout: 10000 }
    );
    return response.data?.candidates?.[0]?.content?.parts?.[0]?.text || getFallbackResponse(message, language, context, emotion);
  } catch {
    return getFallbackResponse(message, language, context, emotion);
  }
};

const FALLBACK_RESPONSES = {
  en: {
    emergency: "🚨 EMERGENCY: Please call 112 immediately. Show this message to someone nearby for help.",
    hospital: "I understand you need medical assistance. Common phrases: 'I need a doctor', 'I have pain here', 'I am deaf/mute'.",
    banking: "For banking help, you can use written communication or request assistance at the customer service desk.",
    travel: "Travel assistance: Show your accessibility card to staff. Most airports and stations have assistance services.",
    general: "I'm here to help you communicate. What would you like assistance with today?",
  },
  ta: {
    general: "நான் உங்களுக்கு தொடர்பாடல் உதவ இங்கே இருக்கிறேன். இன்று என்ன உதவி தேவை?",
    emergency: "🚨 அவசரநிலை: உடனடியாக 112 அழைக்கவும். உதவிக்காக அருகிலுள்ளவரிடம் இந்த செய்தியை காட்டுங்கள்.",
  },
  hi: {
    general: "मैं आपकी संचार में मदद करने के लिए यहाँ हूँ। आज आपको किस चीज़ में सहायता चाहिए?",
    emergency: "🚨 आपातकाल: तुरंत 112 पर कॉल करें। मदद के लिए पास के किसी व्यक्ति को यह संदेश दिखाएं।",
  },
};

function getFallbackResponse(message, language, context, emotion) {
  const lowerMsg = message.toLowerCase();
  const isEmergency = lowerMsg.includes('help') || lowerMsg.includes('emergency') || emotion === 'fear' || emotion === 'distress';
  const lang = FALLBACK_RESPONSES[language] || FALLBACK_RESPONSES.en;
  
  if (isEmergency || context === 'emergency') return lang.emergency || FALLBACK_RESPONSES.en.emergency;
  return lang[context] || lang.general || FALLBACK_RESPONSES.en.general;
}
