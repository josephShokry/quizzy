package com.knisty.quizzy.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
@AllArgsConstructor
public class Player {
    private Integer id;
    private String name;
    private double score;

    public void updateScore(double value){
        score += value;
    }
}
