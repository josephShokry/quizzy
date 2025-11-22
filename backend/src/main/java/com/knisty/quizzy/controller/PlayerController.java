package com.knisty.quizzy.controller;

import com.knisty.quizzy.model.DTO.AnswerDTO;
import com.knisty.quizzy.model.DTO.PlayerDTO;
import com.knisty.quizzy.model.Game;
import com.knisty.quizzy.model.Player;
import com.knisty.quizzy.service.GameManager;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("api/player")
public class PlayerController {
    private final GameManager gameManager;

    @PostMapping("{roomId}/register")
    public ResponseEntity<String> addPlayer(@PathVariable String roomId, @RequestBody PlayerDTO playerDTO){
        Player player = new Player(playerDTO.id, playerDTO.name, playerDTO.avatar);
        Game game = gameManager.getGame(roomId);
        game.addPlayer(player);
        return ResponseEntity.ok(player.getId());
    }

    @MessageMapping("{roomId}/answer")  // client sends to /app/{roomId}/answer
    public void answer(@DestinationVariable String roomId, AnswerDTO answerDTO){
        Game game = gameManager.getGame(roomId);
        game.addPlayerAnswer(answerDTO.playerId, answerDTO.answerIndex);
    }
}
