import { useEffect, useState } from "react";

type H = { id: number; x: number; y: number; emoji: string };
const EMOJIS = ["💖", "💕", "✨", "🌸", "🎀"];

export function CursorHearts() {
  const [hearts, setHearts] = useState<H[]>([]);

  useEffect(() => {
    let id = 0;
    let last = 0;
    const onMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - last < 70) return;
      last = now;
      const h: H = {
        id: id++,
        x: e.clientX,
        y: e.clientY,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      };
      setHearts((p) => [...p, h]);
      setTimeout(() => setHearts((p) => p.filter((x) => x.id !== h.id)), 900);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[60]">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute text-lg anim-trail"
          style={{ left: h.x, top: h.y, transform: "translate(-50%, -50%)" }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}
