// useQuestion.ts
import { useState, useEffect } from 'react';
import { wsService } from '../services/websocketService';
import { useDispatch } from 'react-redux';
import { runNextRound } from '../redux-store/GameSlice';

export function useQuestion(p0: { onQuestionReceived: (newQuestion: any) => void; }) {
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
  // const dispatcher = useDispatch();
  // dispatcher(runNextRound());
  return question;
}