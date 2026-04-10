import React from "react";

interface ResultScreenProps {
  gameName: string;
  totalQuestions: number;
  score: number;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

export default function ResultScreen({
  gameName,
  totalQuestions,
  score,
  onPlayAgain,
  onBackToMenu,
}: ResultScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  let message = "";
  let emoji = "";

  if (percentage === 100) {
    message = "完美！你是小小學者！🌟";
    emoji = "🏆";
  } else if (percentage >= 80) {
    message = "太棒了！你做得很好！";
    emoji = "⭐";
  } else if (percentage >= 60) {
    message = "不錯喔！再加油！";
    emoji = "👍";
  } else {
    message = "別灰心，下次會更好！";
    emoji = "💪";
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-orange-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <div className="text-7xl mb-6">{emoji}</div>

        <h1 className="text-4xl font-bold text-gray-800 mb-4">遊戲完成！</h1>

        <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl p-8 mb-6">
          <div className="mb-4">
            <p className="text-gray-600 text-lg mb-2">{gameName}</p>
            <div className="text-5xl font-bold text-purple-600 mb-2">
              {score}/{totalQuestions}
            </div>
            <div className="text-2xl font-bold text-blue-600">{percentage}%</div>
          </div>

          {/* Progress Circle */}
          <div className="w-32 h-32 mx-auto relative mb-4">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#e0e7ff"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#a855f7"
                strokeWidth="8"
                strokeDasharray={`${percentage * 2.83} 283`}
                strokeLinecap="round"
              />
              <text
                x="50"
                y="60"
                textAnchor="middle"
                fontSize="24"
                fontWeight="bold"
                fill="#7c3aed"
              >
                {percentage}%
              </text>
            </svg>
          </div>
        </div>

        <p className="text-2xl font-bold text-gray-800 mb-8">{message}</p>

        <div className="space-y-3">
          <button
            onClick={onPlayAgain}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition-all duration-300 hover:scale-105"
          >
            再玩一次
          </button>
          <button
            onClick={onBackToMenu}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition-all duration-300 hover:scale-105"
          >
            回到菜單
          </button>
        </div>

        <div className="mt-8 text-sm text-gray-600">
          <p>繼續努力，下次會更好！</p>
          <p>保持學習的熱情！🎓</p>
        </div>
      </div>
    </div>
  );
}
