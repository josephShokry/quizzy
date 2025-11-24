package com.knisty.quizzy.service;

import com.knisty.quizzy.model.DTO.FeedbackDTO;
import com.knisty.quizzy.model.Game;
import com.knisty.quizzy.model.Player;
import com.knisty.quizzy.model.Round;
import lombok.RequiredArgsConstructor;

import java.util.List;

@RequiredArgsConstructor
public class WSRoomService {
    private final String roomId;
    private final WSBroadcastingService wsBroadcastingService;

    public void sendFeedback(String playerId, FeedbackDTO feedbackDTO){
        String FEEDBACK_WS_PATH = "/game/%s/feedback";
        wsBroadcastingService.sendToPlayer(playerId, String.format(FEEDBACK_WS_PATH, roomId), feedbackDTO);
    }

    public void broadcastLeaderboard(List<Player> sortedPlayers){
        String LEADERBOARD_WS_PATH = "/topic/game/%s/leaderboard";
        wsBroadcastingService.broadcastObject(String.format(LEADERBOARD_WS_PATH, roomId), sortedPlayers);
    }

    public void sendGameState(Game game){
        String GAME_STATE_WS_PATH = "/admin/game/%s/state";
        wsBroadcastingService.broadcastObject(String.format(GAME_STATE_WS_PATH, roomId), game.getGameState());
    }

    public void broadcastRound(Round currentRound){
        String ROUNDS_WS_PATH = "/topic/game/%s/questions";
        wsBroadcastingService.broadcastObject(String.format(ROUNDS_WS_PATH, roomId), currentRound);
    }
}
