import { useState } from "react";
import type { Question } from "../models/question";

function QuestionComponent({ 
  question, 
  onAnswerSelect 
}: { 
  question: Question;
  onAnswerSelect: (answer: string, index: number) => void;
}) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleChoiceClick = (choice: string, index: number) => {
    setSelectedAnswer(index);
    onAnswerSelect(choice, index);
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 text-center leading-relaxed">
          {question.questionText}
        </h2>
      </div>

      <div className="space-y-3">
        {question.choices.map((choice, index) => (
          <button
            key={index}
            onClick={() => handleChoiceClick(choice, index)}
            className={`w-full p-4 rounded-xl font-semibold text-left transition-all duration-200 active:scale-95 ${
              selectedAnswer === index
                ? 'bg-blue-500 text-white shadow-lg scale-105'
                : 'bg-white text-gray-800 hover:bg-blue-50 hover:shadow-md'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 font-bold text-sm">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="flex-1">{choice}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}


export default QuestionComponent;
