import { useEffect, useState } from 'react';
import CSVUploader from '../components/CSVUploader';
import GameControls from '../components/GameControls';
import GameStatsPanel from '../components/GameStatePanel';
import { getGameStatusHttpRequest, sendEndGameHttpRequest, sendPauseGameHttpRequest, sendResumeGameHttpRequest, sendStartGameHttpRequest } from '../services/AdminService';
import { useLeaderboard } from '../hooks/useLeaderboard';
import { useWebSocket } from '../hooks/useWebSocket';
import { useGameState } from '../hooks/useGameState';
import Leaderboard from '../components/Leaderboard';

type GameStatus = 'NOT_STARTED' | 'RUNNING' | 'STOPPED' | 'ENDED'

function AdminPage() {
  const [gameStatus, setGameStatus] = useState<GameStatus>('NOT_STARTED');
  const leaderboard = useLeaderboard();
  const state = useGameState();
  const { } = useWebSocket();

  useEffect(() => {
    getGameStatusHttpRequest().then(data => {
      setGameStatus(data);
      console.log(data);
    }).catch(error => {
      console.error('Error fetching initial game status:', error);
    });
  }, []);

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
    const response = await fetch(`http://${import.meta.env.VITE_BACKEND_URL}/api/admin/upload-questions`, {
      method: 'POST',
      body: formData
    });
    const data = await response.json();
    console.log('Upload response:', data);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-4">
            <div className="bg-linear-to-br from-purple-500 to-blue-500 rounded-xl p-3">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
              <p className="text-gray-600">Quiz Game Control Center</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Last updated</p>
            <p className="text-lg font-semibold text-gray-800">{new Date().toLocaleTimeString()}</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="mb-6">
        <GameStatsPanel state={state} />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Leaderboard */}
        <div className="col-span-1 bg-linear-to-br from-purple-600 via-blue-600 to-indigo-700 rounded-2xl shadow-lg p-6">
          <Leaderboard leaderboard={leaderboard || []} showPodium={false}/>
        </div>

        {/* Right Column - Controls & Upload */}
        <div className="col-span-2 space-y-6">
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