// useFeedback.ts
import { useState, useEffect } from 'react';
import { wsService } from '../services/websocketService';
import { useDispatch } from 'react-redux';
import { showFeedback } from '../redux-store/GameSlice';

export function useFeedback() {
  const [feedback, setFeedback] = useState<any>(null);

  useEffect(() => {
    const handleFeedback = (data: any) => {
      setFeedback(data);
    };

    wsService.addListener('feedback', handleFeedback);

    return () => {
      wsService.removeListener('feedback', handleFeedback);
    };
  }, []);

  const dispatcher = useDispatch();
  dispatcher(showFeedback());
  
  return feedback;
}