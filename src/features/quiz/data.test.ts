import { describe, expect, it } from "vitest";
import { QUIZ_QUESTIONS, STYLE_DETAILS } from "./data";
import { LEARNING_STYLES, QUESTION_IDS } from "./types";

describe("quiz data", () => {
  it("defines 8 ordered questions with IDs 1 through 8", () => {
    expect(QUIZ_QUESTIONS).toHaveLength(8);
    expect(QUIZ_QUESTIONS.map((question) => question.id)).toEqual([
      ...QUESTION_IDS,
    ]);
  });

  it("gives each question three non-empty options covering all styles", () => {
    for (const question of QUIZ_QUESTIONS) {
      expect(question.prompt.trim().length).toBeGreaterThan(0);
      expect(question.options).toHaveLength(3);

      const styles = question.options.map((option) => option.style);
      expect(new Set(styles)).toEqual(new Set(LEARNING_STYLES));

      for (const option of question.options) {
        expect(option.label.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("provides label, description, and three tips for every learning style", () => {
    for (const style of LEARNING_STYLES) {
      const detail = STYLE_DETAILS[style];
      expect(detail.label.trim().length).toBeGreaterThan(0);
      expect(detail.description.trim().length).toBeGreaterThan(0);
      expect(detail.tips).toHaveLength(3);
      for (const tip of detail.tips) {
        expect(tip.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("contains no em dashes in quiz copy", () => {
    const texts: string[] = [];
    for (const question of QUIZ_QUESTIONS) {
      texts.push(question.prompt);
      for (const option of question.options) {
        texts.push(option.label);
      }
    }
    for (const style of LEARNING_STYLES) {
      const detail = STYLE_DETAILS[style];
      texts.push(detail.label, detail.description, ...detail.tips);
    }
    for (const text of texts) {
      expect(text).not.toContain("—");
    }
  });
});
