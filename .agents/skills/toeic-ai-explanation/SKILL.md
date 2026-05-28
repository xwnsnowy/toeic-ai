---
name: toeic-ai-explanation
description: Implement or revise AI explanation workflows for TOEIC answers, vocabulary quiz mistakes, study recommendations, OpenAI Structured Outputs, Zod validation, and fallback explanations. Use when tasks mention AI explanations, prompts, OpenAI, structured output, recommendation, Zod schemas, or Vietnamese feedback.
---

# TOEIC AI Explanation

Use this skill for prompt design, OpenAI calls, structured output validation, and explanation fallback behavior.

## Read First

- `AGENTS.md`
- `docs/CODING_RULES.md`
- `docs/AI_PROMPTS.md`
- `docs/API_SPEC.md`
- `docs/DATABASE_SCHEMA.md`

## Non-Negotiables

- AI does not make final grading decisions.
- Server grades from database data before requesting or returning explanations.
- AI must not overwrite local vocabulary source data.
- Use OpenAI Structured Outputs when possible.
- Validate parsed output with Zod.
- Learner-facing explanations must be in Vietnamese.
- Provide deterministic fallback when AI fails.
- Never expose API keys or server-only data to the client.

## Workflow

1. Identify explanation type:
   - TOEIC answer explanation.
   - Vocabulary quiz explanation.
   - Study recommendation.

2. Define schema:
   - Create or reuse a Zod schema matching `docs/AI_PROMPTS.md`.
   - Keep fields small, practical, and learner-facing.
   - Use nullable fields where the user answer is correct.

3. Prepare trusted input:
   - Load correct answer and explanation data from the database.
   - Use local vocabulary fields as source of truth.
   - Include user answer only after submission.
   - Avoid sending secrets or unrelated user data.

4. Call OpenAI server-side:
   - Use Structured Outputs when available in the existing app pattern.
   - Request Vietnamese explanations.
   - Keep prompts concise and specific.

5. Validate and fallback:
   - Parse AI output.
   - Validate with Zod.
   - If invalid or failed, return fallback based on stored data.
   - Do not block grading or persistence because AI failed.

6. Persist only safe data:
   - Save explanation text to mistakes when needed.
   - Do not save raw prompts containing unnecessary user data.

## Output Schemas

TOEIC explanation:

- `shortExplanation`
- `whyCorrect`
- `whyUserWrong`
- `grammarOrVocabPoint`
- `toeicTip`
- `similarExample`
- `recommendedReview`

Vocabulary explanation:

- `shortExplanation`
- `wordUsage`
- `whyUserWrong`
- `toeicContext`
- `collocationTip`
- `similarExample`
- `recommendedReview`

Recommendation:

- `title`
- `reason`
- `recommendedType`
- `recommendedPart`
- `recommendedSkill`
- `recommendedVocabularyTopic`

## Completion Checklist

- Grading does not depend on AI.
- Prompt uses trusted source data.
- Output schema is validated with Zod.
- Fallback path exists.
- Explanation is in Vietnamese.
- No secrets or server-only keys are exposed.
- Relevant docs are updated when prompt contracts change.
