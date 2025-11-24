package com.knisty.quizzy.controller.admin;

import com.knisty.quizzy.service.RoomManager;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("api/admin/room")
public class RoomController {
    private final RoomManager roomManager;

    @PostMapping("")
    public ResponseEntity<String> createRoom(){
        return ResponseEntity.ok(roomManager.createRoom());
    }

    @DeleteMapping("/{id}/close")
    public ResponseEntity<Void> closeRoom(@PathVariable String id) {
        roomManager.closeRoom(id);
        return ResponseEntity.noContent().build();
    }
}
