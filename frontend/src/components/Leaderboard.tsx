import type { Player } from "../models/player";

export function Leaderboard({ leaderboard, currentPlayerId }: { leaderboard: Player[]; currentPlayerId?: string }) {
  const getRankStyle = (index: number) => {
    switch (index) {
      case 0: return {
        gradient: "from-yellow-400 to-yellow-600",
        ring: "ring-yellow-400",
        shadow: "shadow-yellow-400/50"
      };
      case 1: return {
        gradient: "from-gray-300 to-gray-500",
        ring: "ring-gray-400",
        shadow: "shadow-gray-400/50"
      };
      case 2: return {
        gradient: "from-orange-400 to-orange-600",
        ring: "ring-orange-400",
        shadow: "shadow-orange-400/50"
      };
      default: return {
        gradient: "from-blue-400 to-blue-600",
        ring: "ring-blue-400",
        shadow: "shadow-blue-400/50"
      };
    }
  };

  return (
    <div className="space-y-3">
      {!leaderboard ? (
        <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl p-8 text-center">
          <p className="text-white text-lg">No players yet. Be the first!</p>
        </div>
      ) : (
        leaderboard.map((player: Player, index: number) => {
          const isCurrentPlayer = player.id === currentPlayerId;
          const rankStyle = getRankStyle(index);
          const isTopThree = index < 3;
          
          return (
            <div
              key={player.id}
              className={`bg-white rounded-2xl shadow-lg p-4 transition-all duration-300 ${
                isCurrentPlayer 
                  ? 'ring-4 ring-yellow-400 scale-105' 
                  : 'hover:shadow-xl'
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Avatar with Rank Badge */}
                <div className="relative shrink-0">
                  {/* Avatar */}
                  <div className={`w-16 h-16 rounded-full bg-linear-to-br ${rankStyle.gradient} flex items-center justify-center text-4xl shadow-lg ${isTopThree ? rankStyle.shadow : ''} ${isTopThree ? `ring-4 ${rankStyle.ring}` : ''}`}>
                    {player.avatar || "👤"}
                  </div>
                  
                  {/* Rank Number Badge - Bottom Right */}
                  <div className={`absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-linear-to-br ${rankStyle.gradient} border-3 border-white flex items-center justify-center shadow-md`}>
                    <span className="text-white font-bold text-xs">#{index + 1}</span>
                  </div>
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
                    {isTopThree ? (
                      <>
                        {index === 0 && "🥇 Champion"}
                        {index === 1 && "🥈 Runner-up"}
                        {index === 2 && "🥉 Third Place"}
                      </>
                    ) : (
                      `Rank #${index + 1}`
                    )}
                  </p>
                </div>

                {/* Score */}
                <div className="shrink-0 text-right">
                  <div className="text-2xl font-bold text-gray-800">{player.score}</div>
                  <p className="text-xs text-gray-500">points</p>
                </div>
              </div>

              {/* Progress Bar for Top 3 */}
              {isTopThree && leaderboard[0].score > 0 && (
                <div className="mt-3 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-2 bg-linear-to-r ${rankStyle.gradient} transition-all duration-500`}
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