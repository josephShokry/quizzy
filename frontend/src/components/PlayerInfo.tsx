import { useState } from "react";
import { apiService } from "../services/websocketService";

interface PlayerInfoProps {
  onPlayerInfoSubmit: (player: { id: string; name: string; score: number }) => void;
}

function PlayerInfo({ onPlayerInfoSubmit }: PlayerInfoProps) {
  const [playerName, setPlayerName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!playerName.trim()) return;
    
    setIsLoading(true);
    try {
      const playerId = await apiService.registerPlayer(playerName);
      onPlayerInfoSubmit({ id: playerId, name: playerName, score: 0 });
    } catch (error) {
      console.error('Registration error:', error);
      alert('Failed to register. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && playerName.trim() && !isLoading) {
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
          {/* Logo/Title */}
          <div className="text-center mb-8">
            <div className="inline-block bg-linear-to-r from-purple-600 to-blue-600 rounded-full p-4 mb-4">
              <svg 
                className="w-12 h-12 text-white" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome!</h1>
            <p className="text-gray-600">Enter your name to start playing</p>
          </div>

          {/* Input Section */}
          <div className="space-y-6">
            <div>
              <label 
                htmlFor="playerName" 
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Player Name
              </label>
              <input
                id="playerName"
                type="text"
                placeholder="Enter your name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none text-lg transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                maxLength={20}
                autoFocus
              />
              {playerName.trim() && (
                <p className="mt-2 text-sm text-gray-500">
                  {playerName.length}/20 characters
                </p>
              )}
            </div>

            <button
              onClick={handleSubmit}
              disabled={!playerName.trim() || isLoading}
              className="w-full bg-linear-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle 
                      className="opacity-25" 
                      cx="12" 
                      cy="12" 
                      r="10" 
                      stroke="currentColor" 
                      strokeWidth="4"
                      fill="none"
                    />
                    <path 
                      className="opacity-75" 
                      fill="currentColor" 
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Joining...
                </span>
              ) : (
                'Start Playing'
              )}
            </button>
          </div>

          {/* Optional: Terms or info */}
          <p className="text-center text-sm text-gray-500 mt-6">
            By joining, you agree to have fun! 🎮
          </p>
        </div>
      </div>
    </div>
  );
}

export default PlayerInfo;