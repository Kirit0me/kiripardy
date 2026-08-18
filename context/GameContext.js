"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { GAME_DATA } from "@/data/gameData";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [players, setPlayers] = useState(GAME_DATA.initialPlayers);
  const [answeredClues, setAnsweredClues] = useState([]);

  // Load persistence
  useEffect(() => {
    const savedPlayers = localStorage.getItem("jeopardy_players");
    const savedClues = localStorage.getItem("jeopardy_answered");
    if (savedPlayers) setPlayers(JSON.parse(savedPlayers));
    if (savedClues) setAnsweredClues(JSON.parse(savedClues));
  }, []);

  // Save persistence
  useEffect(() => {
    localStorage.setItem("jeopardy_players", JSON.stringify(players));
  }, [players]);

  useEffect(() => {
    localStorage.setItem("jeopardy_answered", JSON.stringify(answeredClues));
  }, [answeredClues]);

  const adjustScore = (playerId, delta) => {
    setPlayers((prev) =>
      prev.map((p) => (p.id === playerId ? { ...p, score: p.score + delta } : p))
    );
  };

  const setScoreDirect = (playerId, newScore) => {
    const parsed = parseInt(newScore, 10);
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId ? { ...p, score: isNaN(parsed) ? 0 : parsed } : p
      )
    );
  };

  const setPlayerName = (playerId, name) => {
    setPlayers((prev) =>
      prev.map((p) => (p.id === playerId ? { ...p, name } : p))
    );
  };

  const markClueAnswered = (clueKey) => {
    if (!answeredClues.includes(clueKey)) {
      setAnsweredClues((prev) => [...prev, clueKey]);
    }
  };

  const resetGame = () => {
    setPlayers(GAME_DATA.initialPlayers);
    setAnsweredClues([]);
    localStorage.clear();
  };

  return (
    <GameContext.Provider
      value={{
        theme: GAME_DATA.theme,
        categories: GAME_DATA.categories,
        pointTiers: GAME_DATA.pointTiers,
        finalJeopardy: GAME_DATA.finalJeopardy,
        players,
        answeredClues,
        adjustScore,
        setScoreDirect,
        setPlayerName,
        markClueAnswered,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);