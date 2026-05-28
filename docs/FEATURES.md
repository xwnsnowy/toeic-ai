# Feature Roadmap

## Phase 1: Vocabulary And Part 5 MVP

### Vocabulary Review

- Load vocabulary from local seed data.
- Show word, meaning, topic, difficulty, part of speech, and status.
- Filter by topic, difficulty, part of speech, and status.
- Open vocabulary detail.
- Track review status.

### Flashcards

- Show English word on the front.
- Reveal Vietnamese meaning, example, translation, collocations, and synonyms on the back.
- Let users mark words as forgot, learning, known, or mastered.
- Update progress after every review.

### Vocabulary Quiz

- Support meaning quiz.
- Support word quiz.
- Support fill-in-the-blank quiz.
- Support collocation quiz.
- Hide correct answer before submit.
- Save quiz attempts.
- Save wrong answers to Mistake Notebook.
- Update progress after submit.

### TOEIC Part 5

- Show one original incomplete sentence question.
- Show four answer choices.
- Hide correct answer before submit.
- Grade on the server.
- Show result and Vietnamese explanation after submit.
- Save wrong answers to Mistake Notebook.

### AI Explanation

- Explain TOEIC answers in Vietnamese.
- Explain vocabulary quiz mistakes in Vietnamese.
- Return structured JSON.
- Validate with Zod.
- Use fallback explanation when AI fails.

### Mistake Notebook

- List TOEIC mistakes.
- List vocabulary mistakes.
- Filter by type, status, topic, skill, and date.
- Mark mistakes as reviewing or mastered.

### Dashboard

- Total vocabulary learned.
- Vocabulary mastered.
- Difficult vocabulary.
- Vocabulary quiz accuracy.
- Total TOEIC questions answered.
- Part 5 accuracy.
- Weak vocabulary topics.
- Top error types.

## Phase 2: Reading Expansion

### Part 6

- Passage with blanks.
- Submit multiple answers.
- Explain grammar, vocabulary, and context logic.

### Part 7

- Single passage reading questions.
- Evidence shown after answering.
- Paraphrase and inference explanation.

## Phase 3: Listening

### Part 1

- Image-based question.
- Audio choices.
- Visual trap explanation after submit.

### Part 2

- Audio question-response.
- Hide transcript before answering.
- Show transcript after answering.

### Part 3

- Conversation audio.
- Transcript and evidence after answering.

### Part 4

- Talk audio.
- Talk type classification.
- Evidence after answering.

## Phase 4: Personalization

- Diagnostic test.
- Personalized study plan.
- Score prediction.
- Spaced repetition.
- Deeper recommendations from mistakes and progress.
