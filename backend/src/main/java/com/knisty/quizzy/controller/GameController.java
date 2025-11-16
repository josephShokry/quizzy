package com.knisty.quizzy.controller;

import com.knisty.quizzy.model.Game;
import com.knisty.quizzy.model.enums.GameStatus;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.FileNotFoundException;
import java.io.IOException;

@RestController
@AllArgsConstructor
@RequestMapping("api/admin")
public class GameController {
    private final Game game;

    @PostMapping("/upload-questions")
    public ResponseEntity<Integer> uploadCSV(@RequestParam("file") MultipartFile file){
        try {
            int addedRoundsNumber = game.addRounds(file);
            return ResponseEntity.ok(addedRoundsNumber);
        } catch (FileNotFoundException e) {
            throw new RuntimeException(e);
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    @GetMapping("/game-status")
    public ResponseEntity<GameStatus> gameStatus(){
        return ResponseEntity.ok(game.getGameStatus());
    }

    @PostMapping("/start-game")
    public ResponseEntity<Boolean> startGame() throws InterruptedException {
        new Thread(() -> {
            try {
                game.start();
            } catch (Exception e) {
                e.printStackTrace();
            }
        }).start();

        return ResponseEntity.ok(true);
    }

    @PostMapping("/pause-game")
    public ResponseEntity<Boolean> pauseGame(){
        game.pause();
        return ResponseEntity.ok(true);
    }

    @PostMapping("/resume-game")
    public ResponseEntity<Boolean> resumeGame() throws InterruptedException {
        game.resume();
        return ResponseEntity.ok(true);
    }

    @PostMapping("/end-game")
    public ResponseEntity<Boolean> endGame(){
        game.end();
        return ResponseEntity.ok(true);
    }

    @GetMapping("/health-check")
    public String healthCheck(){
        return "Running";
    }
}
