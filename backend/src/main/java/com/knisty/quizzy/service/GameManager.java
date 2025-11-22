package com.knisty.quizzy.service;

import com.knisty.quizzy.exceptions.GameNotFound;
import com.knisty.quizzy.model.Game;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Random;

@Service
public class GameManager {
    private final Map<String, Game> activeGamesMap = new HashMap<>();
    private final WSBroadcastingService wsBroadcastingService;
    private final Random random = new Random();

    public GameManager(WSBroadcastingService wsBroadcastingService) {
        this.wsBroadcastingService = wsBroadcastingService;
    }

    public Game createGame() {
        String randomId;
        do {
            randomId = generateUniqueId();
        } while(activeGamesMap.containsKey(randomId));

        activeGamesMap.put(randomId, new Game(randomId, wsBroadcastingService));
        return activeGamesMap.get(randomId);
    }

    public Game getGame(String gameId) {
        if(!activeGamesMap.containsKey(gameId))
            throw new GameNotFound("game not found");

        return activeGamesMap.get(gameId);
    }

    private String generateUniqueId() {
        return String.format("%04d", random.nextInt(10000));
    }

    public void removeGame(String id) {
        activeGamesMap.remove(id);
    }
}
