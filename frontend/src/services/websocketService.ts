// websocketService.ts
import { Client, type StompSubscription } from '@stomp/stompjs';

type MessageCallback = (message: any) => void;

class WebSocketService {
  private client: Client | null = null;
  private isConnected: boolean = false;
  private playerId: string | null = null;
  private subscriptions: Map<string, StompSubscription> = new Map();

  constructor() {
    this.client = new Client({
      brokerURL: 'ws://localhost:8080/ws/websocket',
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

      // Subscribe to private feedback if player is registered
      if (this.playerId) {
        this.subscribeToFeedback(this.playerId);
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
        this.client.brokerURL = `ws://localhost:8080/ws/websocket?userId=${userId}`;
      }
      
      setTimeout(() => {
        this.connect();
      }, 100);
    }
  }

  private subscribeToQuestions() {
    const sub = this.client?.subscribe('/topic/questions', (message) => {
      try {
        const question = JSON.parse(message.body);

        // console.log('📨 Received question:', question);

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
    const sub = this.client?.subscribe('/topic/leaderboard', (message) => {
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

  private subscribeToFeedback(userId: string) {
    const subPath = `/user/${userId}/feedback`;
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
      destination: '/app/answer',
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

  addListener(event: 'question' | 'leaderboard' | 'feedback', callback: MessageCallback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)?.add(callback);
  }

  removeListener(event: 'question' | 'leaderboard' | 'feedback', callback: MessageCallback) {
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
  async registerPlayer(name: string): Promise<string> {
    try {
      const response = await fetch('http://localhost:8080/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, score: 0 }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const playerId = await response.json();
      console.log('🆔 Registered with ID:', playerId);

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

      const response = await fetch('http://localhost:8080/api/admin/upload-questions', {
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








// ============================================
// USAGE EXAMPLES
// ============================================

/*


// Example 2: GameRound Component Integration
import { useWebSocket, useQuestion, useFeedback } from './websocketService';

function GameRound({ round }) {
  const { sendAnswer } = useWebSocket();
  const question = useQuestion(); // Auto-updates when new question arrives
  const feedback = useFeedback(); // Auto-updates when feedback arrives
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const handleAnswerSelect = (answer, index) => {
    setSelectedAnswer(index);
    
    // Send answer to server
    sendAnswer({
      questionId: question.id,
      answer: answer,
      answerIndex: index,
      timestamp: Date.now()
    });
  };

  // Render based on current state
  if (feedback) {
    return <Feedback isCorrect={feedback.correct} correctAnswer={feedback.correctAnswer} />;
  }

  if (question) {
    return (
      <QuestionComponent 
        question={question} 
        onAnswerSelect={handleAnswerSelect}
      />
    );
  }

  return <WaitingComponent message="Waiting for next question..." />;
}

// Example 3: Leaderboard Component Integration
import { useLeaderboard } from './websocketService';

function LeaderboardPage() {
  const leaderboard = useLeaderboard(); // Auto-updates in real-time

  return (
    <Leaderboard 
      leaderboard={leaderboard} 
      currentPlayerId={wsService.getPlayerId()} 
    />
  );
}

// Example 4: Admin Dashboard Integration
import { apiService, wsService } from './websocketService';

function AdminPage() {
  const leaderboard = useLeaderboard();
  const [gameStatus, setGameStatus] = useState('idle');

  const handleStartGame = () => {
    setGameStatus('running');
    wsService.sendCustomMessage('/app/admin/start-game', {});
  };

  const handlePauseGame = () => {
    setGameStatus('paused');
    wsService.sendCustomMessage('/app/admin/pause-game', {});
  };

  const handleCSVUpload = async (file) => {
    try {
      const result = await apiService.uploadCSV(file);
      alert(`Successfully uploaded ${result.totalRounds} rounds`);
    } catch (error) {
      alert('Failed to upload CSV');
    }
  };

  return (
    <AdminDashboard 
      leaderboard={leaderboard}
      gameStatus={gameStatus}
      onStartGame={handleStartGame}
      onPauseGame={handlePauseGame}
      onUploadCSV={handleCSVUpload}
    />
  );
}

// Example 5: App.tsx - Initialize WebSocket
import { useWebSocket } from './websocketService';

function App() {
  const { isConnected } = useWebSocket(); // Connects automatically

  return (
    <div>
      {!isConnected && <div>Connecting to server...</div>}
      <YourRoutes />
    </div>
  );
}
*/