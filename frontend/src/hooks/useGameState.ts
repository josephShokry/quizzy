import { useState, useEffect } from 'react';
import { wsService } from '../services/websocketService';
import type { GameState } from '../models/GameState';

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>({
    totalRounds: 0,
    numberOfPlayers: 0,
    currentRoundNumber: 0,
  });

  useEffect(() => {
    console.log('Subscribing to game-state updates');
    const handleGameState = (data: any) => {
      setGameState(data);
    };

    wsService.addListener('game-state', handleGameState);

    return () => {
      wsService.removeListener('game-state', handleGameState);
    };
  }, []);
  
  return gameState;
}
