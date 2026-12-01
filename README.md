# Northdesk

Support ticket tracker for Northside Training Centre, built for ICTPRG535 Assessment Task 2.

## Project Overview

Northdesk replaces Northside Training Centre's IT support spreadsheet with a shared web page where staff create, view, edit and delete support tickets. It runs on the centre's local network, so there is no sign-in.

### Key features

- **Create tickets** with a title, description, staff name, category and priority. New tickets start as Open.
- **Ticket list** in a table (cards on phones) showing title, category, priority, status, staff name and created date, newest first. Click a row or card to open the ticket. A three dot menu on each ticket has Edit and Delete.
- **Search and filter** by title text, status, priority and category. The list updates as you change a filter.
- **Ticket detail page** showing every field plus created and last updated date and time, with relative time such as "2 days ago".
- **Edit tickets**, including changing the status (Open, In Progress, Resolved, Closed). Cancel and Save return you to the page you came from.
- **Delete tickets** with a confirmation dialog, from the list menu or the detail page.
- **Form validation** with clear messages under each field (React Hook Form and Zod), backed by database CHECK rules.
- **Toast notifications** for success and error results.
- **Loading skeletons and empty states** so the page never looks broken while data loads.
- **Responsive layout** that works on desktop and mobile (card layout below 768px).

## Tech Stack

- Next.js 16 (App Router) with React 19 and TypeScript
- shadcn/ui (Base UI components) and Tailwind CSS 4
- Supabase (PostgreSQL) with supabase-js
- React Hook Form with Zod for form validation
- Remix Icon for icons and Sonner for toast notifications
- GitHub for source control, Vercel for hosting

## Prerequisites

- Node.js 22 or newer and npm 10 or newer
- A free Supabase account and project
- Git

Versions used in this project (see `package.json`): Next.js 16.4.6, React 19.3.0, Tailwind CSS 4.3.3, TypeScript 5.

## Installation

```bash
git clone https://github.com/lukeo100/northdesk.git
cd northdesk
npm install
```

How the project was set up (only needed if you are recreating it from scratch):

```bash
# shadcn/ui, using the Base UI style (base-maia), stone base colour and Remix Icon
npx shadcn@latest init --preset bJy2uuGY
npx shadcn@latest add button input textarea select label dialog alert-dialog sonner badge table card skeleton
# The three dot menu (src/components/ui/dropdown-menu.tsx) is a small hand-written wrapper around Base UI's Menu and is already in the repo

# Extra libraries
npm install @supabase/supabase-js react-hook-form zod @hookform/resolvers sonner @remixicon/react
```

## Environment Variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env.local
```

| Variable                               | Where to find it                                                 |
| -------------------------------------- | ---------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | Supabase dashboard, Project Settings, API                        |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase dashboard, Project Settings, API keys (publishable key) |

Never commit `.env.local`. Only use the publishable (public) key in the browser, never the secret or service_role key.

## Database Setup

1. Create a Supabase project (or use an existing one).
2. Open the SQL editor and run `supabase/migrations/20261118000000_init_northdesk.sql`.
3. Expose the schema to the API: Project Settings, Data API, Exposed schemas, add `northdesk`, then save.
4. Check that the `categories` and `tickets` tables exist in the `northdesk` schema and that the five categories (Hardware, Software, Network, Account, Other) were added.

The migration creates a `northdesk` schema containing both tables, the CHECK rules for required fields, lengths and allowed status and priority values, an `updated_at` trigger, and the seed categories. Row Level Security is off, as allowed by the brief. See `docs/diagrams/erd.png` for the schema.

## Running Locally

```bash
npm run dev
```

Open http://localhost:3000.

## Building the Application

```bash
npm run build
npm start
```

## Deployment

The app is deployed to Vercel from the GitHub repository.

1. Push the code to GitHub.
2. In Vercel, choose Add New Project and import the `northdesk` repository. The Next.js framework preset is detected automatically.
3. Under Environment Variables, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` with the same values as `.env.local`.
4. Click Deploy. Every push to `main` redeploys automatically.
5. Make sure `northdesk` is listed under Exposed schemas in the Supabase Data API settings, otherwise the live site cannot read tickets.

Live site: https://northdesk-one.vercel.app

## Troubleshooting

These are real problems hit while building the app.

- **"Invalid schema: northdesk"**: the tables live in a custom schema, so it must be added to Exposed schemas in Supabase (Project Settings, Data API). Reload the page after saving.
- **Missing Supabase environment variables error on start**: check `.env.local` exists and restart the dev server after editing it.
- **Empty ticket list or category dropdown**: confirm the migration ran and the seed categories exist. A new database has no tickets until you create one.
- **`tickets.map is not a function`**: a function that talks to Supabase is `async` and returns a Promise. Use the result inside a `useEffect` (or `await` it), not directly.
- **"Next.js encountered uncached data" or "runtime data during prerendering"**: Next.js 16 does not allow data fetching or reading `params` in a page without a boundary. Data is fetched in client components with `useEffect`, and the id is read with `useParams()` inside a `<Suspense>` boundary.
- **`Cannot find module '@/components/ui/toast'`**: shadcn replaced Toast with Sonner. Import `Toaster` from `@/components/ui/sonner` and call `toast` from `sonner`.
- **Insert fails with a constraint error**: the value broke a database rule (length or allowed status or priority value).
- **`npm run build` fails to download fonts**: the app uses Google Fonts through `next/font`, which needs internet access during the build.

## Project Documentation

- `docs/diagrams`: user flows and ERD (Mermaid source and PNG)
- `docs/wireframes`: wireframes (Rev 1 and Rev 2)
- `docs/test-cases.md`: test cases, peer tester results and re-test log
- `docs/BUILD-GUIDE.md`: suggested build order
