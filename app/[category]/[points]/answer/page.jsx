"use client";

import { useParams, useRouter } from "next/navigation";
import { useGame } from "@/context/GameContext";
import MediaRenderer from "@/components/MediaRenderer";

export default function AnswerPage() {
  const { category, points } = useParams();
  const router = useRouter();
  const { categories, theme, players, adjustScore, markClueAnswered } = useGame();

  const pointValue = parseInt(points, 10);
  const catData = categories?.find((c) => c.id === category);
  const clue = catData?.clues?.[pointValue];
  const accent = theme?.accentColor || "#ff1a40";

  // ⭐ Dynamic Multiplier Calculation
  const multiplier = catData?.multiplier || 1;
  const awardedValue = pointValue * multiplier;
  const isMultiplied = multiplier > 1;

  const handleReturn = () => {
    markClueAnswered(`${category}-${points}`);
    router.push("/");
  };

  return (
    <main className="w-full min-h-[calc(100vh-150px)] flex flex-col justify-between items-center p-6 md:p-10 max-w-7xl mx-auto">
      <div className="w-full text-center border-b-2 border-emerald-400/40 pb-4">
        <span className="text-emerald-400 text-2xl md:text-3xl font-black uppercase tracking-widest">
          Answer: {catData?.name} (${pointValue})
        </span>
      </div>

      <div className="w-full flex-1 flex flex-col items-center justify-center">
        <MediaRenderer
          text={clue?.answerText}
          video={clue?.answerVideo}
          image={clue?.answerImage}
          images={clue?.answerImages}
        />
      </div>

      {/* Score Awarding */}
      <div className="w-full flex flex-col items-center gap-6 pt-4 border-t border-zinc-800">
        <div className="flex flex-wrap justify-center items-center gap-4">
          <span className="text-sm text-zinc-400 uppercase tracking-widest">
            Award Points ({isMultiplied ? `${multiplier}x Multiplier: $${awardedValue}` : `$${awardedValue}`}):
          </span>
          {players?.map((p) => (
            <div key={p.id} className="flex gap-1.5 bg-zinc-900 border border-zinc-700 p-1.5 rounded-xl">
              <button
                onClick={() => adjustScore(p.id, awardedValue)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-base px-3 py-1 rounded-lg font-bold"
              >
                +{p.name}
              </button>
              <button
                onClick={() => adjustScore(p.id, -awardedValue)}
                className="bg-rose-600 hover:bg-rose-500 text-white text-base px-3 py-1 rounded-lg font-bold"
              >
                -{p.name}
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={handleReturn}
          className="text-black font-black text-2xl px-12 py-3.5 rounded-2xl hover:opacity-90 transition-all uppercase tracking-wider shadow-xl"
          style={{ backgroundColor: accent }}
        >
          Mark Complete & Back to Board
        </button>
      </div>
    </main>
  );
}