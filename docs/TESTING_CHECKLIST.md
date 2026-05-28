# Testing Checklist

Use this checklist before completing feature work.

## Project Commands

- [ ] `pnpm lint` passes.
- [ ] `pnpm typecheck` passes.
- [ ] `pnpm test` passes when tests exist.
- [ ] `pnpm prisma migrate dev` works for schema changes.
- [ ] `pnpm prisma db seed` works for seed changes.

## Package Manager

- [ ] Project uses pnpm.
- [ ] `pnpm-lock.yaml` exists.
- [ ] `package-lock.json` does not exist.
- [ ] `yarn.lock` does not exist.

## Vocabulary Data

- [ ] Vocabulary seed data loads.
- [ ] Required fields are present.
- [ ] `meaningVi` is present.
- [ ] `topic` is present.
- [ ] `partOfSpeech` is present.
- [ ] `difficulty` is valid.
- [ ] `exampleSentence` is present.
- [ ] `exampleTranslationVi` is present.
- [ ] `collocations` is an array.
- [ ] `synonyms` is an array.
- [ ] Seed can run more than once without duplicates.

## Vocabulary Review

- [ ] Vocabulary list loads.
- [ ] User can filter by topic.
- [ ] User can filter by difficulty.
- [ ] User can filter by part of speech.
- [ ] User can filter by status.
- [ ] User can open vocabulary detail.
- [ ] User can mark a word as learning.
- [ ] User can mark a word as difficult.
- [ ] User can mark a word as mastered.
- [ ] Progress is scoped to the authenticated user.

## Flashcards

- [ ] Flashcard page loads.
- [ ] Front side does not show hidden answer-like detail if the design requires recall.
- [ ] Card flips.
- [ ] Back side shows meaning, example, translation, collocations, and synonyms.
- [ ] Review actions update progress.
- [ ] Empty state works when there are no cards.

## Vocabulary Quiz

- [ ] User can start a quiz.
- [ ] Quiz supports the requested quiz type.
- [ ] Correct answer is hidden before submit.
- [ ] Client does not receive `correctAnswer` before submit.
- [ ] User can select one option.
- [ ] User can submit.
- [ ] Server grades from trusted data.
- [ ] Result appears after submit.
- [ ] Explanation appears after submit.
- [ ] Quiz attempt is saved.
- [ ] Wrong answer is saved to Mistake Notebook.
- [ ] Progress is updated.

## TOEIC Practice

- [ ] User can load Part 5 questions.
- [ ] Correct answer is hidden before submit.
- [ ] Client does not receive `correctAnswer` before submit.
- [ ] User can select an option.
- [ ] User can submit.
- [ ] Server grades from trusted data.
- [ ] Result appears after submit.
- [ ] Vietnamese explanation appears after submit.
- [ ] Wrong answer is saved to Mistake Notebook.

## Mistake Notebook

- [ ] User sees only their own mistakes.
- [ ] TOEIC mistakes render.
- [ ] Vocabulary mistakes render.
- [ ] Filters work.
- [ ] Review status updates.
- [ ] Duplicate unresolved mistakes are avoided when supported.

## Dashboard

- [ ] User sees only their own stats.
- [ ] Vocabulary learned count is correct.
- [ ] Vocabulary mastered count is correct.
- [ ] Difficult vocabulary count is correct.
- [ ] Vocabulary quiz accuracy is correct.
- [ ] Total answered count is correct.
- [ ] Accuracy by part is correct.
- [ ] Error type counts are correct.
- [ ] Empty state works for a new user.

## AI Explanation

- [ ] Structured output schema is defined.
- [ ] AI output is validated with Zod.
- [ ] Invalid AI JSON uses fallback.
- [ ] API failure uses fallback.
- [ ] Explanation is in Vietnamese.
- [ ] AI does not overwrite vocabulary source data.
- [ ] Grading does not depend on AI.

## Security

- [ ] APIs do not trust client-submitted `userId`.
- [ ] User-specific records are filtered by authenticated user.
- [ ] Public question APIs do not expose correct answers.
- [ ] Public quiz APIs do not expose correct answers.
- [ ] Secrets are not committed.
- [ ] Service-role key is not used in client code.
