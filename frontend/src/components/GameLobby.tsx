import GameRound from "./GameRound";
import Feedback from "./Feedback";
import WaitingComponent from "./WaitingComponent";
import { useFeedback } from "../hooks/useFeedback";
import { useQuestion } from "../hooks/useQuestion";
import { useEffect, useState } from "react";
import { useLeaderboard } from "../hooks/useLeaderboard";
import { getPlayerId } from "../services/RestCommunication";
import Leaderboard from "./Leaderboard";
import LeaderboardPage from "./LeaderboardPage";


type GameStatus = 'NOT_STARTED' | 'RUNNING_ROUND' | 'WAITING_ROUND_END' | 'SHOWING_FEEDBACK' | 'SHOWING_LEADERBOARD' | 'ENDED';

interface GameLobbyProps {
  sendAnswer: ({playerId, answerIndex} : {playerId: string; answerIndex: number}) => void;
}

const MOCK_LEADERBOARD = [
  { id: '1', name: 'Alice', score: 150, avatar: '😎' },
  { id: '2', name: 'Bob', score: 120, avatar: '🤓' },
  { id: '3', name: 'Charlie', score: 100, avatar: '🤣' },
  { id: '4', name: 'Diana', score: 80, avatar: '🥸' },
];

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

  // useEffect(() => {
  //   if (leaderboard) {
  //     setGameStatus('SHOWING_LEADERBOARD')
  //   }
  // }, [leaderboard]);

  const setGameStatusToWaitingRoundEnd = () => {
    setGameStatus('WAITING_ROUND_END')
  }

  const convertAnswerFrequencies = (choices: { choiceText: string; votes: number }[]) => {
    const totalVotes = choices.reduce((sum, choice) => sum + choice.votes, 0);

    return choices.map((choice) => ({
      answer: choice.choiceText,
      count: choice.votes,
      percentage: totalVotes > 0 ? Math.round((choice.votes / totalVotes) * 100) : 0
    }));
  };





  const renderView = () => {
    switch (gameStatus) {
      case 'NOT_STARTED':
        return <WaitingComponent />;

      case 'RUNNING_ROUND':
        return (
          <GameRound
            round={question}
            setGameStatus={setGameStatusToWaitingRoundEnd}
            sendAnswer={sendAnswer}
          />
        );

      case 'WAITING_ROUND_END':
        return (
          <WaitingComponent
            message="Waiting for other players to finish the round..."
            isRoundWaiting
          />
        );

      case 'SHOWING_FEEDBACK':
        return (
          <Feedback
            correctAnswerIndex={feedback?.data.correctAnswerIndex}
            userAnswerIndex={feedback?.data.playerAnswerIndex}
            answerStats={convertAnswerFrequencies(feedback?.data.choices)}
          />
        );

      case 'SHOWING_LEADERBOARD':
        return (
          <LeaderboardPage
            leaderboard={MOCK_LEADERBOARD}
            currentPlayerId={getPlayerId()}
          />
        );

      case 'ENDED':
        return <p>The game has ended. Thank you for playing!</p>;

      default:
        return <p>Unknown game status. ${gameStatus}</p>;
    }
  };

  return <div>{renderView()}</div>;


  
  // return (
  //   <div>
  //       {gameStatus === 'NOT_STARTED' && <WaitingComponent />}
  //       {gameStatus === 'RUNNING_ROUND' && <GameRound round={question} setGameStatus={setGameStatusToWaitingRoundEnd} sendAnswer={sendAnswer}/>}
  //       {gameStatus === 'WAITING_ROUND_END' && <WaitingComponent message="Waiting for other players to finish the round..." isRoundWaiting={true} />}

  //       {gameStatus === 'SHOWING_FEEDBACK' 
  //       && <Feedback 
  //         correctAnswerIndex={feedback?.data.correctAnswerIndex} 
  //         userAnswerIndex={feedback?.data.playerAnswerIndex} 
  //         answerStats={convertAnswerFrequencies(feedback?.data.choices)} />}

  //       {gameStatus === 'SHOWING_LEADERBOARD' && <LeaderboardPage leaderboard={MOCK_LEADERBOARD} currentPlayerId={getPlayerId()} />}
  //       {gameStatus === 'ENDED' && <p>The game has ended. Thank you for playing!</p>}
  //   </div>
  // );
}

export default GameLobby;