# EngLearn — Engineering Learning Platform

A full-stack engineering education platform built with Next.js, Express, MongoDB, and Claude AI.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 + Tailwind CSS v4 |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| AI | Claude API (Anthropic) |
| Auth | JWT (jsonwebtoken + bcryptjs) |

## Project Structure

```
Engineering-learning-platform/
├── frontend/          # Next.js app
│   └── src/
│       ├── app/       # Pages (homepage, courses, dashboard, roadmap, auth)
│       ├── components/# Navbar, Footer, CourseCard, etc.
│       └── lib/       # API client utility
├── backend/           # Express API
│   ├── models/        # User, Course, Enrollment schemas
│   ├── routes/        # auth, courses, enrollments, roadmap
│   ├── middleware/    # JWT auth
│   ├── config/       # DB connection
│   ├── seed.js       # Database seeder
│   └── server.js     # Entry point
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Set up the Backend

```bash
cd backend
npm install
```

Edit `.env` with your MongoDB URI:
```
MONGO_URI=mongodb://localhost:27017/engineering-platform
JWT_SECRET=eng_platform_jwt_secret_key_2026
ANTHROPIC_API_KEY=your_claude_api_key_here   # optional, fallback works without it
```

Seed the database:
```bash
node seed.js
```

Start the server:
```bash
node server.js
```

Backend runs on `http://localhost:5000`.

### 2. Set up the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`.

### Demo Credentials
- **Email:** student@demo.com
- **Password:** student123

## Features

- **Homepage** — Hero, engineering branches, featured courses, instructor highlights, testimonials
- **Course Listing** — Filter by branch, difficulty, and search
- **Course Detail** — Curriculum modules, instructor profile, reviews, enrollment
- **Student Dashboard** — Enrolled courses, progress tracking, stats
- **AI Roadmap Generator** — Personalized learning path via Claude AI
- **Authentication** — Register, login, JWT-based sessions

## Engineering Branches

1. Computer Science
2. Mechanical Engineering
3. Civil Engineering
4. Chemical Engineering
5. Electrical Engineering
6. Electronics Engineering

## Seed Data

The seeder creates:
- 8 instructors from IITs and NITs
- 24 courses across all 6 branches
- 1 demo student account
