# Seed Data Guide

Seed data powers the MVP learning experience. It must be local, repeatable, and safe to run more than once.

## Core Rules

- Use existing local vocabulary data as the source of truth.
- Do not use AI to generate the main vocabulary dataset.
- Do not copy official TOEIC questions.
- TOEIC practice questions must be original.
- Use `pnpm` commands only.
- Seed scripts must be idempotent.
- Validate seed data before inserting.

## Commands

```bash
pnpm prisma migrate dev
pnpm prisma db seed
```

## Vocabulary Seed Location

Recommended locations:

```txt
prisma/seed-data/vocabulary.json
src/data/vocabulary.ts
```

Canonical source for this project:

```txt
prisma/seed-data/vocabulary.json
prisma/seed-data/toeic-part5.json
```

The Prisma seed runner is `prisma/seed.mjs`. It validates both files before inserting data and can be checked without a database connection:

```bash
node prisma/seed.mjs --validate-only
```

## Vocabulary Item Shape

```json
{
  "word": "invoice",
  "meaningVi": "Vietnamese meaning",
  "pronunciation": "/example/",
  "partOfSpeech": "noun",
  "topic": "Finance",
  "difficulty": "easy",
  "exampleSentence": "The invoice must be paid by Friday.",
  "exampleTranslationVi": "Vietnamese translation",
  "collocations": ["issue an invoice", "pay an invoice", "overdue invoice"],
  "synonyms": ["bill"],
  "familyWords": ["invoicing"]
}
```

Required fields:

- `word`
- `meaningVi`
- `partOfSpeech`
- `topic`
- `difficulty`
- `exampleSentence`
- `exampleTranslationVi`
- `collocations`
- `synonyms`

Optional fields:

- `pronunciation`
- `familyWords`

Allowed difficulty values:

- `easy`
- `medium`
- `hard`

Recommended topics:

- Business
- Office
- Meetings
- Travel
- Finance
- Marketing
- Human Resources
- Shopping
- Transportation
- Customer Service
- Manufacturing
- Technology
- Contracts
- Scheduling
- Restaurants
- Recruitment
- Accounting
- Sales
- Hotels
- Shipping

## TOEIC Part 5 Question Shape

```json
{
  "part": 5,
  "type": "incomplete_sentence",
  "skill": "passive_voice",
  "difficulty": "easy",
  "prompt": "The report has been _____ by the finance department.",
  "options": {
    "A": "review",
    "B": "reviewed",
    "C": "reviewing",
    "D": "reviews"
  },
  "correctAnswer": "B",
  "explanation": "Vietnamese explanation",
  "errorType": "verb_form"
}
```

Required fields:

- `part`
- `type`
- `skill`
- `difficulty`
- `prompt`
- `options`
- `correctAnswer`
- `explanation`
- `errorType`

Optional fields:

- `passage`
- `imageUrl`
- `audioUrl`
- `evidence`

Suggested Part 5 skills:

- `verb_form`
- `passive_voice`
- `subject_verb_agreement`
- `preposition`
- `conjunction`
- `word_form`
- `comparative`
- `relative_clause`
- `tense`
- `modal_verb`
- `pronoun`
- `article`

## Quiz Generation Rules

Vocabulary quiz questions are generated from existing vocabulary data.

Supported quiz types:

- `meaning`
- `word`
- `fill_blank`
- `collocation`

Distractors should be:

- Same topic when possible.
- Same part of speech when possible.
- Not identical to the correct answer.
- Not another valid answer.
- Plausible for TOEIC learners.

## Seed Script Behavior

The seed script should:

1. Connect with Prisma.
2. Read local seed data.
3. Validate required fields and enum values.
4. Upsert vocabulary by `word`.
5. Insert or upsert original TOEIC questions.
6. Avoid duplicates.
7. Log inserted and updated counts.

Expected output:

```txt
Seeding vocabulary...
Vocabulary inserted/updated: 500

Seeding TOEIC questions...
TOEIC questions inserted/updated: 20

Seed completed successfully.
```

## Validation Checklist

- Vocabulary data exists in database.
- Required fields are not empty.
- Difficulty values are valid.
- Topic names are consistent.
- Collocations are arrays.
- Synonyms are arrays.
- TOEIC questions are original.
- Public APIs do not expose correct answers before submission.
- `pnpm prisma db seed` works.
