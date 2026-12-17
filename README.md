# TaskFlow

A modern, full-stack **Smart Task & Productivity Management Platform** — tasks,
Kanban boards, calendars, analytics and focus tools in one professional SaaS
product.

> **Status:** under active, phased development. See the roadmap below for what
> is already live.

## Tech Stack

| Layer      | Technology                                         |
| ---------- | -------------------------------------------------- |
| Frontend   | Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, Lucide, Recharts |
| Backend    | Next.js Route Handlers, Prisma ORM, PostgreSQL      |
| Auth       | Auth.js                                            |
| Validation | Zod                                                |
| UX         | dnd-kit, date-fns, React Hook Form                 |
| Quality    | ESLint, Prettier, TypeScript strict                |

## Features

- **Design system** — dark & light themes (dark default), primary `#7C5CFC`,
  accessible contrast, rounded cards, skeletons, toasts.
- **Responsive app shell** — fixed sidebar on desktop, slide-in sheet on
  mobile, sticky navbar with theme switcher and account menu.
- **Dashboard** — KPI stat cards, productivity ring, weekly activity chart,
  status donut, priority distribution, upcoming deadlines, activity feed, and
  a working date-range filter (`?range=week|month|all`).

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # eslint
```

## Project Structure

```
src/
├── app/
│   ├── (app)/            # Authenticated shell: sidebar + navbar
│   │   ├── dashboard/    # ✅ Live
│   │   ├── tasks/        # Phase 5
│   │   ├── board/        # Phase 5
│   │   ├── calendar/     # Phase 5
│   │   ├── analytics/    # Phase 6
│   │   ├── notifications/# Phase 6
│   │   ├── notes/        # Phase 6
│   │   ├── profile/      # Phase 4
│   │   └── settings/     # Phase 6
│   ├── (auth)/           # Phase 4 (login, register, forgot-password)
│   ├── api/              # Phase 3 (REST route handlers)
│   └── globals.css       # Design tokens (light + dark)
├── components/
│   ├── ui/               # shadcn/ui primitives
│   ├── layout/           # Sidebar, navbar, theme switcher
│   └── dashboard/        # Dashboard widgets
├── hooks/                # Shared React hooks
├── lib/                  # Utilities (cn, task metadata)
├── services/             # Data access layer (→ Prisma in Phase 3)
├── types/                # Shared domain types
└── utils/                # Date & misc helpers
prisma/                   # Phase 3 — schema & migrations
```

## Roadmap

| Phase | Focus                                        | Status |
| ----- | -------------------------------------------- | ------ |
| 1     | Project setup, design system, app shell, dashboard UI | ✅ Done |
| 2     | All pages, forms, theming, localization (fa/RTL) | ⏳ Next |
| 3     | PostgreSQL + Prisma, migrations, REST API    | ⏳      |
| 4     | Auth.js: register, login, recovery, protected routes | ⏳      |
| 5     | Task CRUD, search/filter, Kanban, calendar   | ⏳      |
| 6     | Notifications, analytics, Pomodoro, notes, exports, settings | ⏳ |
| 7     | Testing, security review, production build, deployment | ⏳ |

## Environment Variables

_No secrets are committed to this repository._ Phase 3 introduces
`.env.example` describing the required variables (`DATABASE_URL`, Auth.js
secrets, etc.).

## License

Private — all rights reserved.
