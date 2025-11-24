package com.knisty.quizzy.controller.player;

import com.knisty.quizzy.model.DTO.AnswerDTO;
import com.knisty.quizzy.model.DTO.PlayerDTO;
import com.knisty.quizzy.model.Game;
import com.knisty.quizzy.model.Player;
import com.knisty.quizzy.model.Room;
import com.knisty.quizzy.service.RoomManager;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("api/player")
public class PlayerController {
    private final RoomManager roomManager;

    @PostMapping("/room/{roomId}/register")
    public ResponseEntity<String> addPlayer(@PathVariable String roomId, @RequestBody PlayerDTO playerDTO){
        Player player = new Player(playerDTO.id, playerDTO.name, playerDTO.avatar);
        Room room = roomManager.getRoom(roomId);
        room.addPlayer(player);
        return ResponseEntity.ok(player.getId());
    }

    @MessageMapping("room/{roomId}/answer")  // client sends to /app/{roomId}/answer
    public void answer(@DestinationVariable String roomId, AnswerDTO answerDTO){
        Game game = roomManager.getRoom(roomId).getGame();
        game.addPlayerAnswer(answerDTO.playerId, answerDTO.answerIndex);
    }
}
