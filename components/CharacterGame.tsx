import React, { useState } from "react";

interface CharacterGameProps {
  characters: Array<{
    character: string;
    pinyin: string;
    meaning: string;
    stroke: number;
  }>;
  onComplete: (score: number) => void;
}

export default function CharacterGame({
  characters,
  onComplete,
}: CharacterGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentCharacter = characters[currentIndex];

  const handleAnswer = (isCorrect: boolean) => {
    if (answered) return;

    setIsCorrect(isCorrect);
    setAnswered(true);

    if (isCorrect) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < characters.length) {
      setCurrentIndex(currentIndex + 1);
      setShowMeaning(false);
      setAnswered(false);
    } else {
      onComplete(score);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-red-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-lg font-bold text-orange-700">
              第 {currentIndex + 1}/{characters.length} 個字
            </span>
            <span className="text-lg font-bold text-red-700">
              得分: {score}
            </span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-4">
            <div
              className="bg-gradient-to-r from-orange-500 to-red-500 h-4 rounded-full transition-all duration-300"
              style={{
                width: `${((currentIndex + 1) / characters.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        {/* Character Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="text-center">
            {/* Big Character Display */}
            <div className="text-9xl font-bold text-orange-600 mb-6 font-serif">
              {currentCharacter.character}
            </div>

            {/* Character Info */}
            <div className="mb-6 bg-orange-50 p-4 rounded-lg">
              <p className="text-xl text-gray-700 mb-2">
                讀音：<span className="font-bold text-orange-600">{currentCharacter.pinyin}</span>
              </p>
              <p className="text-xl text-gray-700">
                筆畫數：<span className="font-bold text-orange-600">{currentCharacter.stroke}</span>
              </p>
            </div>

            {/* Meaning Button */}
            {!showMeaning && (
              <button
                onClick={() => setShowMeaning(true)}
                className="bg-orange-400 hover:bg-orange-500 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 mb-6"
              >
                看看意思
              </button>
            )}

            {/* Meaning Display */}
            {showMeaning && (
              <div className="mb-6">
                <div className="bg-yellow-200 p-6 rounded-lg mb-6">
                  <p className="text-3xl font-bold text-gray-800">
                    意思：{currentCharacter.meaning}
                  </p>
                </div>

                {/* Feedback Section */}
                {!answered && (
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => handleAnswer(true)}
                      className="bg-green-400 hover:bg-green-500 text-white font-bold py-3 px-6 rounded-lg text-lg transition-all duration-300"
                    >
                      ✓ 我認識
                    </button>
                    <button
                      onClick={() => handleAnswer(false)}
                      className="bg-purple-400 hover:bg-purple-500 text-white font-bold py-3 px-6 rounded-lg text-lg transition-all duration-300"
                    >
                      下次記住
                    </button>
                  </div>
                )}

                {answered && (
                  <div className="mb-6">
                    <div
                      className={`p-4 rounded-lg text-center font-bold text-lg ${
                        isCorrect
                          ? "bg-green-200 text-green-800"
                          : "bg-purple-200 text-purple-800"
                      }`}
                    >
                      {isCorrect ? "✓ 你真聰慧！" : "沒關係，再加油！"}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Next Button */}
        {answered && (
          <div className="flex justify-center">
            <button
              onClick={handleNext}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 hover:scale-105"
            >
              {currentIndex + 1 === characters.length ? "完成！" : "下一個字"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
