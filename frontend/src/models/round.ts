import type { Question } from "./question";

export interface Round {
    timeLimit: number;
    question: Question;
}