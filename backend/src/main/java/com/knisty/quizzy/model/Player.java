package com.knisty.quizzy.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
@AllArgsConstructor
public class Player {
    private String id;
    private String name;
    private double score;
    private Answer lastAnswer;
    private String avatar;

    public void updateScore(double value){
        score += value;
    }

    public void setLastAnswerIfNotAnswered(Answer answer){
        if(lastAnswer != null) return;
        lastAnswer = answer;
    }
}
