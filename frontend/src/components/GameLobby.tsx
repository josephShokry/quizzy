import GameRound from "./GameRound";
import Feedback from "./Feedback";
import Leaderboard from "./Leaderboard";
import WaitingComponent from "./WaitingComponent";
import { useFeedback } from "../hooks/useFeedback";
import { useQuestion } from "../hooks/useQuestion";
import { useEffect, useState } from "react";
import { useLeaderboard } from "../hooks/useLeaderboard";

enum GameStatus {
  NOT_STARTED,
  RUNNING_ROUND,
  WAITING_ROUND_END,
  SHOWING_FEEDBACK,
  SHOWING_LEADERBOARD,
  ENDED
}

function GameLobby() {
  const [gameStatus2, setGameStatus2] = useState(GameStatus.NOT_STARTED);
  const question = useQuestion();
  const feedback = useFeedback();
  const leaderboard = useLeaderboard();

  useEffect(() => {
    if (question) {
      setGameStatus2(GameStatus.RUNNING_ROUND)
    }
  }, [question]);

  useEffect(() => {
    if (feedback) {
      setGameStatus2(GameStatus.SHOWING_FEEDBACK)
    }
  }, [feedback]);

  const setGameStatusToWaitingRoundEnd = () => {
    setGameStatus2(GameStatus.WAITING_ROUND_END)
  }
  
  return (
    <div>
        {gameStatus2 === GameStatus.NOT_STARTED && <WaitingComponent />}
        {gameStatus2 === GameStatus.RUNNING_ROUND && <GameRound round={question} setGameStatus={setGameStatusToWaitingRoundEnd}/>}
        {gameStatus2 === GameStatus.WAITING_ROUND_END && <WaitingComponent message="Waiting for other players to finish the round..." isRoundWaiting={true} />}
        {gameStatus2 === GameStatus.SHOWING_FEEDBACK && <Feedback isCorrect={feedback?.data} correctAnswer='mock' leaderboard={leaderboard}/>}
        {gameStatus2 === GameStatus.SHOWING_LEADERBOARD && <Leaderboard leaderboard={leaderboard} />}
        {gameStatus2 === GameStatus.ENDED && <p>The game has ended. Thank you for playing!</p>}
    </div>
  );
}

export default GameLobby;