package com.knisty.quizzy.exceptions;

public class PlayerAlreadyExists extends RuntimeException {
    public PlayerAlreadyExists(String message) {
        super(message);
    }

    public PlayerAlreadyExists() {
        super("Player with this id is already exists in the game");
    }
}
