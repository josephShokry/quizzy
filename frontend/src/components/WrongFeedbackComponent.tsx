import { useEffect, useState } from "react";

function WrongFeedbackComponent({ correctAnswer }: { correctAnswer: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <div className={`transition-all duration-500 transform ${show ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
      <div className="bg-linear-to-r from-red-500 to-rose-600 rounded-3xl shadow-2xl p-8 text-center">
        {/* Error Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-white rounded-full p-4 animate-pulse">
            <svg 
              className="w-16 h-16 text-red-500" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={3} 
                d="M6 18L18 6M6 6l12 12" 
              />
            </svg>
          </div>
        </div>

        {/* Message */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Oops! 😕
        </h2>
        <p className="text-red-100 text-lg mb-4">
          Not quite right, but keep trying!
        </p>

        {/* Correct Answer Box */}
        <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4 mt-6">
          <p className="text-white text-sm font-semibold mb-2">
            The correct answer is:
          </p>
          <div className="bg-white rounded-xl p-4">
            <p className="text-gray-800 font-bold text-lg">
              {correctAnswer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WrongFeedbackComponent;
