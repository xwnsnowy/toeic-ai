# Product Spec

## Vision

TOEIC AI Coach helps Vietnamese learners study TOEIC smarter by combining vocabulary review, original TOEIC practice, AI explanations, mistake tracking, and personalized recommendations.

## Value Proposition

Users do not only answer random questions. They build TOEIC vocabulary, understand mistakes, and know what to review next.

## Target Users

- Vietnamese TOEIC learners.
- Beginner to intermediate English learners.
- Users targeting TOEIC 450-750.
- Learners who need workplace and business vocabulary.

## MVP Learning Loop

1. User studies vocabulary or practices a TOEIC question.
2. User submits an answer.
3. Server grades from trusted data.
4. System shows answer and Vietnamese explanation after submission.
5. Wrong answers are saved to Mistake Notebook.
6. Progress and dashboard stats update.
7. System recommends what to review next.

## MVP Features

### Vocabulary Review

Users study local TOEIC vocabulary data with:

- English word.
- Vietnamese meaning.
- Pronunciation.
- Part of speech.
- TOEIC topic.
- Difficulty.
- Example sentence.
- Vietnamese translation.
- Collocations.
- Synonyms.
- Review status.

### Flashcard Mode

Flashcards show the word first, then reveal meaning, example, collocations, and synonyms after the user flips the card.

Actions:

- I forgot.
- Still learning.
- I know this.
- Mastered.

### Vocabulary Quiz

Supported quiz types:

- `meaning`: English word to Vietnamese meaning.
- `word`: Vietnamese meaning to English word.
- `fill_blank`: choose the word missing from an example sentence.
- `collocation`: choose the correct collocation.

Correct answer is hidden before submission.

### Progress Tracking

Track:

- Learned words.
- Difficult words.
- Mastered words.
- Review count.
- Correct count.
- Wrong count.
- Last reviewed date.
- Optional next review date.

### TOEIC Part 5 Practice

MVP starts with original Part 5 incomplete sentence questions.

Each question includes:

- Prompt.
- Four answer options.
- Skill.
- Difficulty.
- Explanation.
- Error type.

Correct answer is hidden before submission.

### AI Explanation

After submission, users receive:

- Short Vietnamese explanation.
- Why the correct answer is correct.
- Why the user's answer is wrong when applicable.
- Grammar or vocabulary point.
- TOEIC test-taking tip.
- Similar example.
- Recommended review topic.

### Mistake Notebook

Stores wrong answers for:

- TOEIC questions.
- Vocabulary quizzes.

Users can filter mistakes and mark them as reviewing or mastered.

### Dashboard

Shows:

- Vocabulary learned.
- Vocabulary mastered.
- Difficult vocabulary count.
- Vocabulary quiz accuracy.
- Total TOEIC questions answered.
- TOEIC accuracy.
- Accuracy by TOEIC part.
- Top error types.
- Weak vocabulary topics.

## Out Of Scope For MVP

- Payment.
- Community features.
- Full mock tests.
- Listening parts.
- Mobile app.
- User-generated vocabulary data.
- Replacing local vocabulary with AI-generated data.

## Success Criteria

- Users can complete the full vocabulary learning loop.
- Users can complete the Part 5 practice loop.
- Correct answers are not leaked before submission.
- Mistake Notebook reliably captures wrong answers.
- Dashboard reflects user-specific progress.
- AI explanations are validated and have a fallback path.
