export type Phase = "landing" | "quiz" | "result";

export interface AnswerRecord {
  questionId: number;
  selectedOption: string;
  isCorrect: boolean;
}
