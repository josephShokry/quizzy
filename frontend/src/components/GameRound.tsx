import { useState } from "react";
import { useQuestion } from "../hooks/useQuestion";
import { useWebSocket } from "../hooks/useWebSocket";
import type { Round } from "../models/round";
import CountDownTimer from "./CountDownTimer";
import QuestionComponent from "./QuestionComponent";
import { runNextRound } from "../redux-store/GameSlice";

function GameRound({ round }: { round: Round }) {
  const { sendAnswer } = useWebSocket();
  const [selectedAnswer, setSelectedAnswer] = useState(-1);
  const { question } = useQuestion({
    onQuestionReceived: (newQuestion) => {
      dispatch(runNextRound());
      console.log("changing the state");
    }
  });

  const handleAnswerSelect = (answer: string, index: number) => {
    setSelectedAnswer(index);
    
    // Send answer to server
    sendAnswer({
      // questionId: question.id,
      answer: answer,
      answerIndex: index,
      timestamp: Date.now()
    });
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
          question={question.question} 
          onAnswerSelect={handleAnswerSelect}
        />
      </div>
    </div>
  );
}

export default GameRound;

function dispatch(arg0: any) {
  throw new Error("Function not implemented.");
}
