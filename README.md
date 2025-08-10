# 💰 IntelliTrack

**Intelligent Finance Tracker with AI-Driven Automation and Personalized Insights**

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?logo=tailwind-css&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?logo=postgresql&logoColor=white)
![Shadcn UI](https://img.shields.io/badge/Shadcn%20UI-000?style=flat&logo=ui&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Gemini%20AI-4285F4?logo=google&logoColor=white)
![Resend](https://img.shields.io/badge/Resend-7F52FF?logo=mailgun&logoColor=white)
[![Live on Vercel](https://vercelbadge.vercel.app/api/intelli-track/vercel)](https://intelli-track.vercel.app)

---

## 🌐 Live Demo

🎯 **Check out IntelliTrack live**: [https://intelli-track.vercel.app](https://intelli-track.vercel.app)

---

## 📌 Overview

**IntelliTrack** is a smart, AI-enhanced expense tracking system that automates your financial management. By leveraging OCR-powered receipt scanning, smart categorization, and predictive budgeting with real-time alerts, it makes expense management seamless and insightful.

---

## 🚀 Features

- 📤 **Receipt Scanning with Gemini AI** – Extracts vendor, amount, and date from uploaded images.
- 🧠 **Smart Categorization** – AI-based classification of transactions.
- 🔄 **Recurring Transactions** – Schedule daily, weekly, monthly, or yearly expenses.
- 💸 **Budget Management** – Set limits with real-time tracking and alerts via email.
- 📊 **Visual Analytics** – Intuitive pie charts and graphs for trends and category-wise insights.
- 📧 **AI-Generated Monthly Reports** – Delivered directly to your email with personalized insights.
- 🏦 **Multi-Bank Account Support** – Add and manage multiple accounts with a default option.
- 🔐 **Security** – Includes rate limiting and secure API endpoints.

---

## 🧱 Tech Stack

| Layer        | Technology                                                                 |
|--------------|-----------------------------------------------------------------------------|
| **Frontend** | [Next.js](https://nextjs.org), [Tailwind CSS](https://tailwindcss.com), [Shadcn UI](https://github.com/shadcn/ui) |
| **Backend**  | Next.js API Routes (Node.js & Express-like structure)                      |
| **Database** | [PostgreSQL](https://www.postgresql.org) with [Prisma ORM](https://www.prisma.io) |
| **AI/OCR**   | [Gemini AI](https://cloud.google.com/ai/generative)                        |
| **Email**    | [Resend](https://resend.com) for sending alerts & reports                  |
| **Security** | Rate limiting, data encryption, input validation                           |

---

## 📬 Email Alerts

| Trigger            | Description                                     |
|--------------------|-------------------------------------------------|
| ⚠️ Budget Approaching | Email alert when spending nears limit         |
| ❌ Budget Exceeded    | Immediate notification with recommendations   |
| 🧾 Monthly Report     | Personalized insight report from AI engine    |

---

## 📌 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/intelli-track.git
cd intelli-track

# Install dependencies
npm install

# Run the development server
npm run dev
