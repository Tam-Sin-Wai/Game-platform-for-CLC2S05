import React from "react";

interface MenuScreenProps {
  onSelectGame: (game: string) => void;
}

export default function MenuScreen({ onSelectGame }: MenuScreenProps) {
  const games = [
    {
      id: "matching",
      name: "選擇題遊戲",
      description: "選出正確的興趣班詞語",
      emoji: "✓",
      color: "from-blue-400 to-blue-600",
    },
    {
      id: "filling",
      name: "填空遊戲",
      description: "填入正確的詞語",
      emoji: "📝",
      color: "from-green-400 to-green-600",
    },
    {
      id: "sentences",
      name: "有的有的遊戲",
      description: "完成「有的...有的...」句式",
      emoji: "📖",
      color: "from-pink-400 to-pink-600",
    },
    {
      id: "characters",
      name: "認字遊戲",
      description: "認識言字旁的單字",
      emoji: "🔤",
      color: "from-orange-400 to-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-6">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-indigo-800 mb-2">
          🎮 興趣班遊戲平台
        </h1>
        <p className="text-xl text-purple-700">歡迎小朋友來玩遊戲！</p>
        <p className="text-gray-600 mt-2">選擇你喜歡的遊戲開始學習吧！</p>
      </div>

      {/* Games Grid */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {games.map((game) => (
          <button
            key={game.id}
            onClick={() => onSelectGame(game.id)}
            className={`bg-gradient-to-br ${game.color} rounded-2xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 hover:scale-105 text-white group`}
          >
            <div className="text-6xl mb-4 group-hover:animate-bounce">
              {game.emoji}
            </div>
            <h2 className="text-3xl font-bold mb-2">{game.name}</h2>
            <p className="text-lg opacity-90">{game.description}</p>
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-12 text-center">
        <p className="text-gray-700 text-lg">
          準備好了嗎？選擇一個遊戲開始吧！
        </p>
        <div className="mt-4 flex justify-center gap-4 text-3xl">
          <span>🌟</span>
          <span>📚</span>
          <span>✏️</span>
          <span>🎉</span>
        </div>
      </div>

      {/* Instructions */}
      <div className="max-w-4xl mx-auto mt-12 bg-white rounded-xl shadow-md p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">遊戲說明：</h3>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start gap-3">
            <span className="text-2xl">✓</span>
            <span>
              <strong>選擇題遊戲：</strong>看圖片或題目，選出正確的答案
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-2xl">📝</span>
            <span>
              <strong>填空遊戲：</strong>選擇合適的詞語填入空白處
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-2xl">📖</span>
            <span>
              <strong>有的有的遊戲：</strong>完成「有的...有的...」句式練習
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-2xl">🔤</span>
            <span>
              <strong>認字遊戲：</strong>認識言字旁的漢字，記住它們的意思
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
