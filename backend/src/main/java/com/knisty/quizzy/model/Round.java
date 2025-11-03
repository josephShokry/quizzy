package com.knisty.quizzy.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Builder
@Getter
@AllArgsConstructor
public class Round {
    private Question question;
    private int time;
    private double correctValue;
    private double wrongValue;

    public void updatePlayerScore(Player player, int playerAnswerIndex, double remainingTime){
        player.updateScore(
                isCorrectAnswer(playerAnswerIndex) ?
                        getCorrectScore(remainingTime) : -1 * wrongValue);
    }

    public double getCorrectScore(double remainingTime){
        return correctValue + remainingTime / 3;
    }

    public boolean isCorrectAnswer(Integer playerAnswerIndex) {
        return question.isCorrectAnswer(playerAnswerIndex);
    }
}
