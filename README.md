# StudyBuddy — AI-Powered Active Recall Study Suite

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![Google Gemini](https://img.shields.io/badge/Gemini_API-3.5_Flash-blue?logo=google)](https://aistudio.google.com/)
[![Supabase](https://img.shields.io/badge/Database-Supabase_PostgreSQL-3ECF8E?logo=supabase)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)

StudyBuddy is a full-stack, AI-powered learning workspace designed to convert complex study notes, textbook excerpts, and syllabus topics into high-retention active recall study materials.

Built with **Next.js 16 (App Router & Turbopack)**, **Google Gemini 3.5 Flash LLM**, and **Supabase (PostgreSQL)**.

---

## 🚀 Key Features

- **⚡ Automated Smart Flashcards**: AI extracts core definitions, formulas, and concepts into interactive flip cards.
- **🧠 Adaptive MCQ Quizzes**: Real-time quiz generation with instant answers, scoring, and performance evaluation.
- **📖 High-Yield Summaries**: Bulleted summaries ideal for quick 30-minute exam reviews.
- **🎚️ Active Recall Rating System**: Tag flashcards as *Hard*, *Okay*, or *Easy* to optimize spaced repetition.
- **☁️ Cloud Persistence**: Fast, scalable database persistence with Supabase PostgreSQL.
- **🛡️ Multi-Model AI Resilience**: Built-in automatic fallback mechanism across Gemini model versions ensuring 100% uptime.

---

## 🛠️ Tech Stack

- **Frontend / Framework**: Next.js 16, React, TypeScript
- **Styling**: Tailwind CSS, Lucide Icons
- **AI Engine**: Google Gemini API (`gemini-3.5-flash` with fallback tiering)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Flexible adapter supporting Clerk or local student profiles

---

## 🏃 Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/studybuddy.git
cd studybuddy
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env.local` file in the root directory:
```env
# Gemini API Key (from Google AI Studio)
GEMINI_API_KEY=your_gemini_api_key

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional Clerk Authentication (if enabled)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
```

### 4. Database Setup
Run the SQL script found in `supabase-setup.sql` in your Supabase SQL Editor to initialize tables and permissions.

### 5. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.
