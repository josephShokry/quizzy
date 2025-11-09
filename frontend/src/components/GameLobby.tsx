import { useDispatch, useSelector } from "react-redux";
import { GameStatus, runNextRound, showFeedback } from "../redux-store/GameSlice";
import GameRound from "./GameRound";
import Feedback from "./Feedback";
import Leaderboard from "./Leaderboard";
import type { Player } from "../models/player";
import WaitingComponent from "./WaitingComponent";
import { useFeedback } from "../hooks/useFeedback";
import { useQuestion } from "../hooks/useQuestion";
import { useEffect } from "react";
import { useLeaderboard } from "../hooks/useLeaderboard";

interface RootState {
  game: {
    status: GameStatus,
    leaderboard: Array<Player>;
  }
}

function GameLobby() {
  const gameStatus = useSelector((state: RootState) => state.game.status);
  const question = useQuestion();
  const feedback = useFeedback();
  const leaderboard = useLeaderboard();

  const dispatch = useDispatch();

  useEffect(() => {
    if (question) {
      dispatch(runNextRound());
    }
  }, [question, dispatch]);

  useEffect(() => {
    if (feedback) {
      console.log("helooooo")
      dispatch(showFeedback());
    }
  }, [feedback, dispatch]);
  
  return (
    <div>
        {gameStatus === GameStatus.NOT_STARTED && <WaitingComponent />}
        {gameStatus === GameStatus.RUNNING_ROUND && <GameRound round={question}/>}
        {gameStatus === GameStatus.WAITING_ROUND_END && <WaitingComponent message="Waiting for other players to finish the round..." isRoundWaiting={true} />}
        {gameStatus === GameStatus.SHOWING_FEEDBACK && <Feedback isCorrect={feedback?.data} correctAnswer='mock' leaderboard={leaderboard}/>}
        {gameStatus === GameStatus.SHOWING_LEADERBOARD && <Leaderboard leaderboard={leaderboard} />}
        {gameStatus === GameStatus.ENDED && <p>The game has ended. Thank you for playing!</p>}
    </div>
  );
}

export default GameLobby;