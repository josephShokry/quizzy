package com.knisty.quizzy.model;

import com.knisty.quizzy.exceptions.PlayerAlreadyExists;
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
    private GameStatus gameStatus;
    private final WSBroadcastingService wsBroadcastingService;
    private final Map<String, Player> players;
    private final List<Round> gameRounds;
    private Iterator<Round> gameRoundIterator;


    public Game(WSBroadcastingService WSBroadcastingService) {
        this.wsBroadcastingService = WSBroadcastingService;
        players = new HashMap<>();
        gameRounds = new ArrayList<>();
        gameStatus = GameStatus.NOT_STARTED;
        gameRoundIterator = null;
    }

    public String addPlayer(Player player){
        if(players.containsKey(player.getId()))
            throw new PlayerAlreadyExists();

        players.put(player.getId(), player);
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
        //TODO: throw exception if the playerId is not found
        //TODO: dis-allow the user to submit an answer if he already answered this round
        // I think the round should has setAnswer(playerId, answerInd, submissionTime) and it has a state of the players answers
        Player player = players.get(playerId);
        player.setLastAnswer(new Answer(answerInd, submissionTime));
    }

    public void start() throws InterruptedException {
        gameStatus = GameStatus.RUNNING;
        gameRoundIterator = gameRounds.iterator();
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

    private void run() throws InterruptedException {
        while(getGameStatus().equals(GameStatus.RUNNING)){
            if(!gameRoundIterator.hasNext()){
                end();
                break;
            }
            Round round = gameRoundIterator.next();
            round.start();
            Thread.sleep(round.getTime() * 1000L);
            round.end(players);
            Thread.sleep(5000L);
        }
    }

    private Round recordToRound(List<String> record){
        // question, 1c, 2c, 3c, 4c, correct c, time, +p, -p
        Question question = new Question(record.get(0), List.of(record.get(1), record.get(2), record.get(3), record.get(4)), new Answer(Integer.parseInt(record.get(5))));
        return Round.builder()
                .question(question)
                .time(Integer.parseInt(record.get(6)))
                .correctValue(Integer.parseInt(record.get(7)))
                .wrongValue(Integer.parseInt(record.get(8)))
                .wsBroadcastingService(wsBroadcastingService)
                .build();

    }
}

