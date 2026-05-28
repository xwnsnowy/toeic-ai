---
name: toeic-vocabulary-feature
description: Build or modify TOEIC vocabulary features in this repo, including vocabulary list, filters, detail, flashcards, vocabulary quiz, progress tracking, seed-backed quiz generation, and vocabulary mistakes. Use when tasks mention vocabulary, flashcards, quiz types, word progress, topics, collocations, or local vocabulary seed data.
---

# TOEIC Vocabulary Feature

Use this skill for vocabulary list, detail, flashcard, quiz, progress, and vocabulary mistake work.

## Read First

Read only the relevant files:

- `AGENTS.md`
- `docs/CODING_RULES.md`
- `docs/DATABASE_SCHEMA.md`
- `docs/API_SPEC.md`
- `docs/SEED_DATA_GUIDE.md`
- `docs/UI_UX_GUIDE.md`
- `docs/TESTING_CHECKLIST.md`

## Non-Negotiables

- Local vocabulary data is the source of truth.
- Do not generate or overwrite the main vocabulary dataset with AI.
- Do not expose quiz correct answers before submission.
- Grade quiz submissions on the server from database data.
- Use Vietnamese for learner-facing explanations.
- Use English for vocabulary words and example sentences.
- Scope progress, attempts, and mistakes to the authenticated user.

## Workflow

1. Identify the vocabulary surface:
   - List/filter/detail.
   - Flashcards.
   - Quiz generation.
   - Quiz submission.
   - Progress update.
   - Mistake saving.

2. Check contracts:
   - Models in `docs/DATABASE_SCHEMA.md`.
   - Endpoints in `docs/API_SPEC.md`.
   - Seed rules in `docs/SEED_DATA_GUIDE.md`.

3. Implement server behavior first:
   - Validate input with Zod.
   - Resolve authenticated user on the server.
   - Query vocabulary with Prisma.
   - Hide `correctAnswer` before submit.
   - Save attempts, progress, and mistakes after submit.

4. Implement UI:
   - Use shadcn/ui and Tailwind.
   - Add loading, empty, error, and submitted states.
   - Keep mobile layout usable.
   - Do not pass answer keys into client components before submit.

5. Verify:
   - Correct answer is absent from pre-submit API responses.
   - Wrong answers create vocabulary mistakes.
   - Progress is user-specific.
   - `pnpm lint` and `pnpm typecheck` pass.

## Quiz Rules

Supported quiz types:

- `meaning`: English word to Vietnamese meaning.
- `word`: Vietnamese meaning to English word.
- `fill_blank`: choose the missing vocabulary word.
- `collocation`: choose the correct collocation.

Distractors should be plausible:

- Same topic when possible.
- Same part of speech when possible.
- Not identical to the correct answer.
- Not another valid answer.

## Progress Rules

Status values:

- `new`
- `learning`
- `difficult`
- `mastered`

When reviewing or submitting:

- Increment `reviewCount` when appropriate.
- Update `lastReviewedAt`.
- Update `correctCount` or `wrongCount`.
- Update status based on user action or result.
- Optionally update `nextReviewAt`.

## Completion Checklist

- API hides answers before submission.
- Submission endpoint grades on the server.
- Attempts and progress save correctly.
- Wrong answers save to Mistake Notebook.
- User ownership is enforced.
- Relevant docs are updated if contracts changed.
- Required checks were run or failures were reported.
