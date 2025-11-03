package com.knisty.quizzy.model;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class Question {
    private String questionText;
    private List<String> choices;
    private int correctChoiceIndex;


    public boolean isCorrectAnswer(int playerAnswerIndex) {
        return playerAnswerIndex == correctChoiceIndex;
    }
}
