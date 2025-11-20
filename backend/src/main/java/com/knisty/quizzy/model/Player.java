package com.knisty.quizzy.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class Player {
    private String id;
    private String name;
    private double score;
    private String avatar;

    public Player(String id, String name, String avatar) {
        this.id = id;
        this.name = name;
        this.avatar = avatar;
    }

    public void updateScore(double value){
        score += value;
    }
}
