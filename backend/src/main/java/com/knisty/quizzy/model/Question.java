package com.knisty.quizzy.model;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class Question {
    private String questionText;
    private List<String> choices;
    private Answer correctAnswer;


    public boolean isCorrectAnswer(Answer playerAnswer) {
        return correctAnswer.equals(playerAnswer);
    }
}
