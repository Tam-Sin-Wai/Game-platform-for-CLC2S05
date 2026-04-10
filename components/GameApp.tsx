"use client";

import React, { useState } from "react";
import MenuScreen from "./MenuScreen";
import MatchingGame from "./MatchingGame";
import FillingBlankGame from "./FillingBlankGame";
import HaveSentencesGame from "./HaveSentencesGame";
import CharacterGame from "./CharacterGame";
import ResultScreen from "./ResultScreen";
import {
  matchingQuestions,
  fillingBlankQuestions,
  haveSentences,
  wordsWithSpeechRadical,
} from "@/data/gameData";

export default function GameApp() {
  const [currentPage, setCurrentPage] = useState<
    "menu" | "matching" | "filling" | "sentences" | "characters" | "result"
  >("menu");
  const [resultData, setResultData] = useState<{
    gameName: string;
    totalQuestions: number;
    score: number;
  } | null>(null);

  const handleSelectGame = (game: string) => {
    setCurrentPage(game as any);
  };

  const handleGameComplete = (score: number, gameName: string) => {
    let totalQuestions = 0;

    switch (currentPage) {
      case "matching":
        totalQuestions = matchingQuestions.length;
        break;
      case "filling":
        totalQuestions = fillingBlankQuestions.length;
        break;
      case "sentences":
        totalQuestions = haveSentences.length;
        break;
      case "characters":
        totalQuestions = wordsWithSpeechRadical.length;
        break;
    }

    setResultData({
      gameName,
      totalQuestions,
      score,
    });
    setCurrentPage("result");
  };

  const handlePlayAgain = () => {
    switch (currentPage) {
      case "result":
        if (resultData?.gameName === "選擇題遊戲") {
          setCurrentPage("matching");
        } else if (resultData?.gameName === "填空遊戲") {
          setCurrentPage("filling");
        } else if (resultData?.gameName === "有的有的遊戲") {
          setCurrentPage("sentences");
        } else if (resultData?.gameName === "認字遊戲") {
          setCurrentPage("characters");
        }
        break;
    }
  };

  const handleBackToMenu = () => {
    setCurrentPage("menu");
    setResultData(null);
  };

  return (
    <div>
      {currentPage === "menu" && (
        <MenuScreen onSelectGame={handleSelectGame} />
      )}

      {currentPage === "matching" && (
        <MatchingGame
          questions={matchingQuestions}
          onComplete={(score) => handleGameComplete(score, "選擇題遊戲")}
        />
      )}

      {currentPage === "filling" && (
        <FillingBlankGame
          questions={fillingBlankQuestions}
          onComplete={(score) => handleGameComplete(score, "填空遊戲")}
        />
      )}

      {currentPage === "sentences" && (
        <HaveSentencesGame
          questions={haveSentences}
          onComplete={(score) => handleGameComplete(score, "有的有的遊戲")}
        />
      )}

      {currentPage === "characters" && (
        <CharacterGame
          characters={wordsWithSpeechRadical}
          onComplete={(score) => handleGameComplete(score, "認字遊戲")}
        />
      )}

      {currentPage === "result" && resultData && (
        <ResultScreen
          gameName={resultData.gameName}
          totalQuestions={resultData.totalQuestions}
          score={resultData.score}
          onPlayAgain={handlePlayAgain}
          onBackToMenu={handleBackToMenu}
        />
      )}
    </div>
  );
}
