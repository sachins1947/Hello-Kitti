import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import bgWatermark from "@/assets/bg-watermark.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import { HeartIcon } from "@/components/HeartIcon";
import { KittyDoodle } from "@/components/KittyDoodle";
import { PuzzleGame } from "@/components/PuzzleGame";
import { CursorHearts } from "@/components/CursorHearts";
import { Confetti } from "@/components/Confetti";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday Vel — A Hello Kitty Wonderland 💖" },
      { name: "description", content: "A pink Hello Kitty themed birthday surprise for Princess Veleria." },
    ],
  }),
  component: Index,
});

const GALLERY = [
  { src: gallery1, caption: "Sparkle days" },
  { src: gallery2, caption: "Cake o'clock" },
  { src: gallery3, caption: "Our little princess" },
  { src: gallery4, caption: "Rainbow vibes" },
];

function Index() {
  const [puzzleImg, setPuzzleImg] = useState(gallery3);
  const [wish, setWish] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  const [showCard, setShowCard] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);

  const openCard = () => {
    setShowCard(true);
    setConfettiKey((k) => k + 1);
  };

  // Pre-computed floating decorations (stable so SSR matches client)
  const floaters = [
    { emoji: "🎀", top: 18, left: 4, size: 32, delay: 0 },
    { emoji: "✨", top: 30, left: 92, size: 24, delay: 1.2 },
    { emoji: "🌸", top: 55, left: 6, size: 28, delay: 2 },
    { emoji: "💖", top: 70, left: 90, size: 26, delay: 0.6 },
    { emoji: "🎀", top: 85, left: 10, size: 30, delay: 1.8 },
    { emoji: "⭐", top: 45, left: 95, size: 22, delay: 2.4 },
    { emoji: "🌸", top: 12, left: 50, size: 20, delay: 3 },
    { emoji: "💕", top: 92, left: 50, size: 24, delay: 1.5 },
  ];

  const submitWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wish.trim()) return;
    setSent((s) => [wish.trim(), ...s]);
    setWish("");
  };

  const lightColors = ["#ff3b8b", "#ffd84d", "#7bdcff", "#b388ff", "#ff8a3b", "#5cffb1"];

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Watermark background */}
      <div
        aria-hidden
        className="fixed inset-0 -z-10 bg-hk"
      />
      <div
        aria-hidden
        className="fixed inset-0 -z-10 opacity-15 bg-center bg-cover"
        style={{ backgroundImage: `url(${bgWatermark})` }}
      />

      {/* Floating background decorations */}
      <div aria-hidden className="fixed inset-0 -z-10 pointer-events-none">
        {floaters.map((f, i) => (
          <span
            key={i}
            className="absolute anim-drift"
            style={{
              top: `${f.top}%`,
              left: `${f.left}%`,
              fontSize: f.size,
              animationDelay: `${f.delay}s`,
              opacity: 0.75,
            }}
          >
            {f.emoji}
          </span>
        ))}
      </div>

      <CursorHearts />
      <Confetti trigger={confettiKey} />



      {/* Blinking light strip */}
      <div aria-hidden className="fixed top-0 inset-x-0 z-40 flex justify-between px-2 pointer-events-none">
        {Array.from({ length: 24 }).map((_, i) => {
          const c = lightColors[i % lightColors.length];
          return (
            <span
              key={i}
              className="block w-2.5 h-2.5 rounded-full anim-blink"
              style={{ color: c, background: c, animationDelay: `${(i % 6) * 0.15}s`, marginTop: 4 }}
            />
          );
        })}
      </div>

      {/* NAV */}
      <header className="sticky top-2 z-30 backdrop-blur-md bg-white/50 border-b-2 border-pink-200 shadow-[0_4px_20px_-8px_rgba(255,59,139,0.4)]">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 relative">
          <a href="#home" className="flex items-center gap-2">
            <KittyDoodle className="w-9 h-9" />
            <span className="font-script text-2xl text-hotpink">Vel's Day</span>
          </a>
          <ul className="hidden md:flex items-center gap-6 text-sm font-semibold text-hotpink">
            <li><a href="#home" className="hover:underline">Home</a></li>
            <li><a href="#gallery" className="hover:underline">Gallery</a></li>
            <li><a href="#game" className="hover:underline">Puzzle</a></li>
            <li><a href="#wish" className="hover:underline">Wish & Gift</a></li>
          </ul>
          {/* Walking kitty along the nav */}
          <div className="absolute left-0 right-0 -bottom-3 h-8 overflow-hidden pointer-events-none">
            <div className="anim-kitty-walk anim-hop top-0">
              <KittyDoodle className="w-10 h-10" />
            </div>
          </div>
        </nav>
      </header>

      {/* HOME */}
      <section id="home" className="relative px-6 pt-16 pb-24">
        <div className="mx-auto max-w-5xl text-center relative">
          <div className="absolute -top-4 left-2 anim-float">
            <KittyDoodle className="w-20 h-20 anim-wiggle" />
          </div>
          <div className="absolute -top-2 right-2 anim-float" style={{ animationDelay: "1s" }}>
            <KittyDoodle className="w-16 h-16 anim-wiggle" />
          </div>

          <p className="font-semibold tracking-[0.3em] text-hotpink text-xs uppercase mb-4">
            May 25 · 2026
          </p>
          <h1 className="font-script text-6xl md:text-8xl text-hotpink leading-tight drop-shadow-sm">
            Happy Birthday <span className="block md:inline">Vel</span>
          </h1>
          <button
            onClick={openCard}
            className="mt-6 group inline-flex items-center gap-2 bg-white/95 hover:bg-white px-8 py-3 rounded-full shadow-xl border-2 border-pink-200 hover:border-hotpink hover:scale-105 active:scale-95 transition-all heart-shadow"
          >
            <span className="font-script text-3xl md:text-4xl text-hotpink">Princess Veleria</span>
            <span className="text-2xl group-hover:animate-bounce">💖</span>
          </button>
          <p className="mt-8 max-w-xl mx-auto text-foreground/80 text-lg">
            A whole pink, sparkly little world — just for you. Scroll through our memories,
            play a tiny game, and leave yourself a wish. 💕
          </p>

          <div className="mt-10 flex justify-center gap-3">
            {[...Array(5)].map((_, i) => (
              <HeartIcon
                key={i}
                className="w-6 h-6 text-hotpink anim-float"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="relative px-6 py-20 bg-white/40 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="font-script text-5xl text-hotpink">Gallery</h2>
            <p className="text-foreground/70 mt-2">Tap a photo to use it in the puzzle 💗</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {GALLERY.map((g, i) => (
              <button
                key={i}
                onClick={() => {
                  setPuzzleImg(g.src);
                  document.getElementById("game")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group relative aspect-square rounded-3xl overflow-hidden heart-shadow bg-white transition-transform hover:-translate-y-2 ${puzzleImg === g.src ? "ring-4 ring-hotpink" : ""}`}
                style={{ transform: `rotate(${i % 2 === 0 ? -2 : 2}deg)` }}
              >
                <img
                  src={g.src}
                  alt={g.caption}
                  loading="lazy"
                  width={768}
                  height={768}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <p className="font-script text-xl text-white">{g.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* GAME */}
      <section id="game" className="relative px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="font-script text-5xl text-hotpink">Kitty Puzzle</h2>
            <p className="text-foreground/70 mt-2">
              Slide the tiles to rebuild the picture. Pick a photo from the gallery!
            </p>
          </div>
          <div className="bg-white/80 backdrop-blur rounded-[2rem] p-8 heart-shadow polka bg-[color:oklch(0.95_0.06_350)] flex flex-col items-center">
            <PuzzleGame imageSrc={puzzleImg} size={3} />
          </div>
        </div>
      </section>

      {/* WISH & GIFT */}
      <section id="wish" className="relative px-6 py-24 bg-white/40 backdrop-blur-sm">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="font-script text-5xl text-hotpink">Wish & Gift</h2>
            <p className="text-foreground/70 mt-2">Drop a sweet wish in the pink jar 💝</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <form onSubmit={submitWish} className="bg-white rounded-3xl p-6 heart-shadow space-y-4">
              <label className="block font-semibold text-hotpink">Your wish</label>
              <textarea
                value={wish}
                onChange={(e) => setWish(e.target.value)}
                rows={4}
                placeholder="Wishing you all the pink in the world..."
                className="w-full rounded-2xl border-2 border-pink-200 focus:border-hotpink p-3 outline-none resize-none"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-hotpink py-3 text-white font-bold shadow-lg hover:scale-[1.02] transition"
              >
                Send with love 💖
              </button>
              {sent.length > 0 && (
                <ul className="space-y-2 pt-2 max-h-40 overflow-y-auto">
                  {sent.map((s, i) => (
                    <li key={i} className="anim-pop text-sm bg-pink-50 rounded-xl px-3 py-2 text-foreground/80">
                      💌 {s}
                    </li>
                  ))}
                </ul>
              )}
            </form>

            <div className="relative bg-gradient-to-br from-pink-200 to-pink-400 rounded-3xl p-8 heart-shadow text-center flex flex-col items-center justify-center">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-hotpink text-white px-4 py-1 rounded-full font-bold text-sm shadow">
                Your Gift 🎁
              </div>
              <KittyDoodle className="w-24 h-24 anim-float" />
              <p className="font-script text-3xl text-white mt-4 drop-shadow">
                A lifetime of hugs
              </p>
              <p className="text-white/90 mt-2 text-sm">
                ...redeemable anytime, no expiry, unlimited refills.
              </p>
              <div className="flex gap-2 mt-5">
                {[...Array(6)].map((_, i) => (
                  <HeartIcon key={i} className="w-5 h-5 text-white" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-6 py-10 text-center">
        <p className="font-script text-2xl text-hotpink">Made with 💖 for Vel</p>
      </footer>

      {/* Princess Veleria cute card modal */}
      {showCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-pink-900/40 backdrop-blur-sm"
          onClick={() => setShowCard(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative anim-card-in w-full max-w-md bg-gradient-to-br from-white via-pink-50 to-pink-200 rounded-[2.5rem] p-8 text-center heart-shadow border-4 border-white"
          >
            {/* sparkles */}
            {["⭐","✨","💖","🌸","💫","🎀"].map((s, i) => (
              <span
                key={i}
                className="absolute text-2xl anim-sparkle"
                style={{
                  top: `${[8,12,80,85,40,5][i]}%`,
                  left: `${[5,88,10,82,95,45][i]}%`,
                  animationDelay: `${i * 0.3}s`,
                }}
              >
                {s}
              </span>
            ))}

            <button
              onClick={() => setShowCard(false)}
              className="absolute top-3 right-4 text-hotpink text-2xl font-bold hover:scale-125 transition"
              aria-label="Close"
            >
              ×
            </button>

            <KittyDoodle className="w-24 h-24 mx-auto anim-wiggle" />
            <h3 className="font-script text-4xl text-hotpink mt-3">My Princess Veleria</h3>
            <div className="flex justify-center gap-1 my-3">
              {[...Array(5)].map((_, i) => (
                <HeartIcon key={i} className="w-5 h-5 text-hotpink anim-float" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
    
            <p className="font-script text-2xl text-hotpink mt-3 leading-snug">
              "Vel, you are the cutest and most hardworking person I’ve ever met. You truly deserve all the happiness, and I know you’ll achieve every dream of yours. I really want us to grow together through every up and down in life, and achieve everything we’ve dreamed of together. 🍓"
            </p>
            <p className="text-foreground/70 mt-4 text-sm italic">
              The world got a little pinker the day you were born 💕
            </p>

            <button
              onClick={() => setShowCard(false)}
              className="mt-6 rounded-full bg-hotpink text-white font-bold px-8 py-3 shadow-lg hover:scale-105 transition"
            >
              Aww, thank you 💗
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
