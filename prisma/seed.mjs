import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import {
  validateToeicQuestionSeed,
  validateVocabularySeed
} from "./seed-validation.mjs";

const prisma = new PrismaClient();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function readJson(relativePath) {
  const fullPath = path.join(__dirname, relativePath);
  return JSON.parse(fs.readFileSync(fullPath, "utf8"));
}

async function upsertVocabulary(items) {
  let inserted = 0;
  let updated = 0;

  for (const item of items) {
    const existing = await prisma.vocabularyItem.findUnique({
      where: { word: item.word }
    });

    await prisma.vocabularyItem.upsert({
      where: { word: item.word },
      create: item,
      update: item
    });

    if (existing) {
      updated += 1;
    } else {
      inserted += 1;
    }
  }

  return { inserted, updated };
}

async function upsertToeicQuestions(questions) {
  let inserted = 0;
  let updated = 0;

  for (const question of questions) {
    const uniqueQuestion = {
      part: question.part,
      prompt: question.prompt
    };

    const existing = await prisma.toeicQuestion.findUnique({
      where: { part_prompt: uniqueQuestion }
    });

    await prisma.toeicQuestion.upsert({
      where: { part_prompt: uniqueQuestion },
      create: question,
      update: question
    });

    if (existing) {
      updated += 1;
    } else {
      inserted += 1;
    }
  }

  return { inserted, updated };
}

async function main() {
  const vocabulary = validateVocabularySeed(readJson("seed-data/vocabulary.json"));
  const toeicQuestions = validateToeicQuestionSeed(
    readJson("seed-data/toeic-part5.json")
  );

  if (process.argv.includes("--validate-only")) {
    console.log(`Vocabulary seed valid: ${vocabulary.length}`);
    console.log(`TOEIC Part 5 seed valid: ${toeicQuestions.length}`);
    return;
  }

  console.log("Seeding vocabulary...");
  const vocabularyResult = await upsertVocabulary(vocabulary);
  console.log(
    `Vocabulary inserted/updated: ${vocabularyResult.inserted}/${vocabularyResult.updated}`
  );

  console.log("Seeding TOEIC questions...");
  const questionResult = await upsertToeicQuestions(toeicQuestions);
  console.log(
    `TOEIC questions inserted/updated: ${questionResult.inserted}/${questionResult.updated}`
  );

  console.log("Seed completed successfully.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
