import { isLearningStyle, isQuizComplete } from "./scoring";
import {
  QUESTION_IDS,
  type LearningStyle,
  type Participant,
  type QuestionId,
  type QuizState,
} from "./types";
import { validateParticipant } from "./validation";

export type QuizAction =
  | { type: "answer"; questionId: QuestionId; style: LearningStyle }
  | { type: "go-to-question"; index: number }
  | { type: "submit-participant"; participant: Participant }
  | { type: "restart" };

export function createInitialQuizState(): QuizState {
  return { answers: {}, currentQuestionIndex: 0, participant: null };
}

export function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case "answer": {
      if (
        !QUESTION_IDS.includes(action.questionId) ||
        !isLearningStyle(action.style) ||
        state.answers[action.questionId] === action.style
      ) {
        return state;
      }

      return {
        ...state,
        answers: { ...state.answers, [action.questionId]: action.style },
        participant: null,
      };
    }
    case "go-to-question": {
      if (
        !Number.isInteger(action.index) ||
        action.index < 0 ||
        action.index >= QUESTION_IDS.length
      ) {
        return state;
      }

      const skipsUnansweredQuestion =
        action.index > state.currentQuestionIndex &&
        QUESTION_IDS.slice(0, action.index).some(
          (id) => !isLearningStyle(state.answers[id]),
        );

      return skipsUnansweredQuestion
        ? state
        : { ...state, currentQuestionIndex: action.index };
    }
    case "submit-participant": {
      if (!isQuizComplete(state.answers)) return state;

      const validation = validateParticipant(action.participant);
      return validation.valid
        ? { ...state, participant: validation.data }
        : state;
    }
    case "restart":
      return createInitialQuizState();
  }
}
