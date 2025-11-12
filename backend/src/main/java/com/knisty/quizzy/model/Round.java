package com.knisty.quizzy.model;

import com.knisty.quizzy.service.WSBroadcastingService;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.sql.Timestamp;
import java.time.Duration;
import java.time.Instant;
import java.util.Collection;
import java.util.Comparator;
import java.util.List;
import java.util.Map;

@Builder
@Getter
@AllArgsConstructor
public class Round {
    private Question question;
    private int time;
    private int correctValue;
    private int wrongValue;
    private final WSBroadcastingService wsBroadcastingService;

    public void start() {
        wsBroadcastingService.broadcastRound(this); //TODO: use object mapper or map struct to send a DTO instead of POJO
    }

    public void end(Map<String, Player> playersMap) {
        // Update scores and send feedback
        updateRoundScoresAndSendFeedback(playersMap.values());

        // Create a sorted list of players by score (descending)
        List<Player> sortedPlayers = playersMap.values().stream()
                .sorted(Comparator.comparingDouble(Player::getScore).reversed())
                .toList();

        // Broadcast leaderboard
        wsBroadcastingService.broadcastLeaderboard(sortedPlayers);
    }

    private void updateRoundScoresAndSendFeedback(Collection<Player> playerList){
        playerList.forEach((player -> {
            boolean isCorrectAnswer = this.isCorrectAnswer(player.getLastAnswer());
            updatePlayerScore(player, isCorrectAnswer);
            wsBroadcastingService.sendFeedback(player.getId(), isCorrectAnswer);
            player.setLastAnswer(null);
        }));
    }

    private void updatePlayerScore(Player player, Boolean isCorrect) {
        Answer playerAnswer = player.getLastAnswer();
        int score = (isCorrect)
                ? getCorrectScore(playerAnswer.getSubmissionTime())
                : -wrongValue;

        player.updateScore(score);
    }

    private int getCorrectScore(Timestamp submissionTime) {
        int secondsTaken = Math.toIntExact(Duration.between(submissionTime.toInstant(), Instant.now()).getSeconds());
        return correctValue + secondsTaken; // Reward faster answers
    }

    private boolean isCorrectAnswer(Answer playerAnswer) {
        return question.isCorrectAnswer(playerAnswer);
    }
}

/*
TODO: refactor areas:
 - exceptions
 - DTOs
 - admin (commands, upload csv)

 */
