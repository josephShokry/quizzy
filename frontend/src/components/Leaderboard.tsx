import { useState, useEffect } from 'react';
import type { Player } from '../models/player';

interface LeaderboardPage {
  leaderboard: Player[]; 
  currentPlayerId?: string;
  showPodium?: boolean; // Set to true for end-game animation
}

function Leaderboard({ leaderboard, currentPlayerId, showPodium = true }: LeaderboardPage) {
  const [showContent, setShowContent] = useState(false);
  const [showPodiumPlayers, setShowPodiumPlayers] = useState(false);
  const [showList, setShowList] = useState(false);

  useEffect(() => {
    if (showPodium) {
      // Staggered animation
      setTimeout(() => setShowContent(true), 300);
      setTimeout(() => setShowPodiumPlayers(true), 800);
      setTimeout(() => setShowList(true), 1500);
    } else {
      setShowContent(true);
      setShowPodiumPlayers(true);
      setShowList(true);
    }
  }, [showPodium]);

  const topThree = leaderboard.slice(0, 3);
  const restOfPlayers = showPodium ? leaderboard.slice(3) : leaderboard;

  const getRankStyle = (index: number) => {
    switch (index) {
      case 0: return {
        gradient: "from-yellow-400 to-yellow-600",
        ring: "ring-yellow-400",
        shadow: "shadow-yellow-400/50",
        height: "h-40",
        delay: "delay-300"
      };
      case 1: return {
        gradient: "from-gray-300 to-gray-500",
        ring: "ring-gray-400",
        shadow: "shadow-gray-400/50",
        height: "h-32",
        delay: "delay-150"
      };
      case 2: return {
        gradient: "from-orange-400 to-orange-600",
        ring: "ring-orange-400",
        shadow: "shadow-orange-400/50",
        height: "h-28",
        delay: "delay-0"
      };
      default: return {
        gradient: "from-blue-400 to-blue-600",
        ring: "ring-blue-400",
        shadow: "shadow-blue-400/50",
        height: "h-24",
        delay: ""
      };
    }
  };

  const getPodiumOrder = () => {
    if (topThree.length === 3) {
      return [topThree[1], topThree[0], topThree[2]]; // 2nd, 1st, 3rd
    } else if (topThree.length === 2) {
      return [topThree[1], topThree[0]]; // 2nd, 1st
    } else if (topThree.length === 1) {
      return [topThree[0]]; // 1st only
    }
    return [];
  };

  const podiumOrder = getPodiumOrder();

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-indigo-700 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-8 transition-all duration-700 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <div className="inline-block bg-white rounded-full p-4 mb-4 shadow-xl animate-bounce">
            <svg className="w-12 h-12 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Final Results</h1>
          <p className="text-blue-100 text-lg">🎉 Game Complete! 🎉</p>
        </div>

        {/* Podium - Top 3 */}
        {showPodium && topThree.length > 0 && (
          <div className="mb-12">
            <div className="flex items-end justify-center gap-4 mb-8">
              {podiumOrder.map((player) => {
                const actualIndex = leaderboard.findIndex(p => p.id === player.id);
                const rankStyle = getRankStyle(actualIndex);
                const isCurrentPlayer = player.id === currentPlayerId;
                const isFirst = actualIndex === 0;

                return (
                  <div
                    key={player.id}
                    className={`flex flex-col items-center transition-all duration-1000 ${showPodiumPlayers ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} ${rankStyle.delay}`}
                    style={{ 
                      width: isFirst ? '180px' : '160px',
                      transitionDelay: showPodiumPlayers ? '' : '0ms'
                    }}
                  >
                    {/* Player Card */}
                    <div className={`bg-white rounded-2xl shadow-2xl p-4 mb-3 w-full ${isCurrentPlayer ? 'ring-4 ring-yellow-300' : ''} ${isFirst ? 'scale-110' : ''}`}>
                      {/* Rank Badge at top */}
                      <div className="flex justify-center mb-3">
                        <div className={`w-12 h-12 rounded-full bg-linear-to-br ${rankStyle.gradient} flex items-center justify-center shadow-lg ${rankStyle.shadow} ring-4 ${rankStyle.ring}`}>
                          <span className="text-2xl">
                            {actualIndex === 0 && "🥇"}
                            {actualIndex === 1 && "🥈"}
                            {actualIndex === 2 && "🥉"}
                          </span>
                        </div>
                      </div>

                      {/* Avatar */}
                      <div className={`w-20 h-20 mx-auto rounded-full bg-linear-to-br ${rankStyle.gradient} flex items-center justify-center text-5xl shadow-lg ring-4 ${rankStyle.ring} mb-3`}>
                        {player.avatar || "👤"}
                      </div>

                      {/* Player Info */}
                      <div className="text-center">
                        <h3 className="text-lg font-bold text-gray-800 truncate mb-1">
                          {player.name}
                        </h3>
                        {isCurrentPlayer && (
                          <span className="inline-block bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full mb-2">
                            YOU
                          </span>
                        )}
                        <div className="text-3xl font-black text-gray-800">{player.score}</div>
                        <p className="text-xs text-gray-500">points</p>
                      </div>
                    </div>

                    {/* Podium */}
                    <div className={`w-full bg-linear-to-br ${rankStyle.gradient} ${rankStyle.height} rounded-t-xl shadow-lg flex items-center justify-center`}>
                      <span className="text-white font-black text-4xl">#{actualIndex + 1}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Confetti effect for first place */}
            {showPodiumPlayers && (
              <div className="flex justify-center gap-2 mb-8">
                {[...Array(7)].map((_, i) => (
                  <span 
                    key={i} 
                    className="text-4xl animate-bounce" 
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    {['🎊', '🎉', '✨', '🌟', '⭐', '💫', '🏆'][i]}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Rest of the leaderboard */}
        {restOfPlayers.length > 0 && (
          <div className={`max-w-4xl mx-auto transition-all duration-700 ${showList ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {showPodium && (
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Other Players</h2>
              </div>
            )}

            <div className="space-y-3">
              {restOfPlayers.map((player: Player, listIndex: number) => {
                const actualIndex = showPodium ? listIndex + 3 : listIndex;
                const isCurrentPlayer = player.id === currentPlayerId;
                const rankStyle = getRankStyle(actualIndex);
                
                return (
                  <div
                    key={player.id}
                    className={`bg-white rounded-2xl shadow-lg p-4 transition-all duration-300 ${
                      isCurrentPlayer 
                        ? 'ring-4 ring-yellow-400 scale-105' 
                        : 'hover:shadow-xl'
                    }`}
                    style={{ 
                      animationDelay: `${listIndex * 50}ms`,
                      animation: showList ? 'slideIn 0.5s ease-out forwards' : 'none'
                    }}
                  >
                    <div className="flex items-center gap-4">
                      {/* Avatar with Rank Badge */}
                      <div className="relative shrink-0">
                        {/* Avatar */}
                        <div className={`w-16 h-16 rounded-full bg-linear-to-br ${rankStyle.gradient} flex items-center justify-center text-4xl shadow-lg`}>
                          {player.avatar || "👤"}
                        </div>
                        
                        {/* Rank Number Badge - Bottom Right */}
                        <div className={`absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-linear-to-br ${rankStyle.gradient} border-3 border-white flex items-center justify-center shadow-md`}>
                          <span className="text-white font-bold text-xs">#{actualIndex + 1}</span>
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
                        <p className="text-sm text-gray-500">Rank #{actualIndex + 1}</p>
                      </div>

                      {/* Score */}
                      <div className="shrink-0 text-right">
                        <div className="text-2xl font-bold text-gray-800">{player.score}</div>
                        <p className="text-xs text-gray-500">points</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* No players message */}
        {leaderboard.length === 0 && (
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl p-8 text-center">
            <p className="text-white text-lg">No players yet. Be the first!</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}

export default Leaderboard;