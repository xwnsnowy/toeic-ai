# TOEIC AI Coach Agent Guide

## Project

TOEIC AI Coach is a Next.js web app for Vietnamese learners studying TOEIC vocabulary and TOEIC practice questions.

The MVP focuses on local TOEIC vocabulary data, flashcards, vocabulary quizzes, progress tracking, Mistake Notebook, dashboard, TOEIC Part 5 practice, and AI explanations.

## Read First

Before implementing any task, read the smallest relevant set from this list:

- `README.md` for product overview, commands, and docs map.
- `docs/CODING_RULES.md` for engineering, security, and validation rules.
- `docs/PRODUCT_SPEC.md` for scope and user flows.
- `docs/DATABASE_SCHEMA.md` for models and ownership rules.
- `docs/API_SPEC.md` for API contracts and answer-hiding rules.
- `docs/AI_PROMPTS.md` for AI output shapes and prompt rules.
- `docs/SEED_DATA_GUIDE.md` for seed data rules.
- `docs/TASKS.md` for MVP backlog and sequencing.

Also read these when relevant:

- `docs/UI_UX_GUIDE.md` for learner-facing UI.
- `docs/TESTING_CHECKLIST.md` before completing feature work.
- `.agents/skills/*/SKILL.md` when the task matches a repo skill.

## Tech Stack

Use only:

- pnpm
- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase Postgres
- Prisma
- Supabase Auth
- Supabase Storage
- OpenAI API with Structured Outputs
- Zod
- Recharts
- Vercel

Do not use npm or yarn. Do not add a replacement framework, auth provider, ORM, database, UI kit, or charting library without explicit user approval.

## Product Rules

- Use existing local vocabulary data as the source of truth.
- Do not generate or overwrite the main vocabulary dataset with AI.
- Do not copy official TOEIC questions or copyrighted prep content.
- TOEIC practice questions in seed data must be original.
- Learner-facing explanations must be in Vietnamese.
- TOEIC questions, answer options, vocabulary words, and English examples must be in English.
- Do not expose correct answers, explanations, hidden grading data, or answer keys before submission.
- Make grading decisions on the server from database data, not client-submitted answers.

## Security Rules

- Never trust client-submitted `userId`.
- Resolve the authenticated user through Supabase Auth on the server.
- Always filter user-owned records by authenticated user.
- Keep service-role keys and OpenAI keys server-only.
- Validate request bodies, query params, form inputs, and AI JSON with Zod.
- Return consistent API responses and safe error messages.

## Development Rules

- Keep changes scoped to the requested feature.
- Prefer existing local patterns over new abstractions.
- Use Server Components by default; use Client Components only for interactivity.
- Use Route Handlers for API endpoints and Server Actions only when they simplify secure flows.
- Use Prisma for database reads/writes and migrations.
- Use shadcn/ui primitives before adding custom controls.
- Keep mobile layouts usable and accessible.
- Add or update tests/checklists when behavior changes.

## Commands

Use these commands when available:

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm prisma migrate dev
pnpm prisma db seed
```

Before finishing code changes, run:

```bash
pnpm lint
pnpm typecheck
```

Run `pnpm test` when tests exist or behavior is non-trivial. For database or seed work, also run the relevant Prisma command.

If a command fails, report the command, short error summary, likely cause, and suggested fix. Do not claim success if checks failed or could not run.

## Repo Skills

Use repo-local skills from `.agents/skills` for repeatable workflows:

- `toeic-vocabulary-feature`: vocabulary list, flashcards, quiz, progress, and vocabulary mistakes.
- `toeic-practice-flow`: TOEIC Part 5 practice, answer submission, grading, and mistakes.
- `toeic-ai-explanation`: OpenAI Structured Outputs, Vietnamese explanations, and Zod validation.
- `toeic-docs-maintainer`: keeping `AGENTS.md`, `README.md`, and `docs/*.md` aligned.

## Done Means

- The implemented behavior matches the requested scope.
- Public APIs do not leak correct answers before submission.
- User-specific data is protected by authenticated ownership checks.
- Relevant docs are updated when contracts, schema, prompts, or workflows change.
- `pnpm lint` and `pnpm typecheck` have passed, or failures are clearly reported.
