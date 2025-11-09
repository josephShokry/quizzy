package com.knisty.quizzy.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.sql.Timestamp;
import java.time.Duration;
import java.time.Instant;
import java.time.temporal.Temporal;

@Builder
@Getter
@AllArgsConstructor
public class Round {
    private Question question;
    private int time;
    private int correctValue;
    private int wrongValue;

    public void updatePlayerScore(Player player, int playerAnswerIndex, Timestamp submissionTime){
        player.updateScore(
                isCorrectAnswer(playerAnswerIndex) ?
                        getCorrectScore(submissionTime) : -1 * wrongValue);
    }

    public double getCorrectScore(Timestamp submissionTime) {
        long secondsTaken = Duration.between(submissionTime.toInstant(), Instant.now()).getSeconds();
        return correctValue + secondsTaken; // Reward faster answers
    }

    public boolean isCorrectAnswer(Integer playerAnswerIndex) {
        return question.isCorrectAnswer(playerAnswerIndex);
    }
}
