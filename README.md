# Crystal People Lite

A lightweight employee performance management and monthly review application built with **Next.js 16 (App Router)**, **Supabase**, **shadcn/ui**, and **Groq AI**.

## Features

- **Role-Based Authentication**: Signed HTTP-only JWT cookie sessions (`jose`) with `manager` and `employee` roles.
- **Manager Dashboard (`/manager`)**: Browse employees, inspect individual performance records, and submit monthly performance reviews.
- **Monthly Performance Reviews**: Rate employees on a 1–5 scale across **Output Quality**, **Attendance**, and **Teamwork** with written feedback (one review per employee per month).
- **Employee Performance View (`/employee/[id]`)**: View profile details and historical monthly review breakdowns.
- **AI Review Suggestions**: Managers can generate structured feedback drafts (Summary, Strengths, Improvements, Next month goals) from current scores and notes via Groq.
- **AI Performance Summary**: Synthesizes an employee's monthly review history into an overall summary, performance trends, strengths, areas for improvement, and recommendations.
- **Dark / Light Mode**: Theme switching powered by `next-themes`.

## Tech Stack

- **Framework**: Next.js 16 (`16.5.1`), React 19, TypeScript
- **Styling & UI**: Tailwind CSS v4, shadcn/ui, Radix UI, Lucide React
- **Forms & Validation**: React Hook Form, Zod v4
- **Database**: Supabase (PostgreSQL) via `@supabase/supabase-js` and `@supabase/ssr`
- **Auth**: `jose` (HS256 JWT cookies) & `bcrypt`
- **AI**: `openai` SDK configured with Groq (`https://api.groq.com/openai/v1`, model `openai/gpt-oss-20b`), rendered with `react-markdown`

## Project Structure

```text
├── app/
│   ├── (dashboard)/
│   │   ├── employee/[id]/     # Employee profile & performance view
│   │   └── manager/           # Manager dashboard
│   ├── api/
│   │   ├── (auth)/login/      # POST login & session creation
│   │   ├── (auth)/logout/     # POST session deletion
│   │   ├── ai/
│   │   │   ├── preformance-summary/  # POST AI summary from review history
│   │   │   └── review-suggestions/   # POST AI draft suggestions for managers
│   │   └── employee/          # Employee list, details, and review submission
│   ├── layout.tsx
│   └── page.tsx               # Login page & role-based redirect
├── components/
│   ├── employee/              # EmployeeDetails, ProfileCard, PreformanceDetails, PreformanceSummary
│   ├── manager/               # ManagerPage, EmployeeTable, ReviewForm
│   ├── providers/             # ThemeProvider, UserProvider
│   └── ui/                    # shadcn/ui components
├── lib/                       # Supabase clients, auth, session, and AI client
├── schema/                    # Zod schemas (auth.schema.ts, review.schema.ts)
├── supabase/
│   ├── migrations/            # PostgreSQL schema migrations
│   └── seed.sql               # Sample manager and employee seed data
└── types/                     # Shared TypeScript types
```

## Getting Started

### Prerequisites

- Node.js 20+
- [pnpm](https://pnpm.io/)
- A [Supabase](https://supabase.com/) project (or local Supabase CLI)
- A [Groq](https://console.groq.com/) API key

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the project root with the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_or_anon_key
SUPABASE_SECRET_KEY=your_supabase_service_role_or_secret_key
SESSION_SECRET=your_random_secret_for_jwt_signing
GROQ_API_KEY=your_groq_api_key
```

### 3. Set Up the Database

Apply the migration in `supabase/migrations/20261217070252_remote_schema.sql` and optionally load the sample data from `supabase/seed.sql` into your Supabase PostgreSQL database.

The schema defines two tables:

- `public.employees` (`id`, `name`, `email`, `department`, `role`, `created_at`)
- `public.reviews` (`id`, `employee_id`, `manager_id`, `review_month`, `output_quality`, `attendance`, `teamwork`, `comment`, `created_at`)

### 4. Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Accounts

If you loaded `supabase/seed.sql`, you can sign in with:

| Role | Email | Password |
| --- | --- | --- |
| Manager | `manager@crystal.test` | `Manager@123` |
| Employee | `rahul@crystal.test` (or any seeded employee email) | `Employee@123` |

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Next.js development server |
| `pnpm build` | Build the application for production |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint |
| `pnpm format` | Format TypeScript files with Prettier |
| `pnpm typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
