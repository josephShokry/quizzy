// useLeaderboard.ts
import { useState, useEffect } from 'react';
import { wsService } from '../services/websocketService';
import { showLeaderboard } from '../redux-store/GameSlice';
import { useDispatch } from 'react-redux';

export function useLeaderboard() {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  useEffect(() => {
    const handleLeaderboard = (data: any) => {
      setLeaderboard(data);
    };

    wsService.addListener('leaderboard', handleLeaderboard);

    return () => {
      wsService.removeListener('leaderboard', handleLeaderboard);
    };
  }, []);

  // const dispatcher = useDispatch();
  // dispatcher(showLeaderboard());
  return leaderboard;
}