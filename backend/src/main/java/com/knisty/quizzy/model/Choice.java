package com.knisty.quizzy.model;

import lombok.Getter;

@Getter
public class Choice {
    private final String choiceText;
    private Integer votes;

    public Choice(String choiceText){
        this.choiceText = choiceText;
        this.votes = 0;
    }

    public void incrementVote(){
        votes++;
    }
}
