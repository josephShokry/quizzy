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
    private String avatar;

    public void updateScore(double value){
        score += value;
    }
}
