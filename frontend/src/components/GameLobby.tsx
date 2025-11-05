import { useSelector } from "react-redux";
import { GameStatus } from "../redux-store/GameSlice";
import GameRound from "./GameRound";
import Feedback from "./Feedback";
import Leaderboard from "./Leaderboard";
import type { Player } from "../models/player";
import type { Round } from "../models/round";
import WaitingComponent from "./WaitingComponent";
import { useFeedback } from "../hooks/useFeedback";
import { useQuestion } from "../hooks/useQuestion";

const mockRound: Round = {
    timeLimit: 30,
    questions: {
      questionText: "What is the capital of France?",
      choices: [
        "London",
        "Berlin",
        "Paris",
        "Madrid"
      ]
    }
  };

interface RootState {
  game: {
    status: GameStatus,
    leaderboard: Array<Player>;
  }
}

function GameLobby() {
  const gameStatus = useSelector((state: RootState) => state.game.status);
  const question = useQuestion(); // Auto-updates when new question arrives
  const feedback = useFeedback(); // Auto-updates when feedback arrives
  
  return (
    <div>
        {gameStatus === GameStatus.NOT_STARTED && <WaitingComponent />}
        {gameStatus === GameStatus.RUNNING_ROUND && <GameRound round={mockRound}/>}
        {gameStatus === GameStatus.WAITING_ROUND_END && <WaitingComponent message="Waiting for other players to finish the round..." isRoundWaiting={true} />}
        {gameStatus === GameStatus.SHOWING_FEEDBACK && <Feedback isCorrect={false} correctAnswer='mock'/>}
        {gameStatus === GameStatus.SHOWING_LEADERBOARD && <Leaderboard />}
        {gameStatus === GameStatus.ENDED && <p>The game has ended. Thank you for playing!</p>}
    </div>
  );
}

export default GameLobby;