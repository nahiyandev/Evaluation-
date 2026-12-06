# Task & Issue Workspace

A single-page web app for managing software-team tasks and issues. Built as a frontend evaluation for Overwork AI.

Live demo: https://evaluation-one-plum.vercel.app/

## Features

- 40 realistic seed tasks on first load (bugs, features, design, docs, refactor, testing)
- Sortable data table (Title, Status, Priority, Tag, Updated) with a sticky header
- Debounced search across task titles, combined with status and priority filters
- Inline title editing (Enter saves, Esc cancels) and inline status/priority dropdowns
- Bulk actions: select rows and update status, update priority, or delete from a floating action bar
- Command palette (Ctrl+K / Cmd+K) with Recent, Tasks, Filters, and Actions sections
- Light / dark mode, persisted across reloads
- All data persisted in localStorage, with a "Reset demo data" action
- Responsive down to 375px width

## Tech stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- No backend, no database - everything runs locally in the browser

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 to see the app.

## AI assistance

This app was built with the help of Antigravity (Google's AI-powered IDE). The code was generated and refined with AI assistance, then tested and verified by hand against the full feature checklist.
