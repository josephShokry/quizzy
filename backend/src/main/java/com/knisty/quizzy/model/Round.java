package com.knisty.quizzy.model;

import com.knisty.quizzy.model.DTO.FeedbackDTO;
import com.knisty.quizzy.service.WSBroadcastingService;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.*;
import java.util.stream.Stream;

@Builder
@Getter
@AllArgsConstructor
public class Round {
    private Question question;
    private int timeLimit;
    private int correctValue;
    private int wrongValue;
    private final WSBroadcastingService wsBroadcastingService;

    public void start(String gameId) {
        wsBroadcastingService.broadcastRound(gameId,this); //TODO: use object mapper or map struct to send a DTO instead of POJO
    }

    public void end(String gameId, Map<String, Player> playersMap) {
        // Update scores and send feedback
        updateRoundScoresAndSendFeedback(gameId, playersMap.values());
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
        List<Choice> choices = Stream.of(fields[1], fields[2], fields[3], fields[4])
                .map(Choice::new)
                .toList();

        Question question = new Question(
                fields[0],
                new Answer(Integer.parseInt(fields[5])),
                choices,
                new HashMap<>()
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

    private void updateRoundScoresAndSendFeedback(String gameId, Collection<Player> playerList){
        FeedbackDTO feedbackDTO = new FeedbackDTO(
                question.getCorrectAnswer().getAnswerIndex(), null, question.getChoices());

        for(Player player: playerList) {
            if (question.isPlayerCorrect(player.getId())) {
                player.updateScore(correctValue + question.getPlayerFastSubmissionBonus(player.getId()));
            }
            else {
                player.updateScore(-wrongValue);
            }
            Answer playerAnswer = question.getPlayerAnswer(player.getId());
            feedbackDTO.playerAnswerIndex = (playerAnswer != null) ? playerAnswer.getAnswerIndex() : null;
            wsBroadcastingService.sendFeedback(gameId, player.getId(), feedbackDTO);
        }
    }

    public void addPlayerAnswer(String playerId, Answer answer) {
        question.addPlayerAnswer(playerId, answer);
    }
}

/*
TODO: refactor areas:
 - exceptions
 - DTOs
 - admin (commands, upload csv)

 */
