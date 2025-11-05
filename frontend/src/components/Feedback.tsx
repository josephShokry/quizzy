import CorrectFeedbackComponent from "./CorrectFeedbackComponent";
import WrongFeedbackComponent from "./WrongFeedbackComponent";

function Feedback({ isCorrect, correctAnswer }: { isCorrect: boolean; correctAnswer: string }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {isCorrect ? (
          <CorrectFeedbackComponent />
        ) : (
          <WrongFeedbackComponent correctAnswer={correctAnswer} />
        )}
      </div>
    </div>
  );
}

export default Feedback;
