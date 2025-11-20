import { useState, useEffect } from 'react';
import { wsService } from '../services/websocketService';

export function useLeaderboard() {
  const [leaderboard, setLeaderboard] = useState<any>(null);

  useEffect(() => {
    const handleLeaderboard = (data: any) => {
      setLeaderboard(data);
    };

    wsService.addListener('leaderboard', handleLeaderboard);

    return () => {
      wsService.removeListener('leaderboard', handleLeaderboard);
    };
  }, []);

  return leaderboard;
}