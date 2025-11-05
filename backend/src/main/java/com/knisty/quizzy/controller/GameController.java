package com.knisty.quizzy.controller;

import com.knisty.quizzy.model.DTO.GameDTO;
import com.knisty.quizzy.model.Game;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.FileNotFoundException;

@RestController
@AllArgsConstructor
@RequestMapping("api/admin")
public class GameController {
    private final Game game;

    @PostMapping("/push-csv")
    public ResponseEntity<Integer> init(@RequestBody GameDTO gameDTO){
        try {
            int addedRoundsNumber = game.addRounds(gameDTO.csvPath);
            return ResponseEntity.ok(addedRoundsNumber);
        } catch (FileNotFoundException e) {
            throw new RuntimeException(e);
        }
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
}
