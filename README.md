# Unheard Voices – Transforming Gestures into Meaningful Conversations

AI-powered accessibility communication platform for deaf, mute, and hearing individuals.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Framer Motion, React Router, Axios
- **Backend**: Node.js, Express.js, JWT, bcrypt
- **Database**: MongoDB Atlas

## Quick Start

### 1. Configure Environment Variables

**Backend** (`backend/.env`):
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/unheard_voices
JWT_SECRET=your_super_secret_key
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_TRANSLATE_API_KEY=your_google_translate_api_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CLIENT_URL=http://localhost:3000
```

**Frontend** (`frontend/.env`):
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 2. Install Dependencies
```bash
npm run install:all
```

### 3. Run Development Servers

**Terminal 1 – Backend:**
```bash
npm run dev:backend
```

**Terminal 2 – Frontend:**
```bash
npm run dev:frontend
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## API Keys Required

| Service | Purpose | Link |
|---------|---------|------|
| Google Gemini | AI Chatbot responses | https://aistudio.google.com |
| Google Translate | Multilingual translation | https://cloud.google.com/translate |

## Features
- Sign Language → Text (MediaPipe / sign_model.h5 ready)
- Sign Language → Speech
- Speech → Text (Web Speech API)
- Text → Sign Language
- AI Chatbot with persistent conversation memory
- Emergency cards in Tamil, Hindi, English
- Hospital / Banking / Travel modes
- JWT Authentication with forgot password
- Dark/Light mode, multilingual (EN/TA/HI)

## Custom Model Integration

Place your trained models in `backend/services/` and update:
- `backend/controllers/communicationController.js` → `signToText()`
- Connect `sign_model.h5` and `context_model.h5` via Python microservice or TensorFlow.js

## Project Structure
```
unheard-voices/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── chatController.js
│   │   ├── communicationController.js
│   │   └── translationController.js
│   ├── middleware/auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── ChatHistory.js
│   │   └── Session.js
│   ├── routes/
│   ├── services/geminiService.js
│   └── server.js
└── frontend/
    └── src/
        ├── components/
        │   ├── chat/FloatingChatbot.js
        │   ├── layout/Navbar.js
        │   └── ui/ParticleBackground.js
        ├── context/
        ├── pages/
        │   ├── Landing.js, Login.js, Register.js, Dashboard.js, Profile.js
        │   └── modules/
        │       ├── SignToText.js, SignToSpeech.js
        │       ├── SpeechToText.js, TextToSign.js
        │       ├── PublicServiceAssistant.js
        │       ├── Emergency.js
        │       └── AIChatbot.js
        └── services/api.js
```
