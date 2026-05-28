import { z } from "zod";

const difficultySchema = z.enum(["easy", "medium", "hard"]);

const vocabularyItemSchema = z.object({
  word: z.string().trim().min(1),
  meaningVi: z.string().trim().min(1),
  pronunciation: z.string().trim().min(1).nullable().optional(),
  partOfSpeech: z.string().trim().min(1),
  topic: z.string().trim().min(1),
  difficulty: difficultySchema,
  exampleSentence: z.string().trim().min(1),
  exampleTranslationVi: z.string().trim().min(1),
  collocations: z.array(z.string().trim().min(1)).min(1),
  synonyms: z.array(z.string().trim().min(1)),
  familyWords: z.array(z.string().trim().min(1)).nullable().optional()
});

const toeicOptionsSchema = z
  .object({
    A: z.string().trim().min(1),
    B: z.string().trim().min(1),
    C: z.string().trim().min(1),
    D: z.string().trim().min(1)
  })
  .strict();

const toeicQuestionSchema = z.object({
  part: z.literal(5),
  type: z.literal("incomplete_sentence"),
  skill: z.string().trim().min(1),
  difficulty: difficultySchema,
  prompt: z.string().trim().min(1),
  passage: z.string().trim().min(1).nullable().optional(),
  imageUrl: z.string().trim().min(1).nullable().optional(),
  audioUrl: z.string().trim().min(1).nullable().optional(),
  options: toeicOptionsSchema,
  correctAnswer: z.enum(["A", "B", "C", "D"]),
  explanation: z.string().trim().min(1),
  evidence: z.string().trim().min(1).nullable().optional(),
  errorType: z.string().trim().min(1)
});

function formatZodError(error) {
  return error.issues
    .map((issue) => {
      const path = issue.path.length > 0 ? issue.path.join(".") : "root";
      return `${path}: ${issue.message}`;
    })
    .join("\n");
}

function assertUnique(items, key, label) {
  const seen = new Set();

  for (const item of items) {
    const value = key(item);
    if (seen.has(value)) {
      throw new Error(`Duplicate ${label}: ${value}`);
    }
    seen.add(value);
  }
}

export function validateVocabularySeed(input) {
  const result = z.array(vocabularyItemSchema).min(1).safeParse(input);

  if (!result.success) {
    throw new Error(`Invalid vocabulary seed data:\n${formatZodError(result.error)}`);
  }

  assertUnique(
    result.data,
    (item) => item.word.toLowerCase(),
    "vocabulary word"
  );

  return result.data;
}

export function validateToeicQuestionSeed(input) {
  const result = z.array(toeicQuestionSchema).length(20).safeParse(input);

  if (!result.success) {
    throw new Error(`Invalid TOEIC Part 5 seed data:\n${formatZodError(result.error)}`);
  }

  assertUnique(
    result.data,
    (item) => `${item.part}:${item.prompt.toLowerCase()}`,
    "TOEIC Part 5 prompt"
  );

  return result.data;
}
