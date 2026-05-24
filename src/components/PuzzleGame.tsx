import { useMemo, useState, useEffect } from "react";

interface Props {
  imageSrc: string;
  size?: number; // grid (3 = 3x3)
}

// Sliding puzzle (15-puzzle style). One tile blank.
export function PuzzleGame({ imageSrc, size = 3 }: Props) {
  const total = size * size;
  const solved = useMemo(() => Array.from({ length: total }, (_, i) => i), [total]);
  const [tiles, setTiles] = useState<number[]>(solved);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  const shuffle = () => {
    // do random valid moves to ensure solvability
    let arr = [...solved];
    let blank = total - 1;
    for (let i = 0; i < 200; i++) {
      const neighbors: number[] = [];
      const r = Math.floor(blank / size), c = blank % size;
      if (r > 0) neighbors.push(blank - size);
      if (r < size - 1) neighbors.push(blank + size);
      if (c > 0) neighbors.push(blank - 1);
      if (c < size - 1) neighbors.push(blank + 1);
      const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
      [arr[blank], arr[pick]] = [arr[pick], arr[blank]];
      blank = pick;
    }
    setTiles(arr);
    setMoves(0);
    setWon(false);
  };

  useEffect(() => { shuffle(); /* eslint-disable-next-line */ }, []);

  const handleClick = (idx: number) => {
    if (won) return;
    const blank = tiles.indexOf(total - 1);
    const r1 = Math.floor(idx / size), c1 = idx % size;
    const r2 = Math.floor(blank / size), c2 = blank % size;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;
    const next = [...tiles];
    [next[idx], next[blank]] = [next[blank], next[idx]];
    setTiles(next);
    setMoves((m) => m + 1);
    if (next.every((v, i) => v === i)) setWon(true);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-4 text-sm font-semibold text-hotpink">
        <span>Moves: {moves}</span>
        <button
          onClick={shuffle}
          className="rounded-full bg-hotpink px-4 py-1.5 text-white shadow-md hover:scale-105 transition"
        >
          Shuffle
        </button>
      </div>
      <div
        className="relative grid bg-white p-2 rounded-2xl heart-shadow"
        style={{
          gridTemplateColumns: `repeat(${size}, 1fr)`,
          gridTemplateRows: `repeat(${size}, 1fr)`,
          width: "min(90vw, 380px)",
          height: "min(90vw, 380px)",
          gap: 4,
        }}
      >
        {tiles.map((tile, idx) => {
          const isBlank = tile === total - 1 && !won;
          const tr = Math.floor(tile / size);
          const tc = tile % size;
          return (
            <button
              key={idx}
              onClick={() => handleClick(idx)}
              className="rounded-lg overflow-hidden transition-transform active:scale-95"
              style={{
                backgroundImage: isBlank ? "none" : `url(${imageSrc})`,
                backgroundSize: `${size * 100}% ${size * 100}%`,
                backgroundPosition: `${(tc / (size - 1)) * 100}% ${(tr / (size - 1)) * 100}%`,
                backgroundColor: isBlank ? "oklch(0.95 0.04 350)" : undefined,
                backgroundRepeat: "no-repeat",
              }}
              aria-label={isBlank ? "blank tile" : `tile ${tile + 1}`}
            />
          );
        })}
      </div>
      {won && (
        <div className="anim-pop text-center">
          <p className="font-script text-3xl text-hotpink">You did it! 💖</p>
          <p className="text-sm text-muted-foreground">Solved in {moves} moves</p>
        </div>
      )}
    </div>
  );
}
