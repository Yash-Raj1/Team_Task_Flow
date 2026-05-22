TEAM TASK MANAGER

Overview
Team Task Manager is a production-ready project collaboration app with task tracking, role-based membership, dashboard insights, and AI-powered productivity features.

Tech Stack
- Backend: Node.js, Express.js
- Database: Supabase (PostgreSQL) via @supabase/supabase-js
- Authentication: JWT + bcryptjs
- Frontend: React (Vite) + Tailwind CSS + Radix UI components
- Deployment: Railway-ready (frontend and backend split)

Project Structure
- backend/
  - src/config/supabase.js
  - src/controllers/
  - src/middlewares/
  - src/routes/
  - src/utils/
  - scripts/seedDemo.js
  - server.js
  - Procfile
  - .env.example
- frontend/
  - src/api/
  - src/components/
  - src/context/
  - src/hooks/
  - src/pages/
  - src/index.css
  - src/main.jsx
  - .env.example
- README.md
- README.txt

Database Tables (backend/supabase/schema.sql)
- users
- projects
- project_members
- tasks

Environment Setup
1) Backend .env (backend/.env)
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
JWT_SECRET=your_jwt_secret_here
PORT=5000
FRONTEND_URL=http://localhost:5173

2) Frontend .env (frontend/.env)
VITE_API_URL=http://localhost:5000/api
VITE_GEMINI_KEY=your_gemini_api_key_here

Important
- Keep SUPABASE_SERVICE_ROLE_KEY private.
- Keep JWT_SECRET private.

Run Locally
1) Backend
- cd backend
- npm install
- npm run dev

2) Frontend
- cd frontend
- npm install
- npm run dev

App URLs
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

Build
- cd frontend
- npm run build

AI Features (Frontend Direct Gemini Calls)
1) Task Description Writer
- In Project Detail task form, generates description from title.

2) Daily Briefing
- In Dashboard, generates personalized daily summary.

3) Project Health Report
- In Project Detail AI Assist panel:
  - Progress Summary
  - Blockers & Risks
  - Suggested Next Steps

4) Smart Task Splitter
- In task creation flow, splits a large task into actionable subtasks.

5) Member Performance Summary (Admin view)
- In Project Settings, AI summary cards for each member based on assigned tasks.

Demo Mode (Video Recording)
Seed demo data:
- cd backend
- npm run seed:demo

Creates:
- 3 demo users
- 2 demo projects
- 7 pre-populated tasks across statuses and priorities

Demo Credentials
- Admin: demo.admin@taskflow.local / Demo@123456
- Member: demo.member@taskflow.local / Demo@123456

Quick Recording Flow
1) Login as demo admin (or use Demo Quick Login button).
2) Open "DEMO - AI Launch Sprint".
3) Show Write with AI in task creation.
4) Show Smart Task Splitter and add subtasks.
5) Open AI Assist panel and generate all 3 reports.
6) Open Dashboard and generate Daily Briefing.
7) Open Project Settings and show Member AI summaries.

Troubleshooting
- EADDRINUSE on port 5000: stop existing process on that port or change PORT.
- Node 20 websocket issue: this project already configures ws transport where needed.

