package com.knisty.quizzy.model;

import com.knisty.quizzy.service.WSRoomService;
import lombok.Getter;

@Getter
public class Room {
    private final String roomId;
    private final Game game;
    private final WSRoomService wsRoomService;

    public Room(String roomId, WSRoomService wsRoomService) {
        this.roomId = roomId;
        this.game = new Game(wsRoomService);
        this.wsRoomService = wsRoomService;
    }

    public String addPlayer(Player player){
        return game.addPlayer(player);
    }

    public void startGame() throws InterruptedException {
        game.start();
    }
}
