package com.knisty.quizzy.service;

import com.knisty.quizzy.exceptions.RoomNotFoundException;
import com.knisty.quizzy.model.Game;
import com.knisty.quizzy.model.Room;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class RoomManager {
    private final Map<String, Room> roomMap = new HashMap<>();
    private final Random random = new Random();
    private final WSBroadcastingService wsBroadcastingService;

    public String createRoom() {
        String randomId;
        do {
            randomId = generateUniqueId();
        } while(roomMap.containsKey(randomId));

        roomMap.put(randomId, new Room(randomId, new WSRoomService(randomId, wsBroadcastingService)));
        return randomId;
    }

    public void closeRoom(String roomId) {
        roomMap.remove(roomId);
    }

    public Room getRoom(String roomId) {
        if(!roomMap.containsKey(roomId))
            throw new RoomNotFoundException("room not found");

        return roomMap.get(roomId);
    }

    public Game getGame(String roomId) {
        return getRoom(roomId).getGame();
    }

    private String generateUniqueId() {
        return String.format("%04d", random.nextInt(10000));
    }
}
