
type GameStatus = 'idle' | 'running' | 'paused' | 'ended';

function GameControls({ 
  status, 
  onStart, 
  onPause, 
  onResume, 
  onEnd 
}: { 
  status: GameStatus;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onEnd: () => void;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Game Controls</h2>
      
      <div className="flex items-center gap-4">
        {/* Game Status Badge */}
        <div className={`px-4 py-2 rounded-full font-semibold ${
          status === 'idle' ? 'bg-gray-200 text-gray-700' :
          status === 'running' ? 'bg-green-100 text-green-700' :
          status === 'paused' ? 'bg-yellow-100 text-yellow-700' :
          'bg-red-100 text-red-700'
        }`}>
          Status: {status.toUpperCase()}
        </div>

        {/* Control Buttons */}
        <div className="flex gap-3 flex-1 justify-end">
          {status === 'idle' && (
            <button
              onClick={onStart}
              className="flex items-center gap-2 bg-linear-to-r from-green-500 to-green-600 text-white font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Start Game
            </button>
          )}

          {status === 'running' && (
            <button
              onClick={onPause}
              className="flex items-center gap-2 bg-linear-to-r from-yellow-500 to-yellow-600 text-white font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
              Pause Game
            </button>
          )}

          {status === 'paused' && (
            <button
              onClick={onResume}
              className="flex items-center gap-2 bg-linear-to-r from-blue-500 to-blue-600 text-white font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Resume Game
            </button>
          )}

          {(status === 'running' || status === 'paused') && (
            <button
              onClick={onEnd}
              className="flex items-center gap-2 bg-linear-to-r from-red-500 to-red-600 text-white font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 6h12v12H6z" />
              </svg>
              End Game
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default GameControls;