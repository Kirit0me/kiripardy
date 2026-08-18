import { Bangers } from "next/font/google";
import "./globals.css";
import { GameProvider } from "@/context/GameContext";

const animeFont = Bangers({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anime",
});

export const metadata = {
  title: "Jeopardy",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={animeFont.variable}>
      <body className="bg-black text-white min-h-screen font-[family-name:var(--font-anime)] tracking-wider antialiased select-none">
        {/* Background image overlay */}
        <div
          className="fixed inset-0 bg-cover bg-center opacity-20 pointer-events-none z-0"
          style={{ backgroundImage: "url('/bg.jpg')" }}
        />
        <div className="relative z-10">
          <GameProvider>{children}</GameProvider>
        </div>
      </body>
    </html>
  );
}