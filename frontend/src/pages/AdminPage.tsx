import { useEffect, useState } from 'react';
import CSVUploader from '../components/CSVUploader';
import GameControls from '../components/GameControls';
import GameStatsPanel from '../components/GameStatePanel';
import { closeGameHttpRequest, createNewGameHttpRequest, getGameStatusHttpRequest, sendEndGameHttpRequest, sendPauseGameHttpRequest, sendResumeGameHttpRequest, sendStartGameHttpRequest } from '../services/AdminService';
import { useLeaderboard } from '../hooks/useLeaderboard';
import { useWebSocket } from '../hooks/useWebSocket';
import { useGameState } from '../hooks/useGameState';
import Leaderboard from '../components/Leaderboard';
import { useNavigate } from 'react-router-dom';

type GameStatus = 'NOT_STARTED' | 'RUNNING' | 'STOPPED' | 'ENDED'

function AdminPage() {
  const [gameStatus, setGameStatus] = useState<GameStatus>('NOT_STARTED');
  const [gameId, setGameId] = useState<string | null>(localStorage.getItem('gameId'));
  const [isCreatingRoom, setIsCreatingRoom] = useState(false);
  const [isClosingRoom, setIsClosingRoom] = useState(false);
  const leaderboard = useLeaderboard();
  const state = useGameState();
  const { } = useWebSocket();
  const navigator = useNavigate();

  useEffect(() => {
    if (gameId) {
      getGameStatusHttpRequest().then(data => {
        setGameStatus(data);
        console.log(data);
      }).catch(error => {
        console.error('Error fetching initial game status:', error);
      });
    }
  }, [gameId]);

  const handleCreateRoom = async () => {
    setIsCreatingRoom(true);
    try {
      const newGameId = await createNewGameHttpRequest();
      console.log(newGameId)
      setGameId(newGameId);
      console.log('Room created with ID:', newGameId);
    } catch (error) {
      console.error('Error creating room:', error);
      alert('Failed to create room. Please try again.');
    } finally {
      setIsCreatingRoom(false);
    }
  };

  const handleCloseRoom = async () => {
    if (!confirm('Are you sure you want to close this room? This action cannot be undone.')) {
      return;
    }
    
    setIsClosingRoom(true);
    try {
      closeGameHttpRequest();
      navigator(0)
    } catch (error) {
      console.error('Error closing room:', error);
      alert('Failed to close room. Please try again.');
    } finally {
      setIsClosingRoom(false);
    }
  };

  const handleStartGame = () => {
    setGameStatus('RUNNING');
    console.log('Game started');
    sendStartGameHttpRequest();
  };

  const handlePauseGame = () => {
    setGameStatus('STOPPED');
    console.log('Game paused');
    sendPauseGameHttpRequest();
  };

  const handleResumeGame = () => {
    setGameStatus('RUNNING');
    console.log('Game resumed');
    sendResumeGameHttpRequest();
  };

  const handleEndGame = () => {
    setGameStatus('ENDED');
    console.log('Game ended');
    sendEndGameHttpRequest();
  };

  const handleCSVUpload = async (file: File) => {
    console.log('Uploading CSV:', file.name);
    const formData = new FormData();
    formData.append('file', file);
    const response = await fetch(`http://${import.meta.env.VITE_BACKEND_URL}/api/admin/game/${gameId}/upload-questions`, {
      method: 'POST',
      body: formData
    });
    const data = await response.json();
    console.log('Upload response:', data);
  };

  // Show create room view if no game ID exists
  if (!gameId) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center">
          <div className="text-7xl mb-6">🎮</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Create a Room</h1>
          <p className="text-gray-600 mb-8">Start a new quiz game session</p>
          <button
            onClick={handleCreateRoom}
            disabled={isCreatingRoom}
            className="w-full bg-linear-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isCreatingRoom ? (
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
                Creating Room...
              </span>
            ) : (
              'Create Room'
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between bg-white rounded-2xl shadow-lg p-4 md:p-6 gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-linear-to-br from-purple-500 to-blue-500 rounded-xl p-3">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Admin Dashboard</h1>
              <p className="text-sm md:text-base text-gray-600">Quiz Game Control Center</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4 w-full md:w-auto">
            <div className="bg-linear-to-r from-purple-100 to-blue-100 rounded-xl px-4 py-2 w-full md:w-auto">
              <p className="text-xs text-gray-600">Room ID</p>
              <p className="text-sm md:text-base font-bold text-gray-800 font-mono">{gameId}</p>
            </div>
            <button
              onClick={handleCloseRoom}
              disabled={isClosingRoom}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              title="Close Room"
            >
              {isClosingRoom ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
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
                  <span className="hidden md:inline">Closing...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                  <span className="hidden md:inline">Close Room</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="mb-6">
        <GameStatsPanel state={state} />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Leaderboard */}
        <div className="lg:col-span-1 bg-linear-to-br from-purple-600 via-blue-600 to-indigo-700 rounded-2xl shadow-lg p-6">
          <Leaderboard leaderboard={leaderboard || []} showPodium={false}/>
        </div>

        {/* Right Column - Controls & Upload */}
        <div className="lg:col-span-2 space-y-6">
          <GameControls
            status={gameStatus}
            onStart={handleStartGame}
            onPause={handlePauseGame}
            onResume={handleResumeGame}
            onEnd={handleEndGame}
          />
          
          <CSVUploader onUpload={handleCSVUpload} />
        </div>
      </div>
    </div>
  );
}

export default AdminPage;