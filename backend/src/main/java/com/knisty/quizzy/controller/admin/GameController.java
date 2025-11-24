package com.knisty.quizzy.controller.admin;

import com.knisty.quizzy.model.Game;
import com.knisty.quizzy.model.Room;
import com.knisty.quizzy.model.enums.GameStatus;
import com.knisty.quizzy.service.RoomManager;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.FileNotFoundException;
import java.io.IOException;

@RestController
@AllArgsConstructor
@RequestMapping("api/admin/game")
public class GameController {
    private final RoomManager roomManager;

    @PostMapping("/{roomId}/upload-questions")
    public ResponseEntity<Integer> uploadCSV(@PathVariable String roomId,
                                             @RequestParam("file") MultipartFile file){

        try {
            Game game = roomManager.getGame(roomId);
            int addedRoundsNumber = game.addRounds(file);
            return ResponseEntity.ok(addedRoundsNumber);
        } catch (FileNotFoundException e) {
            throw new RuntimeException(e);
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    @GetMapping("/{roomId}/status")
    public ResponseEntity<GameStatus> gameStatus(@PathVariable String roomId){
        Game game = roomManager.getGame(roomId);
        return ResponseEntity.ok(game.getGameStatus());
    }

    @PostMapping("/{roomId}/start")
    public ResponseEntity<Boolean> startGame(@PathVariable String roomId) {
        Room room = roomManager.getRoom(roomId);
        new Thread(() -> {
            try {
                room.startGame();
            } catch (Exception e) {
                e.printStackTrace();
            }
        }).start();

        return ResponseEntity.ok(true);
    }

    @PostMapping("/{roomId}/pause")
    public ResponseEntity<Boolean> pauseGame(@PathVariable String roomId){
        Game game = roomManager.getGame(roomId);
        game.pause();
        return ResponseEntity.ok(true);
    }

    @PostMapping("/{roomId}/resume")
    public ResponseEntity<Boolean> resumeGame(@PathVariable String roomId) throws InterruptedException {
        Game game = roomManager.getGame(roomId);
        game.resume();
        return ResponseEntity.ok(true);
    }

    @PostMapping("/{roomId}/end")
    public ResponseEntity<Boolean> endGame(@PathVariable String roomId){
        Game game = roomManager.getGame(roomId);
        game.end();
        return ResponseEntity.ok(true);
    }

    @GetMapping("/health-check")
    public String healthCheck(){
        return "Running";
    }
}
