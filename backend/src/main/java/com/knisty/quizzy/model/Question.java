package com.knisty.quizzy.model;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.sql.Timestamp;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.Map;

@Getter
@AllArgsConstructor
public class Question {
    private String questionText;
    private Answer correctAnswer;
    private List<Choice> choices;
    private Map<String, Answer> playersAnswer;

    public void addPlayerAnswer(String playerId, Answer answer) {
        if(getPlayerAnswer(playerId) != null)
            return;

        playersAnswer.put(playerId, answer);
        incrementVotes(answer.getAnswerIndex());
    }

    public boolean isPlayerCorrect(String playerId) {
        return correctAnswer.equals(getPlayerAnswer(playerId));
    }

    public Answer getPlayerAnswer(String playerId) {
        return playersAnswer.getOrDefault(playerId, null);
    }

    public int getPlayerFastSubmissionBonus(String playerId){
        if(!playersAnswer.containsKey(playerId))
            return 0;

        Timestamp submissionTime = playersAnswer.get(playerId).getSubmissionTime();
        return Math.toIntExact(Duration.between(submissionTime.toInstant(), Instant.now()).getSeconds());
    }

    private void incrementVotes(Integer choiceIndex){
        choices.get(choiceIndex).incrementVote();
    }
}
