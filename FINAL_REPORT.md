# SYNAPSE - Final Project Report

## Project Overview
**Synapse** is an emotion-aware AI companion designed to provide 24/7 personalized mental health support. By leveraging real-time emotion recognition combined with empathetic conversational AI and multi-lingual accessibility, Synapse bridges the gap left by traditional wellness applications to offer a stigma-free, always-available support system for students and builders alike.

## NextGenHacks 2026 Submission Summary
Synapse was updated and polished for **NextGenHacks**, focusing on the core tracks of:
- **Social Good:** Addressing UN SDG 3 (Good Health & Well-being) to support student mental wellness.
- **Innovation:** Using advanced AI companion interactions, real-time emotion detection, and instant multi-lingual translation.
- **Beginner Friendliness:** Providing an intuitive, warm, and highly-guided user experience.

---

## Development Timeline & Milestones

### Day 1: Project Setup and Core Architecture
- Established the project foundation with a Vite + React (TypeScript) frontend and Express.js backend.
- Set up MongoDB database connectivity and environment configuration.
- Configured routes for Student and Counselor flows.

### Day 2: Community Feed & Connection features
- Designed and built the safe, anonymous community feed.
- Added peer support connection capabilities allowing direct messaging.
- Implemented real-time translation features supporting 11+ local languages.

### Day 3: Backend API & Model Implementations
- Developed Express.js REST API with Mongoose schemas for users, appointments, and sessions.
- Created robust authentication controls for Student and Counselor sign-ups.

### Day 4: Chatbot Personality & Security Controls
- Configured Gemini LLM integration to deliver comforting, empathetic, and data-backed dialogue.
- Enforced rate limiting, CORS configuration, and password hashing protection.

### Day 5: Rebranding, Polish, and Hackathon Submission Readiness
- Fully rebranded the application to **Synapse**.
- Added a NextGenHacks presentation slide/section to the Landing page showcase.
- Verified compilation and build integrity for judges.

---

## Key Features Implemented

### 1. Emotion-Aware AI Companion
- Natural conversation with Synapse, a wise and comforting AI companion.
- Gemini-powered prompt optimization ensuring safe, empathetic, and data-backed (factual) wellness guidance.
- Adaptive tone matching student mood inputs.

### 2. Multi-Lingual Support (11+ Languages)
- Fully integrated translation widget supporting English, Hindi, Telugu, Tamil, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, and Urdu.
- Enables accessible mental health support regardless of language barriers.

### 3. Safe Peer Forums & Communities
- Real-time post feed with anonymous toggling to protect student privacy.
- Follow suggestions and messages to foster collaborative support.

### 4. Counselor Booking System
- Dynamic portal for scheduling, reviewing, and conducting appointments between students and professional counselors.

---

## Technical Stack & Architecture

- **Frontend:** React 18, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, Vite
- **Backend:** Node.js, Express.js, Gemini API, Translation SDK
- **Database:** MongoDB & Mongoose
- **Security:** Bcrypt (12-round hashing), JWT Auth, Express-rate-limit

---

## Submission Status
✅ **COMPLETED & READY FOR SUBMISSION**
The system builds successfully, references have been clean-compiled, and the user-facing landing page showcases all requirements for NextGenHacks.