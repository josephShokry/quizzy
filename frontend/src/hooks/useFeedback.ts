import { useState, useEffect } from 'react';
import { wsService } from '../services/websocketService';

export function useFeedback() {
  const [feedback, setFeedback] = useState<{ data: any, timestamp: number } | null>(null);

  useEffect(() => {
    const handleFeedback = (data: any) => {
      // Wrap data with timestamp to ensure new reference each time
      setFeedback({ data, timestamp: Date.now() });
      console.log('Received feedback:', data);
    };

    wsService.addListener('feedback', handleFeedback);

    return () => {
      wsService.removeListener('feedback', handleFeedback);
    };
  }, []);
  
  return feedback;
}
