// useWebSocket.ts
import { useEffect, useCallback } from 'react';
import { wsService } from '../services/websocketService';

export function useWebSocket() {
  useEffect(() => {
    // Connect on mount
    wsService.connect();
    console.log("hiiiiiiiiiiiiiii")

    // Cleanup on unmount
    return () => {
      // wsService.disconnect();
    };
  }, []);

  const sendAnswer = useCallback((answer: any) => {
    wsService.sendAnswer(answer);
  }, []);

  const sendCustomMessage = useCallback((destination: string, body: any) => {
    wsService.sendCustomMessage(destination, body);
  }, []);

  return {
    sendAnswer,
    sendCustomMessage,
    isConnected: wsService.isClientConnected(),
  };
}