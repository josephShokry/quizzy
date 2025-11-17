import { useState, useEffect } from "react";

interface AnswerStat {
  answer: string;
  percentage: number;
  count: number;
}

interface AnswerStatsFeedbackProps {
  answerStats: AnswerStat[];
  userAnswerIndex: number;
  correctAnswerIndex: number;
}

function AnswerStatsFeedback({ answerStats, userAnswerIndex, correctAnswerIndex }: AnswerStatsFeedbackProps) {
  const [show, setShow] = useState(false);
  const [animatedPercentages, setAnimatedPercentages] = useState<number[]>([]);
  const isCorrect = userAnswerIndex === correctAnswerIndex;

  useEffect(() => {
    setShow(true);
    // Animate percentages
    const timer = setTimeout(() => {
      setAnimatedPercentages(answerStats.map(stat => stat.percentage));
    }, 300);
    return () => clearTimeout(timer);
  }, [answerStats]);

  const getCardStyle = (answerIndex: number) => {
    const isUserAnswer = answerIndex === userAnswerIndex;
    const isCorrectAnswer = answerIndex === correctAnswerIndex;

    if (isCorrectAnswer && isUserAnswer) {
      return {
        baseGradient: "from-green-400 to-emerald-500",
        overlayGradient: "from-green-500 to-emerald-600",
        ring: "ring-4 ring-green-300",
        shadow: "shadow-2xl shadow-green-500/50",
        textColor: "text-white",
        badgeBg: "bg-white",
        badgeText: "text-green-600",
      };
    } else if (isCorrectAnswer) {
      return {
        baseGradient: "from-green-800 to-emerald-500",
        overlayGradient: "from-green-500 to-emerald-600",
        ring: "ring-4 ring-green-300",
        shadow: "shadow-xl shadow-green-500/40",
        textColor: "text-white",
        badgeBg: "bg-white",
        badgeText: "text-green-600",
      };
    } else if (isUserAnswer) {
      return {
        baseGradient: "from-red-800 to-rose-500",
        overlayGradient: "from-red-500 to-rose-600",
        ring: "ring-4 ring-red-300",
        shadow: "shadow-xl shadow-red-500/40",
        textColor: "text-white",
        badgeBg: "bg-white",
        badgeText: "text-red-600",
      };
    } else {
      return {
        baseGradient: "from-gray-800 to-gray-400",
        overlayGradient: "from-gray-400 to-gray-500",
        ring: "",
        shadow: "shadow-md",
        textColor: "text-white",
        badgeBg: "bg-white bg-opacity-80",
        badgeText: "text-gray-700",
      };
    }
  };

  const getLabel = (answerIndex: number) => {
    const isUserAnswer = answerIndex === userAnswerIndex;
    const isCorrectAnswer = answerIndex === correctAnswerIndex;

    if (isCorrectAnswer && isUserAnswer) {
      return (
        <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">
          YOUR ANSWER ✓
        </span>
      );
    } else if (isCorrectAnswer) {
      return (
        <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">
          CORRECT ✓
        </span>
      );
    } else if (isUserAnswer) {
      return (
        <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-1 rounded-full">
          YOUR ANSWER
        </span>
      );
    }
    return null;
  };

  return (
    <div className={`transition-all duration-500 transform ${show ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
      <div className="bg-white rounded-2xl shadow-2xl p-6">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <div className={`rounded-full p-3 ${isCorrect ? 'bg-green-500' : 'bg-red-500'} shadow-lg`}>
              {isCorrect ? (
                <svg className="w-10 h-10 text-white animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-10 h-10 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </div>
          </div>
          <h2 className={`text-2xl font-bold mb-2 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
            {isCorrect ? 'Correct! 🎉' : 'Oops! 😕'}
          </h2>
          <p className="text-gray-600 text-sm">
            {isCorrect ? 'Great job! You got it right!' : 'Not quite, but keep trying!'}
          </p>
          
          {isCorrect && (
            <div className="mt-3 flex justify-center gap-2">
              <span className="text-2xl animate-bounce" style={{ animationDelay: '0ms' }}>🎊</span>
              <span className="text-2xl animate-bounce" style={{ animationDelay: '100ms' }}>✨</span>
              <span className="text-2xl animate-bounce" style={{ animationDelay: '200ms' }}>🎉</span>
            </div>
          )}
        </div>

        {/* Answer Statistics */}
        <div className="space-y-3">
          {answerStats.map((stat, index) => {
            const style = getCardStyle(index);
            const percentage = animatedPercentages[index] || 0;

            return (
              <div
                key={index}
                className={`relative overflow-hidden rounded-xl ${style.ring} ${style.shadow} transition-all duration-500`}
              >
                {/* Background with percentage fill */}
                <div 
                  className={`absolute inset-0 bg-linear-to-r ${style.overlayGradient} transition-all duration-1000 ease-out`}
                  style={{ width: `${percentage}%` }}
                />
                
                {/* Base background for unfilled area */}
                <div className={`absolute inset-0 bg-linear-to-r ${style.baseGradient} opacity-40`} />

                {/* Content */}
                <div className="relative z-10 p-4">
                  <div className="flex items-center gap-3">

                    {/* Answer text */}
                    <div className="flex-1 min-w-0">
                      <span className={`font-bold text-lg truncate block ${style.textColor} drop-shadow-md`}>
                        {stat.answer}
                      </span>
                      <div className="flex items-center gap-2 mt-1">
                        {getLabel(index)}
                      </div>
                    </div>

                    {/* Percentage */}
                    <span className={`flex flex-col items-center text-3xl font-black ${style.textColor} drop-shadow-lg ml-3`}>
                      {percentage.toFixed(0)}%
                      <span className={`text-sm ${style.textColor} opacity-90 `}>
                        {stat.count} {stat.count === 1 ? 'vote' : 'votes'}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default AnswerStatsFeedback;