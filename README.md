# Finexis 💰

### AI-Powered Personal Finance Platform

Finexis is a full-stack personal finance platform that helps users track income and expenses, analyze financial activity, scan receipts using AI, and get automated budgeting insights.

## ✨ Features

* 💰 Income and expense tracking
* 📊 Financial analytics dashboard
* 🧾 AI-powered receipt scanning
* 🤖 Automated transaction categorization
* 💡 AI-powered budgeting insights
* 🔐 User authentication with Clerk
* 🗄️ PostgreSQL database with Supabase
* ⚡ Fast AI processing with Groq

## 🛠️ Tech Stack

* **Frontend:** Next.js, React, Tailwind CSS, Shadcn UI
* **Backend:** Next.js
* **Database:** Supabase PostgreSQL
* **ORM:** Prisma
* **Authentication:** Clerk
* **AI:** Groq, Gemini
* **Deployment:** Vercel

## 🤖 AI Workflow

Finexis uses AI to reduce manual financial management.

```text
Receipt
   ↓
AI Processing
   ↓
Extract Financial Information
   ↓
Transaction Categorization
   ↓
Financial Dashboard
   ↓
Budgeting Insights
```

The transaction categorization pipeline was migrated from **Gemini to Groq** for faster inference.

## 🏗️ Architecture

```text
User
 │
 ▼
Next.js Application
 │
 ├── Clerk
 │    └── Authentication
 │
 ├── Prisma
 │    └── Supabase PostgreSQL
 │
 └── Groq
      └── AI Processing
```

## 📸 Screenshots

### Dashboard

Add your dashboard screenshot here.

### AI Receipt Scanner

Add your receipt scanner screenshot here.

### Analytics

Add your analytics screenshot here.

### AI Budgeting Insights

Add your AI insights screenshot here.

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/princerajcoder/finexis.git
cd finexis
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root and add the required credentials for:

* Clerk
* Supabase
* Prisma
* Groq

### 4. Run the development server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

## 📁 Project Structure

```text
finexis/
├── app/
├── components/
├── lib/
├── prisma/
├── public/
├── .env.local
├── package.json
└── README.md
```

## 🔑 Key Engineering Highlights

* Built an end-to-end personal finance platform using **Next.js**
* Designed the database layer using **Prisma and Supabase PostgreSQL**
* Implemented authentication using **Clerk**
* Built a financial analytics dashboard
* Integrated AI-powered receipt scanning
* Implemented automated transaction categorization
* Migrated categorization from **Gemini to Groq**
* Added automated budgeting insights

## 👨‍💻 Author

**Prince Raj**

Full Stack Developer | Next.js | React | Node.js | AI | DSA

* GitHub: https://github.com/princerajcoder
* LinkedIn: https://linkedin.com/in/prince-raj-dev

---

⭐ If you find Finexis useful, consider starring the repository.
