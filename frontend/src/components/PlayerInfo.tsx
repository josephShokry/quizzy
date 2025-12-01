import { useState } from "react";
import { apiService } from "../services/websocketService";
import type { Player } from "../models/player";
import { getPlayerIdFromLocalStorage } from "../services/LocalStorageService";

interface PlayerInfoProps {
  onPlayerInfoSubmit: (roomId: string, player: Player) => void;
}

// Avatar options - you can customize these with different emoji or use image URLs
const AVATARS = [
  "😎", "🤓", "🤣", "🥸", "😜", "🤠", "😇",
  "👦", "🧒", "🙃", "😈", "🤪", "🫣", "🤷‍♂️",
  "👻", "🤡", "🧙‍♂️", "🦸‍♂️", "🕺", "💂‍♂️", "🦊"
];

function PlayerInfo({ onPlayerInfoSubmit }: PlayerInfoProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [roomId, setRoomId] = useState("");
  const [player, setPlayer] = useState<Player>({id: getPlayerIdFromLocalStorage(), name: '', score: 0, avatar: AVATARS[0]});

  const handleSubmit = async () => {
    if (!player.name.trim() || !player.avatar || roomId.length !== 4) return;
    
    setIsLoading(true);
    try {
      apiService.registerPlayer(roomId, player);
      onPlayerInfoSubmit(roomId, player);
    } catch (error) {
      console.error('Registration error:', error);
      alert('Failed to register. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && player.name.trim() && roomId.length === 4 && !isLoading) {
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
              <div className="text-4xl">{player.avatar}</div>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome!</h1>
            <p className="text-gray-600">Enter room details to join</p>
          </div>

          {/* Input Section */}
          <div className="space-y-4">
            {/* Room ID Input */}
            <div>
              <label 
                htmlFor="roomId" 
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Room Code
              </label>
              <input
                id="roomId"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="1234"
                value={roomId}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '');
                  setRoomId(value);
                }}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none text-2xl font-bold text-center tracking-widest transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                maxLength={4}
                autoFocus
              />
              {roomId && roomId.length < 4 && (
                <p className="mt-2 text-sm text-gray-500 text-center">
                  {roomId.length}/4 digits
                </p>
              )}
            </div>
            
            {/* Name Input */}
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
                value={player.name}
                onChange={(e) => setPlayer(prev => ({...prev, name: e.target.value}))}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none text-lg transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                maxLength={20}
              />
              {player.name.trim() && (
                <p className="mt-2 text-sm text-gray-500">
                  {player.name.length}/20 characters
                </p>
              )}
            </div>
            
            {/* Avatar Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Choose Your Avatar
              </label>
              <div className="grid grid-cols-7 gap-2 max-h-48 overflow-y-auto p-2 border-2 border-gray-200 rounded-xl">
                {AVATARS.map((avatar) => (
                  <button
                    key={avatar}
                    type="button"
                    onClick={() => setPlayer(prev => ({...prev, avatar}))}
                    disabled={isLoading}
                    className={`
                      aspect-square rounded-lg text-2xl flex items-center justify-center
                      transition-all duration-200 hover:scale-110
                      ${player.avatar === avatar 
                        ? 'bg-linear-to-r from-purple-600 to-blue-600 shadow-lg scale-110' 
                        : 'bg-gray-100 hover:bg-gray-200'
                      }
                      disabled:opacity-50 disabled:cursor-not-allowed
                    `}
                  >
                    {avatar}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={!player.name.trim() || roomId.length !== 4 || isLoading}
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
                'Join Room'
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