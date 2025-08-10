# 🚀 Feedback Fusion

**AI-Powered Feedback Management System for Teams and Organizations**

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?logo=tailwind-css&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?logo=postgresql&logoColor=white)
![Shadcn UI](https://img.shields.io/badge/Shadcn%20UI-000?style=flat&logo=ui&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Gemini%20AI-4285F4?logo=google&logoColor=white)
![Resend](https://img.shields.io/badge/Resend-7F52FF?logo=mailgun&logoColor=white)
[![Live on Vercel](https://vercelbadge.vercel.app/api/feedback-fusion/vercel)](https://feedback-fusion.vercel.app)

---

## 🌐 Live Demo

🎯 **Check out Feedback Fusion live**: [Coming Soon - Deploy to Vercel]

---

## 📌 Overview

**Feedback Fusion** is a comprehensive feedback management system that helps teams and organizations collect, analyze, and act on feedback effectively. By leveraging AI-powered sentiment analysis, smart categorization, and automated insights, it makes feedback management seamless and actionable.

---

## 🚀 Features

- 📝 **Smart Feedback Collection** – Collect feedback from teams, vendors, and stakeholders.
- 🧠 **AI-Powered Sentiment Analysis** – Automatically analyze feedback sentiment and tone.
- 🏷️ **Intelligent Categorization** – AI-based classification of feedback by type and priority.
- 📊 **Advanced Analytics Dashboard** – Visual insights into feedback trends and patterns.
- 🔒 **Anonymous Feedback Support** – Enable honest feedback with privacy protection.
- 📧 **Automated Reports** – AI-generated insights and recommendations delivered via email.
- 🚀 **Actionable Insights** – Get AI-powered suggestions to improve processes and satisfaction.
- 🔐 **Enterprise Security** – Includes rate limiting, authentication, and secure API endpoints.

---

## 🧱 Tech Stack

| Layer        | Technology                                                                 |
|--------------|-----------------------------------------------------------------------------|
| **Frontend** | [Next.js](https://nextjs.org), [Tailwind CSS](https://tailwindcss.com), [Shadcn UI](https://github.com/shadcn/ui) |
| **Backend**  | Next.js API Routes (Node.js & Express-like structure)                      |
| **Database** | [PostgreSQL](https://www.postgresql.org) with [Prisma ORM](https://www.prisma.io) |
| **AI/Analytics**   | [Gemini AI](https://cloud.google.com/ai/generative)                        |
| **Email**    | [Resend](https://resend.com) for sending alerts & reports                  |
| **Security** | Rate limiting, data encryption, input validation                           |

---

## 📬 Email Notifications

| Trigger            | Description                                     |
|--------------------|-------------------------------------------------|
| 📝 New Feedback     | Notification when new feedback is submitted   |
| 🚨 Critical Feedback | Alert for negative sentiment or urgent issues |
| 📊 Weekly Report     | AI-generated feedback insights and trends     |

---

## 🔑 Environment Variables

Before running the application, you'll need to set up the following services and API keys:

### Required Services:
1. **Clerk** - [Sign up here](https://clerk.com) for authentication
2. **Supabase** - [Sign up here](https://supabase.com) for PostgreSQL database
3. **Arcjet** - [Sign up here](https://arcjet.com) for rate limiting
4. **Resend** - [Sign up here](https://resend.com) for email services
5. **Google AI** - [Get API key here](https://makersuite.google.com/app/apikey) for Gemini AI

### Environment Variables:
```bash
# Database (Supabase/PostgreSQL)
DATABASE_URL="postgresql://username:password@host:port/database"
DIRECT_URL="postgresql://username:password@host:port/database"

# Authentication (Clerk)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."

# Rate Limiting (Arcjet)
ARCJET_KEY="aj_..."

# Email Service (Resend)
RESEND_API_KEY="re_..."

# AI Service (Google Gemini)
GOOGLE_AI_API_KEY="AIza..."

# App Configuration
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 📌 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/feedback-fusion.git
cd feedback-fusion

# Install dependencies
npm install

# Set up environment variables
cp env.example .env
# Edit .env with your actual API keys

# Run the development server
npm run dev
