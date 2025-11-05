import { useEffect, useState } from "react";

function CorrectFeedbackComponent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <div className={`transition-all duration-500 transform ${show ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl shadow-2xl p-8 text-center">
        {/* Success Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-white rounded-full p-4 animate-bounce">
            <svg 
              className="w-16 h-16 text-green-500" 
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
          </div>
        </div>

        {/* Message */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Correct! 🎉
        </h2>
        <p className="text-green-100 text-lg">
          Great job! You got it right!
        </p>

        {/* Confetti effect */}
        <div className="mt-6 flex justify-center gap-2">
          <span className="text-3xl animate-bounce" style={{ animationDelay: '0ms' }}>🎊</span>
          <span className="text-3xl animate-bounce" style={{ animationDelay: '100ms' }}>✨</span>
          <span className="text-3xl animate-bounce" style={{ animationDelay: '200ms' }}>🎉</span>
        </div>
      </div>
    </div>
  );
}

export default CorrectFeedbackComponent;