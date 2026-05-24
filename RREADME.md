# Author 

Coolieo Bowley

# Github HTTPS:

https://github.com/coolieobowley95/notiq.git

# Description

Notiq is a modern AI-powered note-taking web application built with React, Vite, Tailwind CSS, Node.js, Express, Prisma, and Cohere AI. The platform allows users to create, organize, and manage notes while using AI features such as intelligent summarization and automatic flashcard generation to improve studying and productivity.

The application includes secure JWT authentication, responsive SaaS-inspired UI design, AI-assisted learning tools, and a full-stack architecture with a separate frontend and backend deployment workflow. Notiq was designed as a portfolio-quality project focused on combining modern UI/UX principles with practical AI integration.

Features:

* Secure user authentication (JWT)
* Create, edit, and manage notes
* AI-powered note summarization
* AI-generated flashcards for studying
* Modern responsive UI with Tailwind CSS
* Full-stack React + Express architecture
* Cohere AI API integration
* Deployment-ready using Railway and Vercel

Tech Stack:

* Frontend: React, Vite, Tailwind CSS
* Backend: Node.js, Express.js
* Database: Prisma ORM
* Authentication: JWT
* AI Integration: Cohere API
* Deployment: Railway + Vercel

# Notiq

Notiq is a modern AI-powered note-taking web application built with React, Vite, Tailwind CSS, Node.js, Express, Prisma, and Cohere AI.

The application allows users to:

* Create and manage notes
* Generate AI summaries
* Generate AI flashcards
* Securely authenticate users
* Use a responsive SaaS-inspired interface

## Features

* JWT Authentication
* AI-powered summarization
* AI-generated flashcards
* Modern responsive UI
* Full-stack architecture
* Cohere AI integration

## Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS

### Backend

* Node.js
* Express.js
* Prisma ORM

### AI

* Cohere API

### Deployment

* Railway (Backend)
* Vercel (Frontend)

## Installation

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run dev
```

## Environment Variables

Create `.env` files for frontend and backend.

Backend example:

```env
DATABASE_URL=
JWT_SECRET=
COHERE_API_KEY=
PORT=5000
```

Frontend example:

```env
VITE_API_URL=
```
# Structure

notiq/
│
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env
│   ├── package.json
│   └── tailwind.config.js
│
├── .gitignore
└── README.md