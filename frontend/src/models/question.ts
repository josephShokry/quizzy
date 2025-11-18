export interface Question {
    questionText: string;
    choices: Choice[];
}

export interface Choice {
    choiceText: string;
    votes: number;
}