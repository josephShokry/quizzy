package com.knisty.quizzy.controller;

import com.knisty.quizzy.model.DTO.AnswerDTO;
import com.knisty.quizzy.model.DTO.PlayerDTO;
import com.knisty.quizzy.model.Game;
import com.knisty.quizzy.model.Player;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.sql.Timestamp;
import java.time.Instant;

@RestController
@AllArgsConstructor
public class PlayerController {
    private final Game game;

    @PostMapping("/register")
    public ResponseEntity<String> addPlayer(@RequestBody PlayerDTO playerDTO){
        Player player = new Player(playerDTO.id, playerDTO.name, 0, null);
        game.addPlayer(player);
        return ResponseEntity.ok(player.getId());
    }

    @MessageMapping("/answer")  // client sends to /app/answer
    public void answer(AnswerDTO answerDTO){
        game.addAnswer(answerDTO.playerId, answerDTO.answerIndex, Timestamp.from(Instant.now()));
    }
}

/*
// 1️⃣ Load the STOMP library dynamically
let script = document.createElement("script");
script.src = "https://cdn.jsdelivr.net/npm/@stomp/stompjs@7.0.0/bundles/stomp.umd.min.js";
document.head.appendChild(script);

// 2️⃣ Declare global variables
let stompClient = null;
let isConnected = false;
let playerId = null;

// 3️⃣ Define connect function
function connectWebSocket() {
  // Build URL with userId if available
  let wsUrl = "ws://localhost:8080/ws/websocket";
  if (playerId) {
    wsUrl += `?userId=${playerId}`;
  }

  stompClient = new StompJs.Client({
    brokerURL: wsUrl,
  });

  stompClient.onConnect = (frame) => {
    console.log("✅ Connected:", frame);
    isConnected = true;

    // Subscribe to shared questions topic
    stompClient.subscribe("/topic/questions", (message) => {
      console.log("📩 QUESTION:", message.body);
    });

    // Subscribe to leaderboard updates
    stompClient.subscribe("/topic/leaderboard", (message) => {
      console.log("📩 LEADERBOARD:", message.body);
    });

    // If player is already registered, subscribe to their feedback
    if (playerId) {
      subscribeToFeedback(playerId);
    }
  };

  stompClient.onWebSocketError = (err) => console.error("❌ WebSocket error", err);

  stompClient.onStompError = (frame) => {
    console.error("❌ STOMP error", frame.headers['message']);
    console.error("Details:", frame.body);
  };

  stompClient.activate();
}

// 4️⃣ Function to send custom STOMP messages
function sendCustom(destination, body) {
  if (!isConnected) {
    console.warn("⚠️ Not connected yet!");
    return;
  }
  stompClient.publish({
    destination: destination,
    body: JSON.stringify(body),
  });
  console.log("📤 Sent to", destination, ":", body);
}

// 5️⃣ Subscribe to player's private feedback topic
function subscribeToFeedback(id) {
  const subPath = `/user/${id}/feedback`;
  console.log(`👂 Subscribing to private feedback channel: ${subPath}`);

  stompClient.subscribe(subPath, (message) => {
    console.log("📩 PRIVATE FEEDBACK:", message.body);
    // Parse and handle the feedback
    try {
      const feedback = JSON.parse(message.body);
      // Handle feedback data here
      console.log("Parsed feedback:", feedback);
    } catch (e) {
      console.error("Failed to parse feedback:", e);
    }
  });
}

// 6️⃣ Send player answer via WebSocket
function sendAnswer(answer) {
  if (!playerId) {
    console.error("❌ Cannot send answer: Player not registered yet!");
    return;
  }
  sendCustom("/app/answer", answer);
}

// 7️⃣ Register player using REST
async function registerPlayer(name) {
  try {
    const response = await fetch("http://localhost:8080/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, score: 0 }),
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    playerId = await response.json();
    console.log("🆔 Registered with ID:", playerId);

    // Reconnect with userId if already connected
    if (isConnected) {
      console.log("🔄 Reconnecting with userId...");
      stompClient.deactivate();
      // Wait a bit before reconnecting
      setTimeout(() => {
        connectWebSocket();
      }, 100);
    } else {
      // If not connected yet, just wait for initial connection
      console.log("⏳ Waiting for WebSocket connection...");
    }
  } catch (err) {
    console.error("❌ Registration failed:", err);
  }
}

// 8️⃣ Disconnect function (optional, for cleanup)
function disconnectWebSocket() {
  if (stompClient && isConnected) {
    stompClient.deactivate();
    console.log("👋 Disconnected from WebSocket");
    isConnected = false;
  }
}

// 9️⃣ Initialize after library loads
script.onload = () => {
  console.log("📦 STOMP.js loaded — connecting...");
  connectWebSocket();
};

 */

/*
registerPlayer("Joseph")
 */
