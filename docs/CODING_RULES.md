# Coding Rules

These rules apply when creating, editing, reviewing, or refactoring TOEIC AI Coach.

## Package Manager

Use `pnpm` only.

Allowed:

```bash
pnpm install
pnpm dev
pnpm build
pnpm lint
pnpm typecheck
pnpm test
pnpm prisma migrate dev
pnpm prisma db seed
pnpm add <package>
pnpm add -D <package>
```

Not allowed:

```bash
npm install
npm run dev
npm run build
yarn
yarn dev
```

The repo should use `pnpm-lock.yaml`. Do not introduce `package-lock.json` or `yarn.lock`.

## Approved Stack

- Next.js App Router with TypeScript.
- Tailwind CSS and shadcn/ui.
- Next.js Route Handlers and Server Actions.
- Supabase Postgres.
- Prisma.
- Supabase Auth.
- Supabase Storage.
- OpenAI API with Structured Outputs.
- Zod.
- Recharts.
- Vercel.

Do not replace these choices without explicit user approval.

## Architecture

- Prefer Server Components for data fetching and static rendering.
- Use Client Components only for interactive UI such as flashcards, quiz choices, filters, timers, and charts.
- Keep server-only logic in server files, route handlers, server actions, or services.
- Keep Prisma access server-side.
- Keep OpenAI access server-side.
- Keep components small and named by product role, for example `VocabularyCard`, `VocabularyFlashcard`, `QuestionCard`, `ExplanationCard`, `MistakeList`, and `DashboardCard`.
- Do not rewrite unrelated files.
- Prefer simple, readable code over clever abstractions.

## Product Invariants

- Local vocabulary data is the source of truth.
- AI must not generate or overwrite the main vocabulary dataset.
- Public question and quiz APIs must not expose correct answers before submission.
- Correct answers and explanations can be returned only after a server-side submission.
- TOEIC questions and English examples are in English.
- Learner-facing explanations are in Vietnamese.
- Practice questions must be original and must not copy official TOEIC materials.

## API Rules

Prefer this response shape:

```json
{
  "success": true,
  "data": {},
  "error": null
}
```

For errors:

```json
{
  "success": false,
  "data": null,
  "error": {
    "message": "Something went wrong",
    "code": "ERROR_CODE"
  }
}
```

Validate with Zod:

- Request body.
- Query params.
- Form input.
- Enum values.
- AI structured output.
- Authenticated user session.
- Ownership of user-specific records.

## Security Rules

- Never trust client-submitted `userId`.
- Resolve the user from Supabase Auth on the server.
- Always scope user data by authenticated user.
- Do not expose another user's progress, answers, mistakes, or recommendations.
- Keep `SUPABASE_SERVICE_ROLE_KEY`, `OPENAI_API_KEY`, `DATABASE_URL`, and `DIRECT_URL` server-only.
- Only expose environment variables prefixed with `NEXT_PUBLIC_`.
- Do not commit real `.env` values.

## Database Rules

- Use Prisma models and migrations for schema changes.
- Do not manually edit generated migration files unless required to fix a migration issue.
- Use stable enums for app states.
- Add useful indexes for user-owned lookup paths.
- Use upsert logic for seed data to avoid duplicates.
- For user-specific tables, always include `userId` ownership filters.

User-specific tables:

- `UserVocabularyProgress`
- `VocabularyQuizAttempt`
- `UserAnswer`
- `Mistake`
- `StudyRecommendation`

## Vocabulary Rules

Vocabulary status values:

```txt
new
learning
difficult
mastered
```

Quiz types:

```txt
meaning
word
fill_blank
collocation
```

When a user reviews a word:

- Increment review count.
- Update `lastReviewedAt`.
- Update status from the user action or quiz result.
- Optionally update `nextReviewAt`.

When a user answers a vocabulary quiz:

- Grade on the server from database data.
- Save `VocabularyQuizAttempt`.
- Update vocabulary progress.
- Save a `Mistake` if wrong.
- Return answer and explanation only after submission.

## TOEIC Practice Rules

MVP supports Part 5: Incomplete Sentences.

When a user submits an answer:

1. Load the question from the database on the server.
2. Compare the selected answer with `correctAnswer`.
3. Save `UserAnswer`.
4. Save `Mistake` if wrong.
5. Return result and Vietnamese explanation.

Do not expose `correctAnswer` through public read APIs.

## AI Rules

AI may be used for:

- Explaining wrong TOEIC answers.
- Explaining vocabulary mistakes.
- Creating extra example sentences.
- Explaining collocations.
- Recommending review topics.
- Summarizing user weaknesses.

AI must not be used for:

- Main vocabulary dataset generation.
- Final grading without database verification.
- Returning unvalidated JSON directly to the client.

Use Structured Outputs where possible and validate the parsed result with Zod. Provide a fallback explanation if the AI call fails.

## UI Rules

- Use shadcn/ui primitives and Tailwind.
- Keep pages mobile-friendly.
- Use loading, empty, and error states.
- Keep answer feedback hidden before submit.
- Use clear visual states after submit.
- Keep learner-facing text concise and supportive.
- Use Recharts for dashboard charts.

## Testing Rules

Before finishing code changes:

```bash
pnpm lint
pnpm typecheck
```

Run tests when they exist or when behavior is non-trivial:

```bash
pnpm test
```

For database or seed work, also run the relevant Prisma command:

```bash
pnpm prisma migrate dev
pnpm prisma db seed
```

If a command fails, report:

- Command.
- Error summary.
- Likely cause.
- Suggested fix.
