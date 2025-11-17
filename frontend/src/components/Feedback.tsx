import AnswerStatsFeedback from './AnswerStatsFeedback';

interface AnswerStat {
  answer: string;
  percentage: number;
  count: number;
}

interface FeedbackWithLeaderboardProps {
  correctAnswerIndex: number;
  userAnswerIndex: number;
  answerStats: AnswerStat[];
}

function FeedbackWithLeaderboard({ 
  correctAnswerIndex, 
  userAnswerIndex,
  answerStats
}: FeedbackWithLeaderboardProps) {
  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 via-blue-600 to-indigo-700 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column - Feedback (1/3 width) */}
          <div className="lg:col-span-1 flex items-start justify-center pt-8">
            <div className="w-full max-w-sm">
              <AnswerStatsFeedback 
                answerStats={answerStats}
                userAnswerIndex={userAnswerIndex}
                correctAnswerIndex={correctAnswerIndex}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeedbackWithLeaderboard;