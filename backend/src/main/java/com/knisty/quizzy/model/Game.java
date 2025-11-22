package com.knisty.quizzy.model;

import com.knisty.quizzy.model.DTO.GameStateDTO;
import com.knisty.quizzy.model.enums.GameStatus;
import com.knisty.quizzy.service.WSBroadcastingService;
import lombok.Getter;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.sql.Timestamp;
import java.time.Instant;
import java.util.*;

@Getter
public class Game {
    private final String id;
    private GameStatus gameStatus;
    private final WSBroadcastingService wsBroadcastingService;
    private final Map<String, Player> players;
    private final List<Round> gameRounds;
    private Iterator<Round> gameRoundIterator;
    private int currentRoundNumber = 0;

    public Game(String id, WSBroadcastingService WSBroadcastingService) {
        this.id = id;
        this.wsBroadcastingService = WSBroadcastingService;
        players = new HashMap<>();
        gameRounds = new ArrayList<>();
        gameStatus = GameStatus.NOT_STARTED;
        gameRoundIterator = null;
    }

    public String addPlayer(Player player){
        players.putIfAbsent(player.getId(), player);
        wsBroadcastingService.sendGameState(this);
        return player.getId();
    }

    public int addRounds(MultipartFile file) throws IOException {
        List<Round> roundList = Round.extractRoundsFromCSV(file, wsBroadcastingService);
        gameRounds.addAll(roundList);
        wsBroadcastingService.sendGameState(this);
        return roundList.size();
    }

    public void addPlayerAnswer(String playerId, Integer answerInd){
        //TODO: throw exception if the playerId is not found
        Round round = getCurrentRound();
        Timestamp submissionTime = Timestamp.from(Instant.now());
        round.addPlayerAnswer(playerId, new Answer(answerInd, submissionTime));
    }

    public void start() throws InterruptedException {
        gameStatus = GameStatus.RUNNING;
        gameRoundIterator = gameRounds.iterator();
        currentRoundNumber = 0;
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
        gameRoundIterator = null;
    }

    public GameStateDTO getGameState() {
        return GameStateDTO.builder()
                .totalRounds(gameRounds.size())
                .currentRoundNumber(currentRoundNumber)
                .numberOfPlayers(players.size())
                .build();
    }

    private Round getCurrentRound(){
        return gameRounds.get(currentRoundNumber - 1);
    }

    private void run() throws InterruptedException {
        while(getGameStatus().equals(GameStatus.RUNNING)){
            if(!gameRoundIterator.hasNext()){
                end();
                break;
            }
            currentRoundNumber++;
            wsBroadcastingService.sendGameState(this);
            Round round = gameRoundIterator.next();
            round.start(id);
            Thread.sleep(round.getTimeLimit() * 1000L);
            round.end(id, players);
            Thread.sleep(5000L);
        }
        sortAndBroadcastLeaderboard();
    }

    private void sortAndBroadcastLeaderboard(){
        // Create a sorted list of players by score (descending)
        List<Player> sortedPlayers = players.values().stream()
                .sorted(Comparator.comparingDouble(Player::getScore).reversed())
                .toList();

        // Broadcast leaderboard
        wsBroadcastingService.broadcastLeaderboard(id, sortedPlayers);
    }
}
