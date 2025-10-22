# 🧠 AI-Powered Applications

![Bun](https://img.shields.io/badge/runtime-Bun-blue)
![React](https://img.shields.io/badge/frontend-React-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/language-TypeScript-3178C6?logo=typescript&logoColor=white)
![OpenAI](https://img.shields.io/badge/API-OpenAI-black?logo=openai)


This repository contains the **practice code** for the course [Build AI-Powered Apps](https://codewithmosh.com/p/build-ai-powered-apps) by Mosh Hamedani.  
It demonstrates clean architecture, modular design, and practical AI integrations across frontend and backend.

---

## 🚀 What I Learned

### 🧩 Introduction to AI Models
- Understood **large language models (LLMs)** — tokens, parameters, and context windows.  
- Explored how **temperature** and **top-p** affect creativity and tone.  
- Learned to choose models based on **cost**, **speed**, and **reasoning power**.  

### ✍️ Prompt Engineering
- Crafted effective prompts using **instructions**, **context**, and **output format**.  
- Practiced **zero-shot**, **one-shot**, and **few-shot prompting**.  
- Used **OpenAI Playground** to test and refine structured responses (Markdown, JSON).  

### ⚙️ Setting Up a Full-Stack Project
- Created a **monorepo** with **Bun**, managing client and server packages together.  
- Used **React + Vite** for the frontend and **Express + TypeScript** for the backend.  
- Integrated **Tailwind CSS**, **shadcn/ui**, **Prettier**, **Husky**, and **lint-staged**.  
- Managed environment variables securely using **dotenv**.  

### 💬 Building a Chatbot
- Built an end-to-end **AI chatbot** with the **OpenAI API**.  
- Added conversation context, typing indicators, Markdown rendering, and input validation.  
- Followed clean architecture with separated components (`ChatInput`, `ChatMessages`, etc.). 

### 🧾 Building a Review Summarizer
- Created a Review Summarizer that condenses customer feedback using LLMs.
- Built backend endpoints with Prisma, MySQL, and Zod validation.
- Implemented TanStack Query for data fetching and mutations on the frontend.
- Added loading states, error handling, and regeneration for better UX.

---

## 🏗️ Tech Stack
**Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui  
**Backend:** Express, TypeScript, OpenAI API  
**Tools:** Bun, Prettier, Husky, lint-staged, dotenv  

---

## 💡 Key Takeaways
- Building reliable AI apps requires **model understanding + good software design**.  
- **Prompt clarity** directly affects model performance.  
- Clean structure and automation tools ensure **maintainable, production-ready code**.  

---

## 🧩 Project Structure
```
ai-powered-apps/
├── packages/
│   ├── client/       # React frontend
│   └── server/       # Express backend
├── .prettierrc
├── .husky/
├── .lintstagedrc
└── .env.example
```

---

## 🏃 How to Run

```bash
# Install dependencies
bun install

# Start the full-stack app (frontend + backend)
bun run dev
```

---

## 💻 Original Source Code
You can find the original source code here:  
➡️ [https://github.com/mosh-hamedani/ai-powered-apps-course](https://github.com/mosh-hamedani/ai-powered-apps-course)

---