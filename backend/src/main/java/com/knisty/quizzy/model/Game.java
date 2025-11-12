package com.knisty.quizzy.model;

import com.knisty.quizzy.model.enums.GameStatus;
import com.knisty.quizzy.service.WSBroadcastingService;
import lombok.Getter;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.*;
import java.sql.Timestamp;
import java.util.*;

@Getter
@Component
public class Game {
    private int currentRoundIndex;
    private GameStatus gameStatus;
    private final WSBroadcastingService WSBroadcastingService;
    private final Map<String, Player> players;
    private final Map<String, Integer> currentAnswers;
    private final Map<String, Timestamp> submissionTimestamps;
    private final List<Round> gameRounds;

    public Game(WSBroadcastingService WSBroadcastingService) {
        this.WSBroadcastingService = WSBroadcastingService;
        players = new HashMap<>();
        currentAnswers = new HashMap<>();
        submissionTimestamps = new HashMap<>();
        gameRounds = new ArrayList<>();
        currentRoundIndex = 0;
        gameStatus = GameStatus.NOT_STARTED;
    }

    public String addPlayer(Player player){
        players.putIfAbsent(player.getId(), player);
        currentAnswers.put(player.getId(), -1);
        submissionTimestamps.put(player.getId(), null);
        return player.getId();
    }

    public void addRound(Round round){
        gameRounds.add(round);
    }

    public int addRounds(MultipartFile file) throws IOException {
        int numberOfInsertedRounds = 0;
        List<String> lines = new BufferedReader(new InputStreamReader(file.getInputStream())).lines().toList();
        for(int i = 1;i<lines.size();i++){
            addRound(recordToRound(Arrays.asList(lines.get(i).split(","))));
            numberOfInsertedRounds++;
        }
        return numberOfInsertedRounds;
    }

    public void addAnswer(String playerId, Integer answerInd, Timestamp submissionTime){
        if(currentAnswers.getOrDefault(playerId, -1) != -1) return; // player already answered this question
        currentAnswers.put(playerId, answerInd);
        submissionTimestamps.put(playerId, submissionTime);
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
            List<Player> sortedPlayers = new ArrayList<>(players.values());
            sortedPlayers.sort(Comparator.comparingDouble(Player::getScore).reversed());
            WSBroadcastingService.broadcastObject("/topic/leaderboard", sortedPlayers);
            Thread.sleep(5000L);
        }
    }

    private void updateRoundScoresAndSendFeedback(Round round){
        for(String playerId : players.keySet()){
            Player player = players.get(playerId);
            round.updatePlayerScore(player, currentAnswers.get(playerId),
                    submissionTimestamps.get(playerId));

            sendIsCorrectToPlayers(playerId, round.isCorrectAnswer(currentAnswers.get(playerId)));
            currentAnswers.put(playerId, -1);
        }
    }

    private void sendIsCorrectToPlayers(String playerId, boolean isCorrect){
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
        return new Round(question, Integer.parseInt(record.get(6)), Integer.parseInt(record.get(7)), Integer.parseInt(record.get(8)));
    }

    private boolean hasNextRound(){
        return (currentRoundIndex < gameRounds.size());
    }

    private Round getNextRoundAndIncrementCurrentIndex(){
        return gameRounds.get(currentRoundIndex++);
    }
}

