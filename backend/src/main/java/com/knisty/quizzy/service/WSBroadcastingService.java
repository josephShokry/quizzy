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

    public void broadcastObject(String topic, Object object) {
        template.convertAndSend(topic, object);
    }

    // Send private message to a single player (via /user/{id}/<topic>)
    public void sendToPlayer(String playerId, String topic, Object object){
        template.convertAndSendToUser(playerId, topic, object);
    }
}

