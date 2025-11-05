import { useEffect, useState } from 'react';

interface WaitingComponentProps {
  message?: string;
  isRoundWaiting?: boolean;
}

function WaitingComponent({ 
  message = "Waiting for game to start...",
  isRoundWaiting = false
}: WaitingComponentProps) {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => {
        if (prev === '...') return '';
        return prev + '.';
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-blue bg-opacity-20 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-10">
          
          {/* Animated Icon */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              {/* Outer rotating ring */}
              <div className="absolute inset-0 animate-spin">
                <svg className="w-32 h-32" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="rgba(255, 255, 255, 0.3)"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray="70 200"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              
              {/* Middle pulsing ring */}
              <div className="absolute inset-0 animate-pulse">
                <svg className="w-32 h-32" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="35"
                    stroke="rgba(255, 255, 255, 0.2)"
                    strokeWidth="3"
                    fill="none"
                  />
                </svg>
              </div>

              {/* Center icon */}
              <div className="relative w-32 h-32 flex items-center justify-center">
                <div className="bg-white rounded-full p-6 shadow-lg">
                  {isRoundWaiting ? (
                    // Checkmark for answered questions
                    <svg 
                      className="w-12 h-12 text-green-500" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={3} 
                        d="M5 13l4 4L19 7" 
                      />
                    </svg>
                  ) : (
                    // Hourglass for game start
                    <svg 
                      className="w-12 h-12 text-blue-500 animate-bounce" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M6 2v6h.01L6 8.01 10 12l-4 4 .01.01H6V22h12v-5.99h-.01L18 16l-4-4 4-3.99-.01-.01H18V2H6zm10 14.5V20H8v-3.5l4-4 4 4zm-4-5l-4-4V4h8v3.5l-4 4z" />
                    </svg>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              {message}
              <span className="inline-block w-8 text-left">{dots}</span>
            </h2>
            
            {isRoundWaiting && (
              <p className="text-blue-100 text-lg">
                Answer submitted! Waiting for other players
              </p>
            )}
          </div>

          {/* Loading dots indicator */}
          <div className="flex justify-center gap-2">
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>

          {/* Tips for waiting */}
          <div className="mt-8 text-center">
            <p className="text-blue-100 text-sm">
              {isRoundWaiting 
                ? "Great job! Get ready for the next question" 
                : "Get ready to show your knowledge!"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WaitingComponent;