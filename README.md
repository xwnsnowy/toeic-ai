# TOEIC AI Coach

TOEIC AI Coach is a web app for Vietnamese learners who want to improve TOEIC vocabulary, grammar accuracy, and test-taking confidence through focused practice, mistake review, and AI explanations.

## MVP Goal

Build a reliable learning loop:

1. Study TOEIC vocabulary from existing local seed data.
2. Review words with flashcards.
3. Take vocabulary quizzes.
4. Practice original TOEIC Part 5 questions.
5. Submit answers on the server.
6. See the correct answer and Vietnamese explanation only after submission.
7. Save wrong answers to Mistake Notebook.
8. Track progress on the dashboard.

## Target Users

- Vietnamese TOEIC learners.
- Beginner to intermediate English learners.
- Learners targeting roughly TOEIC 450-750.
- Learners who need business and workplace vocabulary.

## Core MVP Features

- TOEIC vocabulary review from local source data.
- Flashcard mode.
- Vocabulary quiz: meaning, word, fill_blank, collocation.
- User vocabulary progress: new, learning, difficult, mastered.
- Mistake Notebook for vocabulary and TOEIC question mistakes.
- Dashboard with vocabulary and practice stats.
- TOEIC Part 5 practice.
- AI explanations in Vietnamese with Structured Outputs.

## Tech Stack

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

## Important Rules

- Do not use npm or yarn.
- Do not generate the main vocabulary dataset with AI.
- Use local vocabulary seed data as the source of truth.
- Do not copy official TOEIC questions.
- Do not expose correct answers before submission.
- Learner-facing explanations must be in Vietnamese.
- TOEIC questions and English examples must be in English.
- Validate all external input and AI JSON with Zod.
- Use authenticated user ownership checks for progress, answers, mistakes, and recommendations.

## Common Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm prisma migrate dev
pnpm prisma db seed
```

## Documentation Map

- `AGENTS.md`: Durable instructions for Codex and other coding agents.
- `docs/CODEX_AGENT_GUIDE.md`: How this repo organizes guidance, docs, and skills for Codex.
- `docs/CODING_RULES.md`: Engineering rules, security rules, and completion checks.
- `docs/PRODUCT_SPEC.md`: Product vision, MVP scope, and user flows.
- `docs/FEATURES.md`: Feature roadmap by phase.
- `docs/DATABASE_SCHEMA.md`: Data models, ownership, indexes, and schema rules.
- `docs/API_SPEC.md`: API contracts and answer visibility requirements.
- `docs/AI_PROMPTS.md`: Prompt contracts and structured output schemas.
- `docs/SEED_DATA_GUIDE.md`: Local seed data format and import rules.
- `docs/UI_UX_GUIDE.md`: UI structure and learner experience rules.
- `docs/TESTING_CHECKLIST.md`: Manual and automated checks.
- `docs/TASKS.md`: MVP backlog.

## Repo Skills

Repo-specific Codex skills live in `.agents/skills`:

- `toeic-vocabulary-feature`
- `toeic-practice-flow`
- `toeic-ai-explanation`
- `toeic-docs-maintainer`

Use them when working on the matching feature area.

## Completion Checklist

Before finishing a coding task:

1. Confirm answer keys are hidden before submission.
2. Confirm user-owned data is scoped to the authenticated user.
3. Update docs if API, schema, prompt, or workflow behavior changed.
4. Run `pnpm lint`.
5. Run `pnpm typecheck`.
6. Run tests when available or relevant.
