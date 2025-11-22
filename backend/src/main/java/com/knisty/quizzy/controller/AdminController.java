package com.knisty.quizzy.controller;

import com.knisty.quizzy.model.Game;
import com.knisty.quizzy.model.enums.GameStatus;
import com.knisty.quizzy.service.GameManager;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.FileNotFoundException;
import java.io.IOException;

@RestController
@AllArgsConstructor
@RequestMapping("api/admin")
public class AdminController {
    private final GameManager gameManager;

    @PostMapping("/game/{id}/upload-questions")
    public ResponseEntity<Integer> uploadCSV(@PathVariable String id,
                                             @RequestParam("file") MultipartFile file){

        try {
            Game game = gameManager.getGame(id);
            int addedRoundsNumber = game.addRounds(file);
            return ResponseEntity.ok(addedRoundsNumber);
        } catch (FileNotFoundException e) {
            throw new RuntimeException(e);
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    @PostMapping("/game")
    public ResponseEntity<String> createRoom(){
        Game game = gameManager.createGame();
        return ResponseEntity.ok(game.getId());
    }

    @PostMapping("/game/{id}/close-room")
    public ResponseEntity<Boolean> closeRoom(@PathVariable String id) {
        gameManager.removeGame(id);
        return ResponseEntity.ok(true);
    }

    @GetMapping("/game/{id}/status")
    public ResponseEntity<GameStatus> gameStatus(@PathVariable String id){
        Game game = gameManager.getGame(id);
        return ResponseEntity.ok(game.getGameStatus());
    }

    @PostMapping("/game/{id}/start")
    public ResponseEntity<Boolean> startGame(@PathVariable String id) throws InterruptedException {
        Game game = gameManager.getGame(id);
        new Thread(() -> {
            try {
                game.start();
            } catch (Exception e) {
                e.printStackTrace();
            }
        }).start();

        return ResponseEntity.ok(true);
    }

    @PostMapping("/game/{id}/pause")
    public ResponseEntity<Boolean> pauseGame(@PathVariable String id){
        Game game = gameManager.getGame(id);
        game.pause();
        return ResponseEntity.ok(true);
    }

    @PostMapping("/game/{id}/resume")
    public ResponseEntity<Boolean> resumeGame(@PathVariable String id) throws InterruptedException {
        Game game = gameManager.getGame(id);
        game.resume();
        return ResponseEntity.ok(true);
    }

    @PostMapping("/game/{id}/end")
    public ResponseEntity<Boolean> endGame(@PathVariable String id){
        Game game = gameManager.getGame(id);
        game.end();
        return ResponseEntity.ok(true);
    }

    @GetMapping("/health-check")
    public String healthCheck(){
        return "Running";
    }
}
