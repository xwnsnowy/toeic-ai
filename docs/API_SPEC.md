# API Spec

Use Next.js Route Handlers for API endpoints. Validate inputs with Zod.

## Response Envelope

Success:

```json
{
  "success": true,
  "data": {},
  "error": null
}
```

Error:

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

## Answer Visibility Rule

Before submission:

- Do not return `correctAnswer`.
- Do not return explanations that reveal the answer.
- Do not send hidden answer data to client components when avoidable.

After submission:

- Grade on the server.
- Return `isCorrect`.
- Return `correctAnswer`.
- Return explanation.
- Save progress and mistakes as needed.

## Vocabulary APIs

### GET `/api/vocabulary`

Returns vocabulary list with optional user progress status.

Query params:

- `topic?: string`
- `difficulty?: easy | medium | hard`
- `partOfSpeech?: string`
- `status?: new | learning | difficult | mastered`
- `limit?: number`
- `page?: number`

Response data:

```json
{
  "items": [
    {
      "id": "vocab_1",
      "word": "invoice",
      "meaningVi": "Vietnamese meaning",
      "pronunciation": "/example/",
      "partOfSpeech": "noun",
      "topic": "Finance",
      "difficulty": "easy",
      "exampleSentence": "The invoice must be paid by Friday.",
      "exampleTranslationVi": "Vietnamese translation",
      "collocations": ["issue an invoice", "pay an invoice"],
      "synonyms": ["bill"],
      "status": "learning"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 200
  }
}
```

### GET `/api/vocabulary/:id`

Returns vocabulary detail and authenticated user's progress when available.

### PATCH `/api/vocabulary/:id/progress`

Updates authenticated user's vocabulary progress.

Body:

```json
{
  "status": "mastered"
}
```

Allowed status values:

- `new`
- `learning`
- `difficult`
- `mastered`

### GET `/api/vocabulary/quiz`

Generates quiz questions from existing vocabulary data.

Query params:

- `quizType?: meaning | word | fill_blank | collocation`
- `topic?: string`
- `difficulty?: easy | medium | hard`
- `limit?: number`

Response data must not include the answer:

```json
{
  "questions": [
    {
      "id": "quiz_1",
      "vocabularyItemId": "vocab_1",
      "quizType": "meaning",
      "prompt": "What does \"invoice\" mean?",
      "options": {
        "A": "Vietnamese option",
        "B": "Vietnamese option",
        "C": "Vietnamese option",
        "D": "Vietnamese option"
      }
    }
  ]
}
```

### POST `/api/vocabulary/quiz/submit`

Submits and grades a vocabulary quiz answer.

Body:

```json
{
  "vocabularyItemId": "vocab_1",
  "quizType": "meaning",
  "selectedAnswer": "A"
}
```

Response data:

```json
{
  "isCorrect": true,
  "correctAnswer": "A",
  "explanation": {
    "shortExplanation": "Vietnamese explanation",
    "wordUsage": "Vietnamese explanation",
    "whyUserWrong": null,
    "toeicContext": "Vietnamese explanation",
    "collocationTip": "Vietnamese explanation",
    "similarExample": "The invoice must be paid by Friday.",
    "recommendedReview": "Finance vocabulary"
  },
  "progressUpdated": true,
  "mistakeSaved": false
}
```

## TOEIC Question APIs

### GET `/api/questions`

Returns practice questions.

Query params:

- `part: number`
- `difficulty?: easy | medium | hard`
- `limit?: number`

Response data must not include `correctAnswer`:

```json
{
  "questions": [
    {
      "id": "q1",
      "part": 5,
      "prompt": "The report has been _____ by the finance department.",
      "options": {
        "A": "review",
        "B": "reviewed",
        "C": "reviewing",
        "D": "reviews"
      },
      "skill": "passive_voice",
      "difficulty": "easy"
    }
  ]
}
```

### POST `/api/answers`

Submits and grades a TOEIC answer.

Body:

```json
{
  "questionId": "q1",
  "selectedAnswer": "B",
  "timeSpentSeconds": 35
}
```

Response data:

```json
{
  "isCorrect": true,
  "correctAnswer": "B",
  "explanation": {
    "shortExplanation": "Vietnamese explanation",
    "whyCorrect": "Vietnamese explanation",
    "whyUserWrong": null,
    "grammarOrVocabPoint": "Vietnamese explanation",
    "toeicTip": "Vietnamese explanation",
    "similarExample": "The document has been approved.",
    "recommendedReview": "Passive voice"
  },
  "mistakeSaved": false
}
```

## Mistake APIs

### GET `/api/mistakes`

Returns authenticated user's mistakes.

Query params:

- `mistakeType?: toeic_question | vocabulary`
- `reviewStatus?: new | reviewing | mastered`
- `limit?: number`
- `page?: number`

### PATCH `/api/mistakes/:id`

Updates authenticated user's mistake review status.

Body:

```json
{
  "reviewStatus": "reviewing"
}
```

## Dashboard API

### GET `/api/dashboard`

Returns authenticated user's dashboard stats.

Response data:

```json
{
  "vocabulary": {
    "totalLearned": 120,
    "mastered": 45,
    "difficult": 18,
    "quizAccuracy": 0.76
  },
  "toeicPractice": {
    "totalAnswered": 80,
    "overallAccuracy": 0.68,
    "accuracyByPart": {
      "5": 0.72
    }
  },
  "topVocabularyTopics": [
    {
      "topic": "Finance",
      "wrongCount": 12
    }
  ],
  "topErrorTypes": [
    {
      "type": "passive_voice",
      "count": 8
    }
  ]
}
```
