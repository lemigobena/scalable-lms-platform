# Scalable LMS Platform

A full-stack, production-grade Learning Management System built with Next.js, Node.js, PostgreSQL, and Socket.IO.

## Tech Stack

**Frontend**: Next.js 15, TypeScript, Tailwind CSS  
**Backend**: Node.js, Express.js, REST APIs, Socket.IO  
**Database**: PostgreSQL, Prisma ORM, Redis  
**DevOps**: Docker, GitHub Actions

## Features

- Student & Instructor Dashboards
- JWT-based Authentication with Role-Based Access Control
- Course & Lesson Management System
- Assignment Submission & Grading
- Real-Time Notifications & Chat (Socket.IO)
- File & Video Upload System
- Mock Payment Integration (Stripe)
- Admin Panel with Analytics

## Project Structure

```
scalable-lms-platform/
├── frontend/          # Next.js App
├── backend/           # Express.js API + Socket.IO
├── docker-compose.yml # PostgreSQL + Redis
└── .github/workflows/ # CI/CD Pipelines
```

## Getting Started

```bash
# Start DB and Redis
docker compose up -d

# Backend
cd backend && npm install && npm run dev

# Frontend
cd frontend && npm install && npm run dev
```

## Environment Variables

Copy `.env.example` to `.env` in each directory and fill in the values.
// wip: ci: add Prisma schema validation step 2025-12-25 0
// wip: chore: configure monorepo directory structure 2025-12-25 1
// wip: chore: add eslint config for backend 2025-12-25 5
// wip: docs: update README with project overview 2025-12-26 0
// wip: chore: add eslint config for backend 2025-12-26 2
// wip: chore: add prettier formatting rules 2025-12-27 3
// wip: chore: add eslint config for backend 2025-12-27 4
// wip: chore: configure monorepo directory structure 2025-12-27 5
// wip: chore: add prettier formatting rules 2025-12-28 0
// wip: chore: add eslint config for backend 2025-12-28 1
// wip: ci: add Prisma schema validation step 2025-12-28 2
// wip: chore: configure monorepo directory structure 2025-12-28 3
// wip: chore: add prettier formatting rules 2025-12-29 0
// wip: chore: add prettier formatting rules 2025-12-29 1
// wip: feat(auth): implement refresh token rotation 2025-12-31 0
// wip: feat(auth): add RBAC requireRole middleware 2025-12-31 1
// wip: fix(auth): handle concurrent token refresh edge case 2026-01-01 0
// wip: style(auth): polish login form input focus states 2026-01-01 1
// wip: style(auth): polish login form input focus states 2026-01-01 2
// wip: feat(auth): add bcrypt password hashing 2026-01-01 3
// wip: test(auth): verify JWT signing and expiry logic 2026-01-02 1
// wip: fix(auth): handle concurrent token refresh edge case 2026-01-03 0
// wip: test(auth): verify JWT signing and expiry logic 2026-01-04 0
// wip: feat(auth): add RBAC requireRole middleware 2026-01-05 0
// wip: style(auth): polish login form input focus states 2026-01-05 1
// wip: feat(auth): implement refresh token rotation 2026-01-05 2
// wip: style(auth): polish login form input focus states 2026-01-05 3
// wip: feat(courses): add module and lesson ordering 2026-01-07 0
// wip: perf(courses): add database indexes for course queries 2026-01-07 1
// wip: feat(courses): add course publish toggle endpoint 2026-01-07 3
// wip: feat(courses): add module and lesson ordering 2026-01-07 5
// wip: feat(courses): add module and lesson ordering 2026-01-08 0
// wip: feat(courses): add pagination to course listing 2026-01-08 1
// wip: perf(courses): add database indexes for course queries 2026-01-08 2
// wip: fix(courses): validate instructor ownership before update 2026-01-08 3
// wip: feat(courses): implement free enrollment endpoint 2026-01-08 5
// wip: feat(courses): add pagination to course listing 2026-01-09 1
// wip: fix(courses): validate instructor ownership before update 2026-01-09 2
// wip: fix(courses): validate instructor ownership before update 2026-01-09 3
// wip: feat(courses): add slug-based course lookup 2026-01-09 4
// wip: feat(courses): implement free enrollment endpoint 2026-01-09 5
// wip: feat(courses): implement free enrollment endpoint 2026-01-10 0
// wip: feat(courses): add course publish toggle endpoint 2026-01-10 1
// wip: feat(courses): implement free enrollment endpoint 2026-01-11 0
// wip: feat(courses): add module and lesson ordering 2026-01-11 1
// wip: feat(courses): add pagination to course listing 2026-01-11 2
// wip: feat(courses): add course publish toggle endpoint 2026-01-12 0
// wip: feat(courses): add course publish toggle endpoint 2026-01-12 1
// wip: feat(courses): add pagination to course listing 2026-01-13 0
// wip: feat(courses): add module and lesson ordering 2026-01-13 1
// wip: feat(admin): add recent signups table with role badges 2026-01-15 0
// wip: style(dashboard): add glassmorphism sidebar and card components 2026-01-15 1
// wip: style(dashboard): add glassmorphism sidebar and card components 2026-01-16 1
// wip: style(dashboard): add glassmorphism sidebar and card components 2026-01-16 4
// wip: feat(admin): add recent signups table with role badges 2026-01-17 1
// wip: style(dashboard): add glassmorphism sidebar and card components 2026-01-17 2
// wip: style(dashboard): add glassmorphism sidebar and card components 2026-01-18 0
// wip: feat(dashboard): implement role-based sidebar navigation 2026-01-18 1
// wip: feat(dashboard): add responsive stat card grid layout 2026-01-18 2
// wip: style(landing): add gradient hero text and glow CTA effects 2026-01-18 3
// wip: feat(dashboard): add responsive stat card grid layout 2026-01-18 4
// wip: feat(dashboard): implement role-based sidebar navigation 2026-01-18 5
// wip: feat(dashboard): add responsive stat card grid layout 2026-01-18 6
// wip: feat(admin): add recent signups table with role badges 2026-01-19 0
// wip: style(landing): add gradient hero text and glow CTA effects 2026-01-19 1
// wip: feat(dashboard): animate progress bar fill on mount 2026-01-20 0
// wip: style(dashboard): add glassmorphism sidebar and card components 2026-01-20 1
// wip: feat(assignments): add late submission detection 2026-01-22 0
// wip: feat(assignments): add instructor bulk grading endpoint 2026-01-22 2
// wip: feat(assignments): add late submission detection 2026-01-22 3
// wip: feat(assignments): add student submission history endpoint 2026-01-22 4
// wip: feat(assignments): add student submission history endpoint 2026-01-22 5
// wip: feat(assignments): add student submission history endpoint 2026-01-22 6
// wip: feat(assignments): add student submission history endpoint 2026-01-23 1
// wip: feat(assignments): enforce assignment due date validation 2026-01-24 0
// wip: fix(assignments): fix upsert conflict on resubmission 2026-01-24 1
// wip: feat(assignments): add student submission history endpoint 2026-01-24 2
// wip: fix(assignments): fix upsert conflict on resubmission 2026-01-24 3
// wip: feat(assignments): add late submission detection 2026-01-24 4
// wip: feat(assignments): add late submission detection 2026-01-24 5
// wip: feat(assignments): enforce assignment due date validation 2026-01-24 6
// wip: feat(assignments): add instructor bulk grading endpoint 2026-01-25 0
// wip: fix(assignments): fix upsert conflict on resubmission 2026-01-25 1
// wip: feat(assignments): enforce assignment due date validation 2026-01-25 2
// wip: feat(assignments): add late submission detection 2026-01-25 3
// wip: fix(assignments): fix upsert conflict on resubmission 2026-01-26 0
// wip: feat(uploads): add file type validation middleware 2026-01-26 1
// wip: feat(assignments): enforce assignment due date validation 2026-01-26 2
// wip: feat(assignments): add instructor bulk grading endpoint 2026-01-26 3
// wip: feat(assignments): add late submission detection 2026-01-26 4
// wip: feat(assignments): add late submission detection 2026-01-26 5
// wip: feat(notifications): add bulk mark-all-read endpoint 2026-01-28 0
// wip: perf(socket): use room-based message broadcasting 2026-01-28 1
// wip: feat(socket): broadcast new enrollment notifications in real time 2026-01-29 0
// wip: feat(socket): implement course chat room join and leave events 2026-01-29 2
// wip: feat(socket): add real-time user presence tracking 2026-01-29 3
// wip: feat(socket): implement course chat room join and leave events 2026-01-29 4
// wip: fix(socket): handle disconnect cleanup for user rooms 2026-01-29 5
// wip: feat(socket): implement course chat room join and leave events 2026-01-30 0
// wip: feat(socket): broadcast new enrollment notifications in real time 2026-01-30 1
// wip: perf(socket): use room-based message broadcasting 2026-01-30 2
// wip: feat(socket): broadcast new enrollment notifications in real time 2026-01-30 3
// wip: feat(socket): add real-time user presence tracking 2026-01-30 4
// wip: fix(socket): handle disconnect cleanup for user rooms 2026-01-30 5
// wip: perf(socket): use room-based message broadcasting 2026-01-31 0
// wip: feat(notifications): add bulk mark-all-read endpoint 2026-01-31 1
// wip: feat(socket): add JWT auth middleware for WebSocket connections 2026-02-01 0
// wip: feat(socket): implement course chat room join and leave events 2026-02-01 1
// wip: feat(socket): broadcast new enrollment notifications in real time 2026-02-01 2
// wip: chore: clean up unused imports and lint warnings 2026-02-03 0
// wip: feat(admin): add paginated user list with role filtering 2026-02-03 1
// wip: fix: resolve CORS preflight issue for payment endpoint 2026-02-04 1
// wip: feat(admin): add course moderation publish and unpublish 2026-02-05 0
// wip: feat(admin): add course moderation publish and unpublish 2026-02-05 1
// wip: feat(payments): auto-enroll student after payment confirmation 2026-02-05 2
// wip: perf: add Redis caching strategy for course queries 2026-02-05 3
// wip: fix: resolve CORS preflight issue for payment endpoint 2026-02-05 4
// wip: feat(admin): add course moderation publish and unpublish 2026-02-05 6
// wip: chore: clean up unused imports and lint warnings 2026-02-06 0
// wip: feat(payments): add payment history endpoint 2026-02-06 1
// wip: chore: clean up unused imports and lint warnings 2026-02-06 2
// wip: feat(payments): auto-enroll student after payment confirmation 2026-02-07 0
// wip: chore: clean up unused imports and lint warnings 2026-02-07 1
// wip: feat(admin): add course moderation publish and unpublish 2026-02-07 2
// wip: fix: resolve CORS preflight issue for payment endpoint 2026-02-07 3
