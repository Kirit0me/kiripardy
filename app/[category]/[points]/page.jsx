"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useGame } from "@/context/GameContext";
import MediaRenderer from "@/components/MediaRenderer";

export default function QuestionPage() {
  const { category, points } = useParams();
  const { categories, theme } = useGame();
  const pointValue = parseInt(points, 10);

  const catData = categories?.find((c) => c.id === category);
  const clue = catData?.clues?.[pointValue];
  const accent = theme?.accentColor || "#facc15";

  return (
    <main className="w-full min-h-[calc(100vh-150px)] flex flex-col justify-between items-center p-6 md:p-10 max-w-7xl mx-auto">
      <div className="w-full text-center border-b-2 border-yellow-400/40 pb-4">
        <span className="text-2xl md:text-3xl font-black uppercase tracking-widest" style={{ color: accent }}>
          {catData?.name} — ${pointValue}
        </span>
      </div>

      <div className="w-full flex-1 flex flex-col items-center justify-center">
        <MediaRenderer
          text={clue?.questionText}
          video={clue?.questionVideo}
          audio={clue?.audio}
          image={clue?.questionImage}
          images={clue?.questionImages}
        />
      </div>

      <div className="w-full text-center pt-4">
        <Link
          href={`/${category}/${points}/answer`}
          className="inline-block text-black font-black text-2xl px-12 py-4 rounded-2xl hover:opacity-90 transition-all uppercase tracking-wider shadow-xl"
          style={{ backgroundColor: accent }}
        >
          Reveal Answer →
        </Link>
      </div>
    </main>
  );
}