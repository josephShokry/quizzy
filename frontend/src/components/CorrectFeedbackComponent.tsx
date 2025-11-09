import { useState, useEffect } from "react";

// Correct Feedback Component
function CorrectFeedbackComponent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <div className={`transition-all duration-500 transform ${show ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
      <div className="bg-linear-to-r from-green-500 to-emerald-600 rounded-2xl shadow-2xl p-6 text-center">
        <div className="flex justify-center mb-3">
          <div className="bg-white rounded-full p-3 animate-bounce">
            <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-2">Correct! 🎉</h2>
        <p className="text-green-100 text-sm">Great job! You got it right!</p>

        <div className="mt-4 flex justify-center gap-2">
          <span className="text-2xl animate-bounce" style={{ animationDelay: '0ms' }}>🎊</span>
          <span className="text-2xl animate-bounce" style={{ animationDelay: '100ms' }}>✨</span>
          <span className="text-2xl animate-bounce" style={{ animationDelay: '200ms' }}>🎉</span>
        </div>
      </div>
    </div>
  );
}

export default CorrectFeedbackComponent;