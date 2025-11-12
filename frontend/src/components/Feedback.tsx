import type { Player } from '../models/player';
import Leaderboard from './Leaderboard';
import CorrectFeedbackComponent from './CorrectFeedbackComponent';
import WrongFeedbackComponent from './WrongFeedbackComponent';

interface FeedbackWithLeaderboardProps {
  isCorrect: boolean; 
  correctAnswer: string; 
  leaderboard: Player[]; 
  currentPlayerId?: string;
}

function FeedbackWithLeaderboard({ isCorrect, correctAnswer, leaderboard, currentPlayerId }: FeedbackWithLeaderboardProps) {
  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-indigo-700 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column - Feedback (1/3 width) */}
          <div className="lg:col-span-1 flex items-start justify-center pt-8">
            <div className="w-full max-w-sm">
              {isCorrect ? (
                <CorrectFeedbackComponent />
              ) : (
                <WrongFeedbackComponent correctAnswer={correctAnswer} />
              )}
            </div>
          </div>

          {/* Right Column - Leaderboard (2/3 width) */}
          <div className="lg:col-span-2 flex flex-col">
            <div className="text-center mb-6">
              <div className="inline-block bg-white rounded-full p-3 mb-3 shadow-lg">
                <svg className="w-8 h-8 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-white mb-1">Leaderboard</h2>
              <p className="text-blue-100">Current Standings</p>
            </div>

            <div className="flex-1">
              <Leaderboard leaderboard={leaderboard} currentPlayerId={currentPlayerId} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeedbackWithLeaderboard;