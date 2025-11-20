import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();
  const handlePlayerClick = () => {
    navigate('/player');
  };

  const handleAdminClick = () => {
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-4">
          <div className="flex items-center justify-center gap-4">
            <span className="text-5xl mb-1">🎮</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 drop-shadow-lg">
              Quizzy
            </h1>
          </div>
          <p className="text-xl text-white/90">Choose your role</p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Player Card */}
          <button
            onClick={handlePlayerClick}
            className="group bg-white rounded-3xl shadow-2xl p-12 hover:shadow-3xl hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center">
              <div className="text-8xl mb-6 group-hover:scale-110 transition-transform">
                👤
              </div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Player
              </h2>
              <div className="text-purple-600 font-semibold text-lg flex items-center gap-2 group-hover:gap-3 transition-all">
                <span>Join Game</span>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                </svg>
              </div>
            </div>
          </button>

          {/* Admin Card */}
          <button
            onClick={handleAdminClick}
            className="group bg-white rounded-3xl shadow-2xl p-12 hover:shadow-3xl hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center">
              <div className="text-8xl mb-6 group-hover:scale-110 transition-transform">
                ⚙️
              </div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Admin
              </h2>
              <div className="text-indigo-600 font-semibold text-lg flex items-center gap-2 group-hover:gap-3 transition-all">
                <span>Dashboard</span>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                </svg>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;