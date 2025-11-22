package com.knisty.quizzy.exceptions;

public class GameNotFound extends RuntimeException {
    public GameNotFound(String message) {
        super(message);
    }
}
