---
name: toeic-practice-flow
description: Build or modify TOEIC practice flows, especially Part 5 question loading, answer submission, server-side grading, explanations after submit, user answers, and mistake saving. Use when tasks mention TOEIC practice, Part 5, questions, options, answer submission, grading, or practice mistakes.
---

# TOEIC Practice Flow

Use this skill for TOEIC question APIs, practice UI, answer submission, grading, and mistake capture.

## Read First

- `AGENTS.md`
- `docs/CODING_RULES.md`
- `docs/PRODUCT_SPEC.md`
- `docs/DATABASE_SCHEMA.md`
- `docs/API_SPEC.md`
- `docs/SEED_DATA_GUIDE.md`
- `docs/UI_UX_GUIDE.md`
- `docs/TESTING_CHECKLIST.md`

## Non-Negotiables

- MVP supports Part 5 first.
- Practice questions must be original.
- Do not copy official TOEIC materials.
- Do not expose `correctAnswer` before submission.
- Grade on the server using database data.
- Save wrong answers to Mistake Notebook.
- Use Vietnamese for explanations after submit.
- Scope answers and mistakes to the authenticated user.

## Workflow

1. Define the practice surface:
   - `GET /api/questions`
   - `POST /api/answers`
   - Practice page.
   - Result/explanation UI.
   - Mistake Notebook integration.

2. Implement or verify question loading:
   - Validate `part`, `difficulty`, and `limit`.
   - Return prompt, options, skill, and difficulty.
   - Exclude `correctAnswer`, stored explanation, and hidden grading data.

3. Implement or verify answer submission:
   - Resolve authenticated user.
   - Validate `questionId`, `selectedAnswer`, and optional `timeSpentSeconds`.
   - Load `ToeicQuestion` from database.
   - Compare with stored `correctAnswer`.
   - Save `UserAnswer`.
   - Save or update unresolved `Mistake` when wrong.
   - Return result and explanation after submission.

4. Implement UI:
   - Render question and four options.
   - Disable result UI before submit.
   - Show correct answer and Vietnamese explanation after submit.
   - Add next-question flow.
   - Handle loading, empty, and error states.

5. Verify:
   - Pre-submit response has no answer leak.
   - Submit endpoint works for correct and wrong answers.
   - Mistakes are user-scoped.
   - Dashboard stats can be calculated from saved data.

## Part 5 Data Rules

Question fields:

- `part`: 5.
- `type`: `incomplete_sentence`.
- `skill`: grammar or vocabulary skill.
- `difficulty`: `easy`, `medium`, or `hard`.
- `prompt`: English sentence with blank.
- `options`: A-D choices.
- `correctAnswer`: stored server-side.
- `explanation`: Vietnamese explanation.
- `errorType`: normalized error type.

## Completion Checklist

- Correct answer hidden before submit.
- Server-side grading implemented.
- `UserAnswer` saved.
- Wrong answer saves `Mistake`.
- Vietnamese explanation appears after submit.
- Relevant docs updated if API/schema behavior changed.
- `pnpm lint` and `pnpm typecheck` were run or failures reported.
