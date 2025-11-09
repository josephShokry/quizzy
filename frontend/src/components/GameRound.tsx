import { useState } from "react";
import { useWebSocket } from "../hooks/useWebSocket";
import type { Round } from "../models/round";
import CountDownTimer from "./CountDownTimer";
import QuestionComponent from "./QuestionComponent";
import { useDispatch } from "react-redux";
import { setWaitingRoundEnd } from "../redux-store/GameSlice";

function GameRound({ round }: { round: Round }) {
  const { sendAnswer } = useWebSocket();
  const [selectedAnswer, setSelectedAnswer] = useState(-1);
  const dispatch = useDispatch();

  const handleAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
    
    // Send answer to server
    sendAnswer({
      playerId: localStorage.getItem('playerId'), // This should be dynamic based on the logged-in player
      answerIndex: index
    });
    dispatch(setWaitingRoundEnd());
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-indigo-700 p-4 md:p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header with Timer */}
        <div className="flex justify-center mb-6">
          <CountDownTimer seconds={round.time} />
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