package com.knisty.quizzy.service;

import com.knisty.quizzy.model.DTO.FeedbackDTO;
import com.knisty.quizzy.model.Game;
import com.knisty.quizzy.model.Player;
import com.knisty.quizzy.model.Round;
import lombok.AllArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class WSBroadcastingService {
    private final SimpMessagingTemplate template;
    private static String FEEDBACK_WS_PATH = "/feedback";
    private static String LEADERBOARD_WS_PATH = "/topic/leaderboard";
    private static String ROUNDS_WS_PATH = "/topic/questions";
    private static String GAME_STATE_WS_PATH = "/admin/game/%s/state";

    public void sendFeedback(String playerId, FeedbackDTO feedbackDTO){
        sendToPlayer(playerId, FEEDBACK_WS_PATH, feedbackDTO);
    }

    public void broadcastLeaderboard(List<Player> sortedPlayers){
        broadcastObject(LEADERBOARD_WS_PATH, sortedPlayers);
    }

    public void sendGameState(Game game){
        broadcastObject(String.format(GAME_STATE_WS_PATH, game.getId()), game.getGameState());
    }

    public void broadcastRound(Round currentRound){
        broadcastObject(ROUNDS_WS_PATH, currentRound);
    }

    private void broadcastObject(String topic, Object object) {
        template.convertAndSend(topic, object);
    }

    // Send private message to a single player (via /user/{id}/<topic>)
    private void sendToPlayer(String playerId, String topic, Object object){
        template.convertAndSendToUser(playerId, topic, object);
    }
}

