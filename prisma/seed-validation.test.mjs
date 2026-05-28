import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  validateToeicQuestionSeed,
  validateVocabularySeed
} from "./seed-validation.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function readSeed(fileName) {
  return JSON.parse(
    fs.readFileSync(path.join(__dirname, "seed-data", fileName), "utf8")
  );
}

describe("seed validation", () => {
  it("accepts the vocabulary seed file", () => {
    const vocabulary = validateVocabularySeed(readSeed("vocabulary.json"));

    expect(vocabulary.length).toBeGreaterThanOrEqual(20);
  });

  it("accepts exactly 20 TOEIC Part 5 seed questions", () => {
    const questions = validateToeicQuestionSeed(readSeed("toeic-part5.json"));

    expect(questions).toHaveLength(20);
  });

  it("rejects duplicate vocabulary words", () => {
    const vocabulary = validateVocabularySeed(readSeed("vocabulary.json"));

    expect(() =>
      validateVocabularySeed([vocabulary[0], { ...vocabulary[0] }])
    ).toThrow(/Duplicate vocabulary word/);
  });
});
