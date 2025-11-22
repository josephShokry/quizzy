package com.knisty.quizzy.controller;

import com.knisty.quizzy.model.DTO.AnswerDTO;
import com.knisty.quizzy.model.DTO.PlayerDTO;
import com.knisty.quizzy.model.Game;
import com.knisty.quizzy.model.Player;
import com.knisty.quizzy.service.GameManager;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@AllArgsConstructor
@RequestMapping("api/player")
public class PlayerController {
    private final Game game = new Game("dummy", null); //TODO: need to change this latter to game manager

    @PostMapping("/register")
    public ResponseEntity<String> addPlayer(@RequestBody PlayerDTO playerDTO){
        Player player = new Player(playerDTO.id, playerDTO.name, playerDTO.avatar);
        game.addPlayer(player);
        return ResponseEntity.ok(player.getId());
    }

    @MessageMapping("/answer")  // client sends to /app/answer
    public void answer(AnswerDTO answerDTO){
        game.addPlayerAnswer(answerDTO.playerId, answerDTO.answerIndex);
    }
}
