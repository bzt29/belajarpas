import {
  LEARNING_STYLES,
  QUESTION_IDS,
  type Answers,
  type LearningStyle,
  type QuizResult,
} from "./types";

export function isLearningStyle(value: unknown): value is LearningStyle {
  return (
    typeof value === "string" &&
    (LEARNING_STYLES as readonly string[]).includes(value)
  );
}

export function isQuizComplete(answers: Answers): boolean {
  return QUESTION_IDS.every((id) => isLearningStyle(answers[id]));
}

export function calculateResult(answers: Answers): QuizResult {
  if (!isQuizComplete(answers)) {
    throw new Error(
      "Jawaban kuis belum lengkap atau mengandung kategori tidak valid.",
    );
  }

  const scores: Record<LearningStyle, number> = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };

  for (const id of QUESTION_IDS) {
    const style = answers[id];
    if (isLearningStyle(style)) {
      scores[style] += 1;
    }
  }

  const maxScore = Math.max(
    ...LEARNING_STYLES.map((style) => scores[style]),
  );
  const tiedStyles = LEARNING_STYLES.filter(
    (style) => scores[style] === maxScore,
  );

  // Tie-break scans from question 8 down to 1 so the latest tied answer wins.
  let primaryStyle: LearningStyle = tiedStyles[0];
  if (tiedStyles.length > 1) {
    for (let index = QUESTION_IDS.length - 1; index >= 0; index -= 1) {
      const style = answers[QUESTION_IDS[index]];
      if (style && tiedStyles.includes(style)) {
        primaryStyle = style;
        break;
      }
    }
  }

  return {
    scores,
    primaryStyle,
    tiedStyles,
  };
}
