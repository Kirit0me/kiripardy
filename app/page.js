"use client";

import Link from "next/link";
import { useGame } from "@/context/GameContext";

export default function JeopardyBoard() {
  const {
    theme,
    categories,
    pointTiers,
    finalJeopardy,
    players,
    answeredClues,
    adjustScore,
    setScoreDirect,
    setPlayerName,
    resetGame,
  } = useGame();

  const accent = theme?.accentColor || "#facc15";
  const boardBg = theme?.boardBg || "rgba(24, 24, 27, 0.95)";

  return (
    <div
      className="min-h-screen flex flex-col justify-between p-6"
      style={{ "--accent": accent }}
    >
      <header className="text-center mb-6">
        <h1
          className="text-5xl md:text-7xl font-black uppercase tracking-wider drop-shadow-lg"
          style={{ color: accent }}
        >
          {theme?.title || "Jeopardy"}
        </h1>
      </header>

      {/* Grid */}
      <main
        className="w-full max-w-7xl mx-auto grid gap-3 mb-6"
        style={{
          gridTemplateColumns: `repeat(${categories?.length || 6}, minmax(0, 1fr))`,
        }}
      >
        {categories?.map((cat) => (
          <div
            key={cat.id}
            className="h-24 md:h-28 border-2 border-zinc-700 rounded-xl flex items-center justify-center p-2 text-center text-xs md:text-sm font-bold uppercase shadow-lg overflow-hidden"
            style={{ backgroundColor: boardBg, color: accent }}
          >
            {cat.name}
          </div>
        ))}

        {pointTiers?.map((points) =>
          categories?.map((cat) => {
            const clueKey = `${cat.id}-${points}`;
            const isAnswered = answeredClues?.includes(clueKey);
            const hasClue = !!cat.clues?.[points];

            return (
              <div
                key={clueKey}
                className="aspect-video border-2 border-zinc-800 rounded-xl overflow-hidden flex items-center justify-center group transition-all"
                style={{ backgroundColor: boardBg }}
              >
                {!hasClue || isAnswered ? (
                  <div className="w-full h-full bg-black/60 opacity-30" />
                ) : (
                  <Link
                    href={`/${cat.id}/${points}`}
                    className="w-full h-full flex items-center justify-center text-2xl md:text-4xl font-black transition-colors duration-150 group-hover:bg-[var(--accent)] group-hover:text-black"
                    style={{ color: accent }}
                  >
                    ${points}
                  </Link>
                )}
              </div>
            );
          })
        )}
      </main>

      {/* Final Jeopardy */}
      <div className="text-center mb-6">
        <Link
          href="/final-jeopardy"
          className="inline-block px-8 py-3 rounded-2xl font-black uppercase text-xl text-black hover:opacity-90 transition-all shadow-lg"
          style={{ backgroundColor: accent }}
        >
          {finalJeopardy?.title || "Final Jeopardy"} →
        </Link>
      </div>

      {/* Scoreboard */}
      <footer
        className="max-w-4xl w-full mx-auto border-2 rounded-2xl p-4 shadow-2xl backdrop-blur-md"
        style={{ backgroundColor: boardBg, borderColor: `${accent}80` }}
      >
        <div className="grid grid-cols-3 gap-4 divide-x divide-zinc-800">
          {players?.map((player) => (
            <div key={player.id} className="flex flex-col items-center px-2">
              <input
                type="text"
                value={player.name}
                onChange={(e) => setPlayerName(player.id, e.target.value)}
                className="bg-transparent text-center font-bold text-lg focus:outline-none focus:border-b mb-1 w-full max-w-[140px]"
                style={{ color: accent, borderColor: accent }}
              />

              <div className="flex items-center text-2xl md:text-3xl font-black text-emerald-400 my-1">
                <span>$</span>
                <input
                  type="number"
                  value={player.score}
                  onChange={(e) => setScoreDirect(player.id, e.target.value)}
                  className="bg-transparent text-center font-black w-28 focus:outline-none focus:bg-zinc-800 rounded"
                />
              </div>

              <div className="flex gap-1.5 mt-1">
                <button
                  onClick={() => adjustScore(player.id, -100)}
                  className="bg-rose-800 hover:bg-rose-700 px-2 py-0.5 rounded text-xs font-bold"
                >
                  -100
                </button>
                <button
                  onClick={() => adjustScore(player.id, 100)}
                  className="bg-emerald-800 hover:bg-emerald-700 px-2 py-0.5 rounded text-xs font-bold"
                >
                  +100
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="text-right mt-2">
          <button onClick={resetGame} className="text-xs text-zinc-500 hover:text-zinc-300 underline">
            Reset Game
          </button>
        </div>
      </footer>
    </div>
  );
}