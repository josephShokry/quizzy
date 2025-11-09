import type { Question } from "./question";

export interface Round {
    time: number;//it is better to be timeLimit
    question: Question;
}