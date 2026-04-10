import React, { useState } from "react";

interface FillingBlankGameProps {
  questions: Array<{
    id: number;
    sentence: string;
    options: string[];
    correctAnswer: string;
    image: string;
  }>;
  onComplete: (score: number) => void;
}

export default function FillingBlankGame({
  questions,
  onComplete,
}: FillingBlankGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (answer: string) => {
    if (showFeedback) return;

    setSelectedAnswer(answer);
    const correct = answer === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      onComplete(score + (isCorrect ? 1 : 0));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-lg font-bold text-green-700">
              第 {currentIndex + 1}/{questions.length} 題
            </span>
            <span className="text-lg font-bold text-blue-700">
              得分: {score}
            </span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-4">
            <div
              className="bg-gradient-to-r from-green-500 to-blue-500 h-4 rounded-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">{currentQuestion.image}</div>
            <p className="text-xl font-semibold text-gray-700">填上正確的詞語</p>
            <p className="text-3xl font-bold text-gray-800 my-6 leading-relaxed">
              {currentQuestion.sentence.split("_______").map((part, index) => (
                <React.Fragment key={index}>
                  {part}
                  {index < currentQuestion.sentence.split("_______").length - 1 && (
                    <span className="bg-yellow-200 px-3 py-1 rounded inline-block mx-2">
                      ____
                    </span>
                  )}
                </React.Fragment>
              ))}
            </p>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 gap-4">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                disabled={showFeedback}
                className={`p-4 rounded-lg font-bold text-lg transition-all duration-300 ${
                  selectedAnswer === option
                    ? isCorrect
                      ? "bg-green-400 text-white scale-105"
                      : "bg-red-400 text-white scale-105"
                    : showFeedback && option === currentQuestion.correctAnswer
                      ? "bg-green-400 text-white"
                      : "bg-green-200 text-green-900 hover:bg-green-300"
                } ${showFeedback ? "cursor-not-allowed" : "cursor-pointer"}`}
              >
                {option}
              </button>
            ))}
          </div>

          {/* Feedback */}
          {showFeedback && (
            <div
              className={`mt-6 p-4 rounded-lg text-center font-bold text-lg ${
                isCorrect
                  ? "bg-green-200 text-green-800"
                  : "bg-red-200 text-red-800"
              }`}
            >
              {isCorrect
                ? `✓ 正確！答案是「${currentQuestion.correctAnswer}」`
                : `✗ 不對呢！正確答案是「${currentQuestion.correctAnswer}」`}
            </div>
          )}
        </div>

        {/* Next Button */}
        {showFeedback && (
          <div className="flex justify-center">
            <button
              onClick={handleNext}
              className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 hover:scale-105"
            >
              {currentIndex + 1 === questions.length ? "完成！" : "下一題"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
