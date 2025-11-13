package com.knisty.quizzy.model;

import com.knisty.quizzy.service.WSBroadcastingService;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.sql.Timestamp;
import java.time.Duration;
import java.time.Instant;
import java.util.*;

@Builder
@Getter
@AllArgsConstructor
public class Round {
    private Question question;
    private int timeLimit;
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

    public static List<Round> extractRoundsFromCSV(MultipartFile file,
                                                   WSBroadcastingService wsBroadcastingService) throws IOException {

        try (BufferedReader reader = new BufferedReader(new InputStreamReader(file.getInputStream()))) {
            return reader.lines()
                    .skip(1) // skip header
                    .map(line -> line.split(","))
                    .filter(fields -> fields.length >= 9)
                    .map(fields -> recordToRound(fields, wsBroadcastingService))
                    .toList();
        }
    }

    private static Round recordToRound(String[] fields, WSBroadcastingService wsBroadcastingService) {
        Question question = new Question(
                fields[0],
                List.of(fields[1], fields[2], fields[3], fields[4]),
                new Answer(Integer.parseInt(fields[5]))
        );

        return Round.builder()
                .question(question)
                .timeLimit(parseIntSafe(fields[6]))
                .correctValue(parseIntSafe(fields[7]))
                .wrongValue(parseIntSafe(fields[8]))
                .wsBroadcastingService(wsBroadcastingService)
                .build();
    }

    private static int parseIntSafe(String s) {
        try {
            return Integer.parseInt(s.trim());
        } catch (NumberFormatException e) {
            return 0;
        }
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
