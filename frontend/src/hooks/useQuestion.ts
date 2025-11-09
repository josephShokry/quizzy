// useQuestion.ts
import { useState, useEffect } from 'react';
import { wsService } from '../services/websocketService';

export function useQuestion() {
  const [question, setQuestion] = useState<any>(null);

  useEffect(() => {
    const handleQuestion = (data: any) => {
      setQuestion(data);
    };

    wsService.addListener('question', handleQuestion);
    return () => {
      wsService.removeListener('question', handleQuestion);
    };
  }, []);

  console.log('Current question:', question);

  return question;
}