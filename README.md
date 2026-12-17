# TaskFlow — Premium Glassmorphism SaaS Dashboard

A premium, modern productivity & task management platform UI built with a **glassmorphism design system** — translucent frosted surfaces, layered floating panels, ambient gradient canvases, and refined micro-interactions.

## ✨ Features

- **Glassmorphism design system** — frosted glass cards, subtle transparent borders, soft ambient shadows, backdrop blur, layered floating panels, and gradient backgrounds (light & dark).
- **Complete app pages** — Dashboard, My Tasks, Calendar, Kanban Board (drag & drop), Analytics, Reports, Notifications, Notes, Profile, Settings, plus Login / Register / Forgot Password.
- **Dark & light mode** — smooth theme transitions with tuned glass transparency, borders, and ambient gradients per theme; persisted to localStorage with zero-flash boot script.
- **Internationalization** — English (LTR) and Persian/Farsi (RTL) with complete translations, RTL layout mirroring, localized dates & numbers via `Intl`, Inter for English and Vazirmatn for Persian typography.
- **Responsive** — desktop (1440px), laptop (1280px), tablet (768px), mobile (375px) with a compact navigation drawer, stacked cards, and adaptive charts.
- **Micro-interactions** — animated stat counters, chart entrance animations, hover elevation, glass buttons, modal/dropdown transitions, loading skeletons, and toast notifications.
- **Collapsible sidebar** with workspace switcher, sectioned navigation, and user menu.

## 🛠 Tech Stack

- [Next.js 14](https://nextjs.org/) App Router + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) with a custom design-token system
- shadcn/ui-style components (Radix UI primitives: Dialog, Dropdown, Switch, Tabs)
- [Lucide Icons](https://lucide.dev/)
- [Recharts](https://recharts.org/) for area/donut/bar visualizations
- [Inter](https://rsms.me/inter/) & [Vazirmatn](https://github.com/rastikerdar/vazirmatn) (self-hosted via Fontsource)

## 🚀 Getting Started

```bash
npm install
npm run dev      # development on http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## 🎨 Design Tokens

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#F3F4FA` | `#11121F` |
| Glass surface | `rgba(255,255,255,0.65)` | `rgba(35,37,62,0.62)` |
| Primary text | `#17182B` | `#FFFFFF` |
| Secondary text | `#777B91` | `#A4A7BD` |
| Border | `rgba(255,255,255,0.75)` | `rgba(255,255,255,0.10)` |

Primary palette: Electric Purple `#7866FF` · Soft Violet `#A99AFF` · Blue `#5B9CFF` · Cyan `#54D6E8`.

## 📁 Structure

```
app/                  # App Router pages (auth + app route groups)
components/
  layout/             # Sidebar, Topbar, AppShell
  dashboard/          # Stat cards, charts, task table, activity feed
  shared/             # Page header, badges, new-task dialog
  ui/                 # Glass button, card, dialog, dropdown, toast…
lib/                  # Design utilities, i18n + preferences, mock data
```
