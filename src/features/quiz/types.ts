export const LEARNING_STYLES = ["visual", "auditori", "kinestetik"] as const;

export type LearningStyle = (typeof LEARNING_STYLES)[number];

export const QUESTION_IDS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

export type QuestionId = (typeof QUESTION_IDS)[number];

export type QuizOption = {
  label: string;
  style: LearningStyle;
};

export type QuizQuestion = {
  id: QuestionId;
  prompt: string;
  options: readonly [QuizOption, QuizOption, QuizOption];
};

export type Answers = Partial<Record<QuestionId, LearningStyle>>;

export type Participant = {
  name: string;
  email: string;
};

export type QuizResult = {
  scores: Record<LearningStyle, number>;
  primaryStyle: LearningStyle;
  tiedStyles: LearningStyle[];
};

export type QuizState = {
  answers: Answers;
  currentQuestionIndex: number;
  participant: Participant | null;
};

export type LearningStyleDetail = {
  label: string;
  description: string;
  tips: readonly [string, string, string];
};

export type ParticipantFieldErrors = Partial<Record<keyof Participant, string>>;

export type ParticipantValidationResult =
  | { valid: true; data: Participant }
  | { valid: false; errors: ParticipantFieldErrors };
