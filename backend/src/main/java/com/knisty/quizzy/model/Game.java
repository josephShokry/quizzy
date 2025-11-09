package com.knisty.quizzy.model;

import com.knisty.quizzy.model.enums.GameStatus;
import com.knisty.quizzy.service.WSBroadcastingService;
import lombok.Getter;
import org.springframework.stereotype.Component;

import java.io.File;
import java.io.FileNotFoundException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

@Getter
@Component
public class Game {
    private int currentRoundIndex;
    private GameStatus gameStatus;
    private final WSBroadcastingService WSBroadcastingService;
    private final List<Player> players;
    private final List<Integer> currentAnswers;
    private final List<Timestamp> submissionTimestamps;
    private final List<Round> gameRounds;

    public Game(WSBroadcastingService WSBroadcastingService) {
        this.WSBroadcastingService = WSBroadcastingService;
        players = new ArrayList<>();
        currentAnswers = new ArrayList<>();
        submissionTimestamps = new ArrayList<>();
        gameRounds = new ArrayList<>();
        currentRoundIndex = 0;
        gameStatus = GameStatus.NOT_STARTED;
    }

    public int addPlayer(Player player){
        player.setId(players.size());
        players.add(player);
        currentAnswers.add(-1);
        submissionTimestamps.add(null);
        return player.getId();
    }

    public void addRound(Round round){
        gameRounds.add(round);
    }

    public int addRounds(String csvPath) throws FileNotFoundException {
        int numberOfInsertedRounds = 0;
        try (Scanner scanner = new Scanner(new File(csvPath))) {
            boolean isHeader = true;
            while (scanner.hasNextLine()) {
                List<String> record = getRecordFromLine(scanner.nextLine());
                if(isHeader){
                    isHeader = false;
                    continue;
                }
                addRound(recordToRound(record));
                numberOfInsertedRounds++;
            }
        }
        return numberOfInsertedRounds;
    }

    public void addAnswer(Integer playerId, Integer answerInd, Timestamp submissionTime){
        if(currentAnswers.get(playerId) != -1) return; // player already answered this question
        currentAnswers.set(playerId, answerInd);
        submissionTimestamps.set(playerId, submissionTime);
    }

    public void start() throws InterruptedException {
        gameStatus = GameStatus.RUNNING;
        currentRoundIndex = 0;
        run();
    }

    public void pause(){
        gameStatus = GameStatus.STOPPED;
    }

    public void resume() throws InterruptedException {
        gameStatus = GameStatus.RUNNING;
        run();
    }

    public void end(){
        gameStatus = GameStatus.ENDED;
    }

    private void run() throws InterruptedException {
        int i = 0;
        while(getGameStatus().equals(GameStatus.RUNNING)){
            if(!hasNextRound()){
                end();
                break;
            }
            System.out.println(i++);
            Round currentRound = getNextRoundAndIncrementCurrentIndex();
            WSBroadcastingService.broadcastObject("/topic/questions", currentRound);
            Thread.sleep(currentRound.getTime() * 1000L);
            // update scores
            // send to the player is his answer is correct or not
            updateRoundScoresAndSendFeedback(currentRound);
            players.sort(Comparator.comparingDouble(Player::getScore).reversed());
            WSBroadcastingService.broadcastObject("/topic/leaderboard", players);
            Thread.sleep(5000L);
        }
    }

    private void updateRoundScoresAndSendFeedback(Round round){
        for(int i = 0;i<players.size();i++){
            Player player = players.get(i);
            round.updatePlayerScore(player, currentAnswers.get(player.getId()),
                    submissionTimestamps.get(player.getId()));

            sendIsCorrectToPlayers(i, round.isCorrectAnswer(currentAnswers.get(i)));
            currentAnswers.set(i, -1);
        }
    }

    private void sendIsCorrectToPlayers(Integer playerId, boolean isCorrect){
        WSBroadcastingService.sendToPlayer(playerId, "/feedback", isCorrect);
    }

    private List<String> getRecordFromLine(String line) {
        List<String> values = new ArrayList<String>();
        try (Scanner rowScanner = new Scanner(line)) {
            rowScanner.useDelimiter(",");
            while (rowScanner.hasNext()) {
                values.add(rowScanner.next());
            }
        }
        return values;
    }

    private Round recordToRound(List<String> record){
        // question, 1c, 2c, 3c, 4c, correct c, time, +p, -p
        Question question = new Question(record.get(0), List.of(record.get(1), record.get(2), record.get(3), record.get(4)), Integer.parseInt(record.get(5)));
        return new Round(question, Integer.parseInt(record.get(6)), Integer.parseInt(record.get(7)), Integer.parseInt(record.get(7)));
    }

    private boolean hasNextRound(){
        return (currentRoundIndex < gameRounds.size());
    }

    private Round getNextRoundAndIncrementCurrentIndex(){
        return gameRounds.get(currentRoundIndex++);
    }
}

