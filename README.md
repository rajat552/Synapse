# Synapse 🧠

**Synapse** is an emotion-aware, AI-powered mental health companion designed to make emotional support universally accessible, localized, and Blended. Built for the **NextGenHacks** hackathon, Synapse directly tackles **UN Sustainable Development Goal 3: Good Health and Well-being** by dissolving language barriers, bypassing auth friction, and providing lifelike conversational support.

---

## 🏗️ System Architecture & Tech Stack

![Synapse System Architecture](./architecture.png)

### Data Flow Diagram

```mermaid
graph TD
    User([User]) -->|1. Access Page| Client[React Client]
    
    subgraph Client [Client - Port 8081]
        UI[Convo / Videochat UI]
        Profiles[User Profiles]
        Analytics[Session Analytics]
        Avatar[Avatar Engine: Tavus Real-time Render]
    end
    
    subgraph Server [Server - Port 3001]
        Auth[Auth Middleware]
        ConvAI[Conversation AI: Gemini API / axios]
        EmotionAI[Emotion AI: Sentiment Analysis]
    end

    subgraph Microservices [Microservices & Cloud]
        DB[(MongoDB Database)]
        TavAPI[Tavus REST API]
    end

    Client -->|sst / speech| EmotionAI
    EmotionAI --> ConvAI
    ConvAI -->|tts / text| Client
    Client -->|WebSocket / WebRTC| Avatar
    ConvAI <--> DB
    Client <--> TavAPI
```

---

## 🛠️ Technology Ecosystem

### Core Architecture
* **Frontend**: React.js 18, TypeScript, Tailwind CSS, Framer Motion (micro-animations), Lucide React
* **Backend**: Node.js, Express.js, Axios
* **Databases**: MongoDB (Primary Mongoose ODM) with offline self-healing local fallback robustness

### Cloud Services & APIs
* **Avatar & real-time render**: [Tavus Video API](https://tavus.io/) (3D Digital Twin Video Synthesis)
* **Response Generation**: Gemini API (empowered with prompt-grounded empathy training)
* **Language Support**: Local Translation Widget (supports 11+ regional Indian languages)

---

## 🌟 Key Features

* **Empathetic AI Companion**: Dynamic, real-time audio and video sessions with a realistic 3D avatar companion powered by Tavus and Gemini.
* **⚡ Sandbox / Instant Demo Mode**: One-click bypass for students and counselors. No database setup or credential typing required for evaluators.
* **Regional Language Localizer**: Seamless translation widget built directly into student and counselor sidebars.
* **Appointment Booking Engine**: Blended care routing allowing students to schedule calendar meetings with verified counselors.
* **Safe Community Forums**: Secure space for peer support and progress sharing.
* **Personal Wellness Toolkit**: Embedded mood tracker, gratitude logs, habit builders, and breathing exercise timers.

---

## 🚀 Quick Start & Setup

### Prerequisites
* [Node.js](https://nodejs.org/) v18+ 
* [MongoDB](https://www.mongodb.com/) (Optional — server automatically defaults to offline mock mode if no database is connected)
* Tavus API Key & Replica ID

### 1. Repository Setup
```bash
git clone https://github.com/rajat552/Synapse.git
cd Synapse
```

### 2. Configure Environment Variables

Create `.env` files in both directories to link API credentials:

* **Client Configuration** (`client/.env`):
  ```env
  VITE_API_BASE_URL=http://localhost:3001/api
  VITE_TAVUS_API_KEY=your_tavus_key
  VITE_TAVUS_REPLICA_ID=r6ae5b6efc9d
  VITE_ENABLE_TAVUS=true
  VITE_ENABLE_AUTH=false
  ```

* **Server Configuration** (`server/.env`):
  ```env
  PORT=3001
  MONGODB_URI=your_mongodb_connection_string
  TAVUS_API_KEY=your_tavus_key
  TAVUS_API_URL=https://tavusapi.com/v2
  TAVUS_REPLICA_ID=r6ae5b6efc9d
  GEMINI_API_KEY=your_gemini_api_key
  ```

### 3. Install & Start Development Servers
Run the full stack concurrently from the root directory:

```bash
# Install root, client, and server packages
npm install
npm run dev
```

The scripts will spin up three concurrent processes:
1. **Frontend App**: `http://localhost:8081`
2. **API Backend**: `http://localhost:3001`
3. **Chatbot Service**: `http://localhost:5001`

---

## 🆚 Comparison with Alternatives

| Feature | Synapse | General Chatbots (e.g. Character.ai) | Legacy Mental Apps (e.g. Wysa) |
|---|---|---|---|
| **Lifelike Avatar** | ✅ 3D Tavus Avatar | ❌ Text-only | ❌ Text-only |
| **Language Support** | ✅ 11+ Regional Languages | ❌ English-first | ❌ English-first |
| **Ecosystem** | ✅ Blended Care (Counselors + AI) | ❌ General | ⚠️ Closed Loop |
| **Bypass Sandbox** | ✅ 1-Click Sandbox Mode | ❌ Login required | ❌ App download required |

---

## 🤝 License & Acknowledgments
Synapse is licensed under the MIT License. Developed for the **NextGenHacks** Hackathon. Special thanks to Tavus and the Google Gemini teams.
