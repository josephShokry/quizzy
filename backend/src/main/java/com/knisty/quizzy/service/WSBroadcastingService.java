package com.knisty.quizzy.service;

import lombok.AllArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class WSBroadcastingService {
    private final SimpMessagingTemplate template;

    public void broadcastObject(String topic, Object object) {
        template.convertAndSend(topic, object);
    }

    // Send private message to a single player (via /user/{id}/<topic>)
    public void sendToPlayer(Integer playerId, String topic, Object object){
        template.convertAndSendToUser(playerId.toString(), topic, object);
    }
}

