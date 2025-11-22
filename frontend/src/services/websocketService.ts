import { Client, type StompSubscription } from '@stomp/stompjs';
import type { Player } from '../models/player';
import { getGameIdFromLocalStorage, getPlayerIdFromLocalStorage, setPlayerIdToLocalStorage } from './LocalStorageService';


const BASE_URL = import.meta.env.VITE_BACKEND_URL

type MessageCallback = (message: any) => void;

class WebSocketService {
  private client: Client | null = null;
  private isConnected: boolean = false;
  private playerId: string | null = null;
  private subscriptions: Map<string, StompSubscription> = new Map();

  constructor() {
    this.client = new Client({
      brokerURL: `ws://${BASE_URL}/ws/websocket`,
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
    });

    this.setupCallbacks();
  }

  private setupCallbacks() {
    if (!this.client) return;

    this.client.onConnect = (frame) => {
      console.log('✅ Connected:', frame);
      this.isConnected = true;

      // Subscribe to shared topics
      this.subscribeToQuestions();
      this.subscribeToLeaderboard();
      //TODO: make this just for the admin user
      this.subscribeToGameState();

      // Subscribe to private feedback if player is registered
      if (this.playerId) {
        this.subscribeToFeedback(getGameIdFromLocalStorage()!, this.playerId);
      }
    };

    this.client.onWebSocketError = (err) => {
      console.error('❌ WebSocket error', err);
    };

    this.client.onStompError = (frame) => {
      console.error('❌ STOMP error', frame.headers['message']);
      console.error('Details:', frame.body);
    };

    this.client.onDisconnect = () => {
      console.log('👋 Disconnected from WebSocket');
      this.isConnected = false;
    };
  }

  connect() {
    if (this.client && !this.isConnected) {
      this.client.activate();
    }
  }

  disconnect() {
    if (this.client && this.isConnected) {
      // Unsubscribe from all topics
      this.subscriptions.forEach((sub) => sub.unsubscribe());
      this.subscriptions.clear();
      
      this.client.deactivate();
      this.isConnected = false;
    }
  }

  reconnectWithUserId(userId: string) {
    this.playerId = userId;
    
    if (this.isConnected) {
      console.log('🔄 Reconnecting with userId...');
      this.client?.deactivate();
      
      // Update broker URL with userId
      if (this.client) {
        this.client.brokerURL = `ws://${BASE_URL}/ws/websocket?userId=${userId}`;
      }
      
      setTimeout(() => {
        this.connect();
      }, 100);
    }
  }


  private subscribeToQuestions() {
    const sub = this.client?.subscribe(`/topic/game/${getGameIdFromLocalStorage()}/questions`, (message) => {
      try {
        const question = JSON.parse(message.body);

        this.notifyListeners('question', question);
      } catch (e) {
        console.error('Failed to parse question:', e);
      }
    });
    
    if (sub) {
      this.subscriptions.set('questions', sub);
    }
  }

  private subscribeToLeaderboard() {
    const sub = this.client?.subscribe(`/topic/game/${getGameIdFromLocalStorage()}/leaderboard`, (message) => {
      try {
        const leaderboard = JSON.parse(message.body);
        this.notifyListeners('leaderboard', leaderboard);
      } catch (e) {
        console.error('Failed to parse leaderboard:', e);
      }
    });
    
    if (sub) {
      this.subscriptions.set('leaderboard', sub);
    }
  }

  private subscribeToFeedback(gameId: string, userId: string) {
    const subPath = `/user/${userId}/game/${gameId}/feedback`;
    console.log(`👂 Subscribing to private feedback channel: ${subPath}`);

    const sub = this.client?.subscribe(subPath, (message) => {
      try {
        const feedback = JSON.parse(message.body);
        this.notifyListeners('feedback', feedback);
      } catch (e) {
        console.error('Failed to parse feedback:', e);
      }
    });
    
    if (sub) {
      this.subscriptions.set('feedback', sub);
    }
  }

  private subscribeToGameState() {
    const sub = this.client?.subscribe(`/admin/game/${getGameIdFromLocalStorage()}/state`, (message) => {
      try {
        const gameState = JSON.parse(message.body);
        this.notifyListeners('game-state', gameState);
      } catch (e) {
        console.error('Failed to parse question:', e);
      }
    });
    
    if (sub) {
      this.subscriptions.set('game-state', sub);
    }
  }

  sendAnswer(answer: any) {
    if (!this.playerId) {
      console.error('❌ Cannot send answer: Player not registered yet!');
      return;
    }

    if (!this.isConnected) {
      console.warn('⚠️ Not connected yet!');
      return;
    }

    this.client?.publish({
      destination: `/app/${getGameIdFromLocalStorage()}/answer`,
      body: JSON.stringify(answer),
    });

    console.log('📤 Sent answer:', answer);
  }

  sendCustomMessage(destination: string, body: any) {
    if (!this.isConnected) {
      console.warn('⚠️ Not connected yet!');
      return;
    }

    this.client?.publish({
      destination: destination,
      body: JSON.stringify(body),
    });

    console.log('📤 Sent to', destination, ':', body);
  }

  // Listener pattern for components to subscribe to events
  private listeners: Map<string, Set<MessageCallback>> = new Map();

  addListener(event: 'question' | 'leaderboard' | 'feedback' | 'game-state', callback: MessageCallback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)?.add(callback);
  }

  removeListener(event: 'question' | 'leaderboard' | 'feedback' | 'game-state', callback: MessageCallback) {
    this.listeners.get(event)?.delete(callback);
  }

  private notifyListeners(event: string, data: any) {
    this.listeners.get(event)?.forEach(callback => callback(data));
  }

  getPlayerId() {
    return this.playerId;
  }

  setPlayerId(id: string) {
    this.playerId = id;
  }

  isClientConnected() {
    return this.isConnected;
  }
}

// Export singleton instance
export const wsService = new WebSocketService();

// API service for REST calls
export const apiService = {
  async registerPlayer(roomId: string, player: Player): Promise<string> {
    try {
      const response = await fetch(`http://${BASE_URL}/api/player/${roomId}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(player),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const playerId = getPlayerIdFromLocalStorage(); //await response.json();
      console.log('🆔 Registered with ID:', playerId);
      setPlayerIdToLocalStorage(playerId);

      // Update WebSocket service with player ID and reconnect
      wsService.reconnectWithUserId(playerId);

      return playerId;
    } catch (err) {
      console.error('❌ Registration failed:', err);
      throw err;
    }
  },

  async uploadCSV(file: File): Promise<any> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const gameId = localStorage.getItem('gameId');
      const response = await fetch(`http://${BASE_URL}/api/admin/game/${gameId}/upload-questions`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ CSV uploaded successfully:', data);
      return data;
    } catch (err) {
      console.error('❌ CSV upload failed:', err);
      throw err;
    }
  },
};
