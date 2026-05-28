# AI Prompt Rules

AI is used for explanations and recommendations. It must not replace source-of-truth data or server-side grading.

## General Rules

- Explain to Vietnamese TOEIC learners.
- Learner-facing explanations must be in Vietnamese.
- Keep explanations practical, friendly, and concise.
- Use TOEIC business/workplace context where useful.
- Use Structured Outputs when possible.
- Validate AI JSON with Zod before returning or saving.
- Provide a fallback explanation if the AI call fails.
- Do not create unrelated meanings.
- Do not overwrite local vocabulary data.

## TOEIC Explanation Output

Expected structured output:

```json
{
  "shortExplanation": "string",
  "whyCorrect": "string",
  "whyUserWrong": "string or null",
  "grammarOrVocabPoint": "string",
  "toeicTip": "string",
  "similarExample": "string",
  "recommendedReview": "string"
}
```

Prompt template:

```txt
You are a TOEIC teacher for Vietnamese learners.

Explain the submitted TOEIC answer in Vietnamese.

Input:
- TOEIC part: {{part}}
- Question: {{question}}
- Passage: {{passage}}
- Options: {{options}}
- Correct answer: {{correctAnswer}}
- User answer: {{userAnswer}}
- Skill: {{skill}}
- Error type: {{errorType}}
- Evidence: {{evidence}}

Rules:
- Return only valid JSON matching the provided schema.
- Explain in Vietnamese.
- Keep the tone supportive and concise.
- Do not shame the learner.
- Explain why the correct answer is correct.
- If the user is wrong, explain the mistake.
- If the question uses paraphrase, explain the paraphrase.
- If evidence is provided, mention the evidence briefly.
- Include one similar English example sentence.
```

## Vocabulary Quiz Explanation Output

Expected structured output:

```json
{
  "shortExplanation": "string",
  "wordUsage": "string",
  "whyUserWrong": "string or null",
  "toeicContext": "string",
  "collocationTip": "string",
  "similarExample": "string",
  "recommendedReview": "string"
}
```

Prompt template:

```txt
You are a TOEIC vocabulary coach for Vietnamese learners.

Explain the submitted vocabulary quiz answer in Vietnamese.

Input:
- Word: {{word}}
- Meaning in Vietnamese: {{meaningVi}}
- Part of speech: {{partOfSpeech}}
- TOEIC topic: {{topic}}
- Example sentence: {{exampleSentence}}
- Example translation in Vietnamese: {{exampleTranslationVi}}
- Collocations: {{collocations}}
- Synonyms: {{synonyms}}
- Quiz type: {{quizType}}
- Correct answer: {{correctAnswer}}
- User answer: {{userAnswer}}

Rules:
- Return only valid JSON matching the provided schema.
- Use the provided vocabulary data as the source of truth.
- Explain in Vietnamese.
- Keep explanations short and practical.
- Mention TOEIC business context when useful.
- Do not invent a new main meaning for the word.
- Include one English example sentence.
```

## Recommendation Output

Expected structured output:

```json
{
  "title": "string",
  "reason": "string",
  "recommendedType": "toeic_part | vocabulary_topic | grammar_topic",
  "recommendedPart": "number or null",
  "recommendedSkill": "string or null",
  "recommendedVocabularyTopic": "string or null"
}
```

Rules:

- Base recommendations on user mistakes and progress records.
- Keep recommendations actionable.
- Do not infer sensitive traits.
- Validate enum values before saving.

## Fallback Behavior

If AI fails:

- Return a short deterministic Vietnamese explanation based on stored explanation and answer data.
- Continue saving attempts, answers, and mistakes.
- Do not block grading because AI failed.
