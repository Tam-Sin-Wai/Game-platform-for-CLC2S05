import React, { useState } from "react";

interface HaveSentencesGameProps {
  questions: Array<{
    id: number;
    sentence: string;
    blanks: number;
    answers: string[][];
    hints: string[];
  }>;
  onComplete: (score: number) => void;
}

export default function HaveSentencesGame({
  questions,
  onComplete,
}: HaveSentencesGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentQuestion = questions[currentIndex];
  const allValidAnswers = currentQuestion.answers;
  const availableWords = ["武術班", "籃球", "繪畫", "象棋", "笛子", "書法"];

  const handleSelectWord = (word: string) => {
    if (showFeedback) return;
    if (selectedAnswers.includes(word)) return;
    if (selectedAnswers.length >= currentQuestion.blanks) return;

    setSelectedAnswers([...selectedAnswers, word]);
  };

  const handleRemoveWord = (index: number) => {
    if (showFeedback) return;
    setSelectedAnswers(selectedAnswers.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (selectedAnswers.length < currentQuestion.blanks) return;
    if (showFeedback) return;

    const isCorrectAnswer = allValidAnswers.some(
      (validSet) =>
        JSON.stringify(validSet.sort()) ===
        JSON.stringify(selectedAnswers.slice().sort())
    );

    setIsCorrect(isCorrectAnswer);
    setShowFeedback(true);

    if (isCorrectAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswers([]);
      setShowFeedback(false);
    } else {
      onComplete(score + (isCorrect ? 1 : 0));
    }
  };

  const sentenceParts = currentQuestion.sentence.split("______");

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-lg font-bold text-pink-700">
              第 {currentIndex + 1}/{questions.length} 題
            </span>
            <span className="text-lg font-bold text-purple-700">
              得分: {score}
            </span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-4">
            <div
              className="bg-gradient-to-r from-pink-500 to-purple-500 h-4 rounded-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-700 mb-6 text-center">
            選擇合適的詞語，完成「有的...有的...」句式
          </h2>

          {/* Sentence Display */}
          <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-6 rounded-lg mb-8">
            <p className="text-2xl font-bold text-gray-800 leading-relaxed text-center">
              {sentenceParts.map((part, index) => (
                <React.Fragment key={index}>
                  <span>{part}</span>
                  {index < sentenceParts.length - 1 && (
                    <span className="inline-block mx-2 bg-yellow-300 px-3 py-1 rounded-lg text-lg min-w-20">
                      {selectedAnswers[index] ? (
                        <span className="text-green-700 font-bold">
                          {selectedAnswers[index]}
                        </span>
                      ) : (
                        "?"
                      )}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </p>
          </div>

          {/* Selected Words Display */}
          {selectedAnswers.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-600 mb-2">已選擇的詞語：</p>
              <div className="flex flex-wrap gap-2">
                {selectedAnswers.map((word, index) => (
                  <button
                    key={index}
                    onClick={() => handleRemoveWord(index)}
                    className="bg-green-400 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-500 transition-all"
                  >
                    {word} ✕
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Available Words */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-gray-600 mb-2">選擇詞語：</p>
            <div className="grid grid-cols-2 gap-3">
              {availableWords.map((word, index) => (
                <button
                  key={index}
                  onClick={() => handleSelectWord(word)}
                  disabled={
                    showFeedback || selectedAnswers.includes(word)
                      ? true
                      : false
                  }
                  className={`p-3 rounded-lg font-bold text-lg transition-all ${
                    selectedAnswers.includes(word)
                      ? "bg-gray-300 text-gray-500"
                      : "bg-pink-300 text-pink-900 hover:bg-pink-400"
                  } ${
                    showFeedback ? "cursor-not-allowed" : "cursor-pointer"
                  }`}
                >
                  {word}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          {!showFeedback && (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswers.length < currentQuestion.blanks}
              className={`w-full py-3 px-4 rounded-lg font-bold text-lg transition-all ${
                selectedAnswers.length === currentQuestion.blanks
                  ? "bg-purple-500 hover:bg-purple-600 text-white cursor-pointer"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              送出答案
            </button>
          )}

          {/* Feedback */}
          {showFeedback && (
            <div
              className={`p-4 rounded-lg text-center font-bold text-lg ${
                isCorrect
                  ? "bg-green-200 text-green-800"
                  : "bg-red-200 text-red-800"
              }`}
            >
              {isCorrect ? (
                <div>
                  ✓ 正確！
                  <p className="text-sm mt-2">
                    答案：{selectedAnswers.join("、")}
                  </p>
                </div>
              ) : (
                <div>
                  ✗ 再試一試
                  <p className="text-sm mt-2">
                    正確答案：{allValidAnswers[0].join("、")}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Next Button */}
        {showFeedback && (
          <div className="flex justify-center">
            <button
              onClick={handleNext}
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 hover:scale-105"
            >
              {currentIndex + 1 === questions.length ? "完成！" : "下一題"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
