// // useFeedback.ts
// import { useState, useEffect } from 'react';
// import { wsService } from '../services/websocketService';

// export function useFeedback() {
//   const [feedback, setFeedback] = useState<any>(null);

//   useEffect(() => {
//     const handleFeedback = (data: any) => {
//       setFeedback(data);
//     };

//     wsService.addListener('feedback', handleFeedback);

//     return () => {
//       wsService.removeListener('feedback', handleFeedback);
//     };
//   }, []);

//   console.log("current feedbackkkkkkkkkkk", feedback)
  
//   return feedback;
// }

import { useState, useEffect } from 'react';
import { wsService } from '../services/websocketService';

export function useFeedback() {
  const [feedback, setFeedback] = useState<{ data: any, timestamp: number } | null>(null);

  useEffect(() => {
    const handleFeedback = (data: any) => {
      // Wrap data with timestamp to ensure new reference each time
      setFeedback({ data, timestamp: Date.now() });
    };

    wsService.addListener('feedback', handleFeedback);

    return () => {
      wsService.removeListener('feedback', handleFeedback);
    };
  }, []);

  console.log("current feedback:", feedback);
  
  return feedback;
}
