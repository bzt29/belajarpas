import { describe, expect, it } from "vitest";
import { calculateResult, isLearningStyle, isQuizComplete } from "./scoring";
import type { Answers, LearningStyle } from "./types";

function buildAnswers(styles: readonly LearningStyle[]): Answers {
  const answers: Answers = {};
  styles.forEach((style, index) => {
    answers[(index + 1) as keyof Answers] = style;
  });
  return answers;
}

describe("isLearningStyle", () => {
  it("accepts only the three defined learning styles", () => {
    expect(isLearningStyle("visual")).toBe(true);
    expect(isLearningStyle("auditori")).toBe(true);
    expect(isLearningStyle("kinestetik")).toBe(true);
    expect(isLearningStyle("membaca")).toBe(false);
    expect(isLearningStyle("")).toBe(false);
    expect(isLearningStyle(undefined)).toBe(false);
    expect(isLearningStyle(null)).toBe(false);
  });
});

describe("isQuizComplete", () => {
  it("returns true when all 8 IDs hold valid styles", () => {
    const answers = buildAnswers([
      "visual",
      "auditori",
      "kinestetik",
      "visual",
      "auditori",
      "kinestetik",
      "visual",
      "auditori",
    ]);
    expect(isQuizComplete(answers)).toBe(true);
  });

  it("returns false for empty or partial answers", () => {
    expect(isQuizComplete({})).toBe(false);
    const sevenAnswers = buildAnswers([
      "visual",
      "visual",
      "visual",
      "visual",
      "visual",
      "visual",
      "visual",
    ]);
    expect(isQuizComplete(sevenAnswers)).toBe(false);

    const missingMiddle: Answers = {
      1: "visual",
      2: "visual",
      3: "visual",
      5: "visual",
      6: "visual",
      7: "visual",
      8: "visual",
    };
    expect(isQuizComplete(missingMiddle)).toBe(false);
  });

  it("returns false when any answer holds an invalid category", () => {
    const invalidAnswers = {
      ...buildAnswers([
        "visual",
        "visual",
        "visual",
        "visual",
        "visual",
        "visual",
        "visual",
        "visual",
      ]),
      4: "invalid" as LearningStyle,
    };
    expect(isQuizComplete(invalidAnswers)).toBe(false);
  });
});

describe("calculateResult", () => {
  it("scores 8-0-0 when all answers are visual", () => {
    const result = calculateResult(
      buildAnswers(Array(8).fill("visual") as LearningStyle[]),
    );
    expect(result).toEqual({
      scores: { visual: 8, auditori: 0, kinestetik: 0 },
      primaryStyle: "visual",
      tiedStyles: ["visual"],
    });
  });

  it("scores 8-0-0 when all answers are auditori", () => {
    const result = calculateResult(
      buildAnswers(Array(8).fill("auditori") as LearningStyle[]),
    );
    expect(result).toEqual({
      scores: { visual: 0, auditori: 8, kinestetik: 0 },
      primaryStyle: "auditori",
      tiedStyles: ["auditori"],
    });
  });

  it("scores 8-0-0 when all answers are kinestetik", () => {
    const result = calculateResult(
      buildAnswers(Array(8).fill("kinestetik") as LearningStyle[]),
    );
    expect(result).toEqual({
      scores: { visual: 0, auditori: 0, kinestetik: 8 },
      primaryStyle: "kinestetik",
      tiedStyles: ["kinestetik"],
    });
  });

  it("picks the single highest style for a 5-2-1 distribution", () => {
    const result = calculateResult(
      buildAnswers([
        "visual",
        "auditori",
        "visual",
        "kinestetik",
        "visual",
        "auditori",
        "visual",
        "visual",
      ]),
    );
    expect(result).toEqual({
      scores: { visual: 5, auditori: 2, kinestetik: 1 },
      primaryStyle: "visual",
      tiedStyles: ["visual"],
    });
  });

  it("breaks a 4-4-0 tie using question 8", () => {
    const auditoriLast = calculateResult(
      buildAnswers([
        "visual",
        "visual",
        "visual",
        "visual",
        "auditori",
        "auditori",
        "auditori",
        "auditori",
      ]),
    );
    expect(auditoriLast).toEqual({
      scores: { visual: 4, auditori: 4, kinestetik: 0 },
      primaryStyle: "auditori",
      tiedStyles: ["visual", "auditori"],
    });

    const visualLast = calculateResult(
      buildAnswers([
        "auditori",
        "auditori",
        "auditori",
        "auditori",
        "visual",
        "visual",
        "visual",
        "visual",
      ]),
    );
    expect(visualLast).toEqual({
      scores: { visual: 4, auditori: 4, kinestetik: 0 },
      primaryStyle: "visual",
      tiedStyles: ["visual", "auditori"],
    });
  });

  it("skips non-tied answers when breaking a 3-3-2 tie", () => {
    const result = calculateResult(
      buildAnswers([
        "auditori",
        "auditori",
        "auditori",
        "visual",
        "visual",
        "visual",
        "kinestetik",
        "kinestetik",
      ]),
    );
    expect(result).toEqual({
      scores: { visual: 3, auditori: 3, kinestetik: 2 },
      primaryStyle: "visual",
      tiedStyles: ["visual", "auditori"],
    });
  });

  it("keeps total score at 8 when replacing an existing answer", () => {
    const initial = buildAnswers([
      "visual",
      "visual",
      "visual",
      "visual",
      "auditori",
      "auditori",
      "kinestetik",
      "kinestetik",
    ]);
    const updated: Answers = {
      ...initial,
      1: "auditori",
    };

    const result = calculateResult(updated);
    const total =
      result.scores.visual +
      result.scores.auditori +
      result.scores.kinestetik;

    expect(total).toBe(8);
    expect(result).toEqual({
      scores: { visual: 3, auditori: 3, kinestetik: 2 },
      primaryStyle: "auditori",
      tiedStyles: ["visual", "auditori"],
    });
  });

  it("ignores unexpected keys outside IDs 1 through 8", () => {
    const withExtra = {
      ...buildAnswers(Array(8).fill("visual") as LearningStyle[]),
      9: "auditori",
    } as unknown as Answers;

    const result = calculateResult(withExtra);
    expect(result.scores).toEqual({ visual: 8, auditori: 0, kinestetik: 0 });
  });

  it("throws when answers are incomplete or invalid", () => {
    expect(() => calculateResult({})).toThrow();

    const incomplete = buildAnswers([
      "visual",
      "visual",
      "visual",
      "visual",
      "visual",
      "visual",
      "visual",
    ]);
    expect(() => calculateResult(incomplete)).toThrow();

    const invalid = {
      ...buildAnswers(Array(8).fill("visual") as LearningStyle[]),
      2: "campuran" as LearningStyle,
    };
    expect(() => calculateResult(invalid)).toThrow();
  });
});
