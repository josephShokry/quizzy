import type { Player } from '../models/player';
import Leaderboard from './Leaderboard';

interface LeaderboardPageProps {
  leaderboard: Player[]; 
  currentPlayerId?: string;
}

function LeaderboardPage({ leaderboard, currentPlayerId }: LeaderboardPageProps) {
  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-indigo-700 p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-white rounded-full p-4 mb-4 shadow-xl">
            <svg className="w-12 h-12 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Leaderboard</h1>
          <p className="text-blue-100 text-lg">Current Standings</p>
        </div>

        {/* Leaderboard */}
        <Leaderboard leaderboard={leaderboard} currentPlayerId={currentPlayerId} />
      </div>
    </div>
  );
}

export default LeaderboardPage;