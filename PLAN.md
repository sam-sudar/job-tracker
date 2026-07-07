# AI Job Application Tracker — Project Plan

Read this once now. Don't re-plan daily — just come back here if you forget where you are.

## What it does
Track job applications. Paste a job description, get it matched against your resume,
see a match score and gaps to address. A kanban-style pipeline shows where each
application stands.

## Tech decisions (locked in — don't revisit)
- Backend: FastAPI + SQLAlchemy + SQLite (upgrade to Postgres only if you ever need to)
- Frontend: React + Vite (not Next.js — no need for SSR here)
- Styling: Tailwind (fast, no separate CSS files to manage)
- AI: Anthropic or OpenAI API, called from the backend (never from the frontend)
- Auth: deferred to Phase 4 (JWT via FastAPI)
- Deploy: Vercel (frontend) + Railway or Render (backend)

## Data model (Application)
- id
- company (str)
- role (str)
- job_description (text)
- status (enum: applied / screening / interview / offer / rejected)
- date_applied (date)
- link (str, optional)
- match_score (float, optional — filled in by Phase 3)
- match_notes (text, optional — filled in by Phase 3)

## Phases
1. **Core CRUD** — backend model + endpoints, frontend list + add form. (You are here.)
2. **Status pipeline** — kanban board, drag or dropdown to change status.
3. **AI matching** — paste JD → LLM extracts skills/seniority → compare to resume → score + gaps.
4. **Polish** — auth, deployment, README with screenshots.

## Daily session rule
Open the repo. Check the last commit message. Do the next smallest task. Commit.
Note the next task in a comment or todo before closing. Don't re-read this file every day.

## Phase 1 task list (first sessions)
1. [ ] Backend: SQLAlchemy model + SQLite setup
2. [ ] Backend: POST /applications (create) + GET /applications (list)
3. [ ] Backend: run it, confirm /docs works in browser
4. [ ] Frontend: Vite app scaffolded, fetch and display the list
5. [ ] Frontend: add form that POSTs a new application
6. [ ] GET /applications/{id}, PATCH /applications/{id}, DELETE /applications/{id}
