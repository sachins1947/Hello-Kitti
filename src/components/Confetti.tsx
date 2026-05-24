import { useEffect, useState } from "react";

type Piece = { id: number; left: number; delay: number; color: string; emoji: string; dur: number };

const COLORS = ["#ff3b8b", "#ffd84d", "#7bdcff", "#b388ff", "#ff8a3b", "#5cffb1"];
const EMOJIS = ["💖", "🎀", "✨", "🌸", "⭐", "💕"];

export function Confetti({ trigger }: { trigger: number }) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (!trigger) return;
    const items: Piece[] = Array.from({ length: 40 }).map((_, i) => ({
      id: trigger * 1000 + i,
      left: Math.random() * 100,
      delay: Math.random() * 0.3,
      color: COLORS[i % COLORS.length],
      emoji: EMOJIS[i % EMOJIS.length],
      dur: 2 + Math.random() * 1.5,
    }));
    setPieces(items);
    const t = setTimeout(() => setPieces([]), 3500);
    return () => clearTimeout(t);
  }, [trigger]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[70] overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute text-2xl anim-confetti"
          style={{
            left: `${p.left}%`,
            top: "-30px",
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            color: p.color,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
