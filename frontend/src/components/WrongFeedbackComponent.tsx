import { useState, useEffect } from "react";

// Wrong Feedback Component
function WrongFeedbackComponent({ correctAnswer }: { correctAnswer: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <div className={`transition-all duration-500 transform ${show ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
      <div className="bg-linear-to-r from-red-500 to-rose-600 rounded-2xl shadow-2xl p-6 text-center">
        <div className="flex justify-center mb-3">
          <div className="bg-white rounded-full p-3 animate-pulse">
            <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-2">Oops! 😕</h2>
        <p className="text-red-100 text-sm mb-3">Not quite right, but keep trying!</p>

        <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-3">
          <p className="text-white text-xs font-semibold mb-2">The correct answer is:</p>
          <div className="bg-white rounded-lg p-3">
            <p className="text-gray-800 font-bold text-base">{correctAnswer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WrongFeedbackComponent;