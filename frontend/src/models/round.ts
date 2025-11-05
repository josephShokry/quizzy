import type { Question } from "./question";

export interface Round {
    timeLimit: number;
    questions: Question;
}