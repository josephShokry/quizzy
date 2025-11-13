import { useState } from "react";
import type { Round } from "../models/round";
import CountDownTimer from "./CountDownTimer";
import QuestionComponent from "./QuestionComponent";

interface GameRoundProps {
  round: Round;
  setGameStatus: ()=>void;
  sendAnswer: ({playerId, answerIndex} : {playerId: string; answerIndex: number}) => void;
}

function GameRound({ round, setGameStatus, sendAnswer }: GameRoundProps) {
  const [, setSelectedAnswer] = useState(-1);

  const handleAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
    
    // Send answer to server
    sendAnswer({
      playerId: localStorage.getItem('playerId')!,
      answerIndex: index
    });
    setGameStatus();
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-indigo-700 p-4 md:p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header with Timer */}
        <div className="flex justify-center mb-6">
          <CountDownTimer seconds={round.timeLimit} />
        </div>

        {/* Question Section */}
        <QuestionComponent 
          question={round.question} 
          onAnswerSelect={handleAnswerSelect}
        />
      </div>
    </div>
  );
}

export default GameRound;