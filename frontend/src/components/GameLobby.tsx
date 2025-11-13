import GameRound from "./GameRound";
import Feedback from "./Feedback";
import WaitingComponent from "./WaitingComponent";
import { useFeedback } from "../hooks/useFeedback";
import { useQuestion } from "../hooks/useQuestion";
import { useEffect, useState } from "react";
import { useLeaderboard } from "../hooks/useLeaderboard";
import { getPlayerId } from "../services/RestCommunication";


type GameStatus = 'NOT_STARTED' | 'RUNNING_ROUND' | 'WAITING_ROUND_END' | 'SHOWING_FEEDBACK' | 'SHOWING_LEADERBOARD' | 'ENDED';

interface GameLobbyProps {
  sendAnswer: ({playerId, answerIndex} : {playerId: string; answerIndex: number}) => void;
}

function GameLobby({sendAnswer} : GameLobbyProps) {
  const [gameStatus, setGameStatus] = useState<GameStatus>('NOT_STARTED');
  const question = useQuestion();
  const feedback = useFeedback();
  const leaderboard = useLeaderboard();

  useEffect(() => {
    if (question) {
      setGameStatus('RUNNING_ROUND')
    }
  }, [question]);

  useEffect(() => {
    if (feedback) {
      setGameStatus('SHOWING_FEEDBACK')
    }
  }, [feedback]);

  const setGameStatusToWaitingRoundEnd = () => {
    setGameStatus('WAITING_ROUND_END')
  }
  
  return (
    <div>
        {gameStatus === 'NOT_STARTED' && <WaitingComponent />}
        {gameStatus === 'RUNNING_ROUND' && <GameRound round={question} setGameStatus={setGameStatusToWaitingRoundEnd} sendAnswer={sendAnswer}/>}
        {gameStatus === 'WAITING_ROUND_END' && <WaitingComponent message="Waiting for other players to finish the round..." isRoundWaiting={true} />}
        {gameStatus === 'SHOWING_FEEDBACK' && <Feedback isCorrect={feedback?.data} correctAnswer='mock' leaderboard={leaderboard} currentPlayerId={getPlayerId()}/>}
        {gameStatus === 'ENDED' && <p>The game has ended. Thank you for playing!</p>}
    </div>
  );
}

export default GameLobby;