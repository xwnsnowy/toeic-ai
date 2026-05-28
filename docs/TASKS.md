# Task Backlog

Work in small, reviewable slices. Keep the MVP focused on vocabulary and Part 5 before expanding.

## Sprint 1: Project Setup

- [x] Create Next.js App Router project with TypeScript using pnpm.
- [x] Install and configure Tailwind CSS.
- [x] Install and configure shadcn/ui.
- [x] Configure Prisma.
- [x] Configure Supabase Postgres connection.
- [x] Configure Supabase Auth.
- [x] Create basic app shell and navigation.
- [x] Add `.env.example`.
- [x] Add `pnpm-lock.yaml`.
- [x] Ensure `package-lock.json` and `yarn.lock` do not exist.
- [x] Add `lint`, `typecheck`, and `test` scripts.

## Sprint 2: Database And Seed Data

- [x] Create Prisma models from `docs/DATABASE_SCHEMA.md`.
- [x] Create enums for difficulty, vocabulary status, quiz type, mistake type, and review status.
- [x] Prepare local vocabulary seed data.
- [x] Build seed validation.
- [x] Build Prisma seed script.
- [ ] Seed vocabulary data. Blocked locally until `DATABASE_URL` and `DIRECT_URL` are configured.
- [x] Seed 20 original TOEIC Part 5 questions.
- [ ] Verify seed can run twice without duplicates. Upsert logic is implemented; database verification is blocked until `DATABASE_URL` and `DIRECT_URL` are configured.

## Sprint 3: Vocabulary Review

- [ ] Build `GET /api/vocabulary`.
- [ ] Build `GET /api/vocabulary/:id`.
- [ ] Build `PATCH /api/vocabulary/:id/progress`.
- [ ] Create vocabulary page.
- [ ] Create `VocabularyCard`.
- [ ] Create `VocabularyFilters`.
- [ ] Support filters by topic, difficulty, part of speech, and status.
- [ ] Add loading, empty, and error states.

## Sprint 4: Flashcards

- [ ] Create `VocabularyFlashcard`.
- [ ] Build flashcard study page.
- [ ] Add flip behavior.
- [ ] Show word, pronunciation, part of speech, and topic on front.
- [ ] Show meaning, example, translation, collocations, and synonyms on back.
- [ ] Add actions for forgot, learning, know this, and mastered.
- [ ] Update user progress after each action.

## Sprint 5: Vocabulary Quiz

- [ ] Build `GET /api/vocabulary/quiz`.
- [ ] Build `POST /api/vocabulary/quiz/submit`.
- [ ] Implement `meaning` quiz.
- [ ] Implement `word` quiz.
- [ ] Implement `fill_blank` quiz.
- [ ] Implement `collocation` quiz.
- [ ] Hide correct answers before submission.
- [ ] Save quiz attempts.
- [ ] Save wrong answers to Mistake Notebook.
- [ ] Update vocabulary progress after quiz.

## Sprint 6: TOEIC Part 5 Practice

- [ ] Build `GET /api/questions`.
- [ ] Build `POST /api/answers`.
- [ ] Create practice page.
- [ ] Create `QuestionCard`.
- [ ] Add answer selection and submit flow.
- [ ] Hide correct answer before submission.
- [ ] Show result and explanation after submission.
- [ ] Save wrong answers to Mistake Notebook.

## Sprint 7: AI Explanation

- [ ] Create AI explanation service.
- [ ] Add TOEIC explanation structured output schema.
- [ ] Add vocabulary explanation structured output schema.
- [ ] Validate AI output with Zod.
- [ ] Add deterministic fallback explanation.
- [ ] Log safe error details server-side.

## Sprint 8: Mistake Notebook

- [ ] Build `GET /api/mistakes`.
- [ ] Build `PATCH /api/mistakes/:id`.
- [ ] Show TOEIC mistakes.
- [ ] Show vocabulary mistakes.
- [ ] Add filters by type, status, topic, skill, and date.
- [ ] Add review status updates.

## Sprint 9: Dashboard

- [ ] Build `GET /api/dashboard`.
- [ ] Calculate vocabulary learned.
- [ ] Calculate vocabulary mastered.
- [ ] Calculate difficult vocabulary count.
- [ ] Calculate vocabulary quiz accuracy.
- [ ] Calculate Part 5 accuracy.
- [ ] Show weak vocabulary topics.
- [ ] Show top error types.
- [ ] Add Recharts visualizations.

## Sprint 10: Hardening

- [ ] Run `pnpm lint`.
- [ ] Run `pnpm typecheck`.
- [ ] Run `pnpm test` if available.
- [ ] Complete `docs/TESTING_CHECKLIST.md`.
- [ ] Review public APIs for answer leakage.
- [ ] Review user ownership checks.
- [ ] Update docs for any final contract changes.
