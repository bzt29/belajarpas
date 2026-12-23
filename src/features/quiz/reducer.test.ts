import { describe, expect, it } from "vitest";
import { createInitialQuizState, quizReducer } from "./reducer";
import { QUESTION_IDS, type Answers, type QuizState } from "./types";

const participant = { name: "Rani Pelajar", email: "rani@example.com" };

function completeState(): QuizState {
  const answers: Answers = {};
  for (const id of QUESTION_IDS) answers[id] = "visual";
  return { answers, currentQuestionIndex: 7, participant: null };
}

describe("quizReducer", () => {
  it("creates an empty session with independent answer objects", () => {
    const first = createInitialQuizState();
    const second = createInitialQuizState();
    expect(first).toEqual({
      answers: {},
      currentQuestionIndex: 0,
      participant: null,
    });
    expect(first.answers).not.toBe(second.answers);
  });

  it("records a choice without advancing or mutating earlier state", () => {
    const before = createInitialQuizState();
    const after = quizReducer(before, {
      type: "answer",
      questionId: 1,
      style: "auditori",
    });
    expect(after.answers).toEqual({ 1: "auditori" });
    expect(after.currentQuestionIndex).toBe(0);
    expect(before.answers).toEqual({});
  });

  it("replaces a previous choice and clears participant data", () => {
    const before = { ...completeState(), participant };
    const after = quizReducer(before, {
      type: "answer",
      questionId: 1,
      style: "kinestetik",
    });
    expect(after.answers[1]).toBe("kinestetik");
    expect(Object.keys(after.answers)).toHaveLength(8);
    expect(after.participant).toBeNull();
    expect(before.answers[1]).toBe("visual");
    expect(before.participant).toEqual(participant);
  });

  it("does not clear participant data when the choice has not changed", () => {
    const before = { ...completeState(), participant };
    expect(
      quizReducer(before, { type: "answer", questionId: 1, style: "visual" }),
    ).toBe(before);
  });

  it("preserves choices when moving backward and forward", () => {
    const before: QuizState = {
      answers: { 1: "visual", 2: "auditori" },
      currentQuestionIndex: 1,
      participant: null,
    };
    const previous = quizReducer(before, { type: "go-to-question", index: 0 });
    const next = quizReducer(previous, { type: "go-to-question", index: 1 });
    expect(previous.currentQuestionIndex).toBe(0);
    expect(next.currentQuestionIndex).toBe(1);
    expect(next.answers).toEqual(before.answers);
  });

  it.each([-1, 8, 0.5, Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects an out-of-range or non-integer question index: %s",
    (index) => {
      const before = completeState();
      expect(quizReducer(before, { type: "go-to-question", index })).toBe(before);
    },
  );

  it("prevents skipping unanswered questions", () => {
    const before = createInitialQuizState();
    expect(
      quizReducer(before, { type: "go-to-question", index: 1 }),
    ).toBe(before);
    const answered = quizReducer(before, {
      type: "answer",
      questionId: 1,
      style: "visual",
    });
    expect(
      quizReducer(answered, { type: "go-to-question", index: 2 }),
    ).toBe(answered);
    expect(
      quizReducer(answered, { type: "go-to-question", index: 1 })
        .currentQuestionIndex,
    ).toBe(1);
  });

  it("accepts and trims valid participant data only after eight answers", () => {
    const after = quizReducer(completeState(), {
      type: "submit-participant",
      participant: { name: "  Rani Pelajar  ", email: "  rani@example.com  " },
    });
    expect(after.participant).toEqual(participant);
  });

  it("does not accept participant data while answers are incomplete", () => {
    const before = createInitialQuizState();
    expect(
      quizReducer(before, { type: "submit-participant", participant }),
    ).toBe(before);
  });

  it("does not store invalid participant data after a complete quiz", () => {
    const before = completeState();
    expect(
      quizReducer(before, {
        type: "submit-participant",
        participant: { name: " ", email: "not-an-email" },
      }),
    ).toBe(before);
  });

  it("restarts with no answers, no participant, and question one", () => {
    const before = { ...completeState(), participant };
    const after = quizReducer(before, { type: "restart" });
    expect(after).toEqual(createInitialQuizState());
    expect(before.currentQuestionIndex).toBe(7);
    expect(Object.keys(before.answers)).toHaveLength(8);
    expect(before.participant).toEqual(participant);
  });
});
