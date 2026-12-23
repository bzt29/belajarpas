"use client";

import { createContext, useContext, useReducer, type ReactNode } from "react";
import { createInitialQuizState, quizReducer } from "./reducer";
import type {
  LearningStyle,
  Participant,
  QuestionId,
  QuizState,
} from "./types";

type QuizContextValue = {
  state: QuizState;
  answerQuestion: (questionId: QuestionId, style: LearningStyle) => void;
  setQuestionIndex: (index: number) => void;
  submitParticipant: (participant: Participant) => void;
  restart: () => void;
};

const QuizContext = createContext<QuizContextValue | null>(null);

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    quizReducer,
    undefined,
    createInitialQuizState,
  );

  return (
    <QuizContext.Provider
      value={{
        state,
        answerQuestion: (questionId, style) =>
          dispatch({ type: "answer", questionId, style }),
        setQuestionIndex: (index) => dispatch({ type: "go-to-question", index }),
        submitParticipant: (participant) =>
          dispatch({ type: "submit-participant", participant }),
        restart: () => dispatch({ type: "restart" }),
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz(): QuizContextValue {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("useQuiz harus digunakan di dalam QuizProvider.");
  }
  return context;
}
