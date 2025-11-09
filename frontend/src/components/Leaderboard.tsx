// Types
interface Player {
  id: string;
  name: string;
  score: number;
}

// Standalone Leaderboard Component (for Admin page)
export function Leaderboard({ leaderboard, currentPlayerId }: { leaderboard: Player[]; currentPlayerId?: string }) {
  const getMedalColor = (index: number) => {
    switch (index) {
      case 0: return "from-yellow-400 to-yellow-600";
      case 1: return "from-gray-300 to-gray-500";
      case 2: return "from-orange-400 to-orange-600";
      default: return "from-blue-400 to-blue-600";
    }
  };

  const getMedalEmoji = (index: number) => {
    switch (index) {
      case 0: return "🥇";
      case 1: return "🥈";
      case 2: return "🥉";
      default: return null;
    }
  };

  return (
    <div className="space-y-3">
      {!leaderboard ? (
        <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl p-8 text-center">
          <p className="text-white text-lg">No players yet. Be the first!</p>
        </div>
      ) : (
        leaderboard.map((player:Player, index:number) => {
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
                <div className={`shrink-0 w-12 h-12 rounded-full bg-linear-to-br ${getMedalColor(index)} flex items-center justify-center shadow-md`}>
                  {medal ? (
                    <span className="text-2xl">{medal}</span>
                  ) : (
                    <span className="text-white font-bold text-lg">#{index + 1}</span>
                  )}
                </div>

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
                  <p className="text-sm text-gray-500">Rank #{index + 1}</p>
                </div>

                <div className="shrink-0 text-right">
                  <div className="text-2xl font-bold text-gray-800">{player.score}</div>
                  <p className="text-xs text-gray-500">points</p>
                </div>
              </div>

              {index < 3 && leaderboard[0].score > 0 && (
                <div className="mt-3 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-2 bg-linear-to-r ${getMedalColor(index)} transition-all duration-500`}
                    style={{ width: `${(player.score / leaderboard[0].score) * 100}%` }}
                  />
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

export default Leaderboard;