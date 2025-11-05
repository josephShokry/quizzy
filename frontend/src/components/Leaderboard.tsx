import { useSelector } from "react-redux";
import { useLeaderboard } from "../hooks/useLeaderboard";

// interface Player {
//   id: string;
//   name: string;
//   score: number;
// }

function Leaderboard() {
  const leaderboard = useLeaderboard();
  // useSelector((state: any) => state.game.leaderboard) as Player[];
  const currentPlayerId = useSelector((state: any) => state.game.currentPlayer?.id);

  const getMedalColor = (index: number) => {
    switch (index) {
      case 0:
        return "from-yellow-400 to-yellow-600";
      case 1:
        return "from-gray-300 to-gray-500";
      case 2:
        return "from-orange-400 to-orange-600";
      default:
        return "from-blue-400 to-blue-600";
    }
  };

  const getMedalEmoji = (index: number) => {
    switch (index) {
      case 0:
        return "🥇";
      case 1:
        return "🥈";
      case 2:
        return "🥉";
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-indigo-700 p-4 md:p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-white rounded-full p-4 mb-4 shadow-lg">
            <svg 
              className="w-10 h-10 text-yellow-500" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Leaderboard</h1>
          <p className="text-blue-100">Top Players</p>
        </div>

        {/* Leaderboard List */}
        <div className="space-y-3">
          {leaderboard.length === 0 ? (
            <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl p-8 text-center">
              <p className="text-white text-lg">No players yet. Be the first!</p>
            </div>
          ) : (
            leaderboard.map((player, index) => {
              const isCurrentPlayer = player.id === currentPlayerId;
              const medal = getMedalEmoji(index);
              
              return (
                <div
                  key={player.id || index}
                  className={`bg-white rounded-2xl shadow-lg p-4 transition-all duration-300 ${
                    isCurrentPlayer 
                      ? 'ring-4 ring-yellow-400 scale-105' 
                      : 'hover:shadow-xl'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Rank Badge */}
                    <div className={`shrink-0 w-12 h-12 rounded-full bg-linear-to-br ${getMedalColor(index)} flex items-center justify-center shadow-md`}>
                      {medal ? (
                        <span className="text-2xl">{medal}</span>
                      ) : (
                        <span className="text-white font-bold text-lg">#{index + 1}</span>
                      )}
                    </div>

                    {/* Player Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-gray-800 truncate">
                          {player.name}
                        </h3>
                        {isCurrentPlayer && (
                          <span className="shrink-0 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">
                            YOU
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">
                        Rank #{index + 1}
                      </p>
                    </div>

                    {/* Score */}
                    <div className="shrink-0 text-right">
                      <div className="text-2xl font-bold text-gray-800">
                        {player.score}
                      </div>
                      <p className="text-xs text-gray-500">points</p>
                    </div>
                  </div>

                  {/* Progress Bar for Top 3 */}
                  {index < 3 && leaderboard[0].score > 0 && (
                    <div className="mt-3 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-2 bg-linear-to-r ${getMedalColor(index)} transition-all duration-500`}
                        style={{ 
                          width: `${(player.score / leaderboard[0].score) * 100}%` 
                        }}
                      />
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;
