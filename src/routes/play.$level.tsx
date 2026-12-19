import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { getLevel, TOTAL_LEVELS } from "@/lib/levels";
import { completeLevel } from "@/lib/storage";
import { PuzzleBoard } from "@/components/PuzzleBoard";
import { sfx } from "@/lib/sound";

export const Route = createFileRoute("/play/$level")({
  component: PlayPage,
  notFoundComponent: () => <div className="p-8 text-center">Level not found.</div>,
  errorComponent: ({ error }: any) => (
    <div className="p-8 text-center text-sm text-muted-foreground">
      {error?.message || String(error)}
    </div>
  ),
});

function PlayPage() {
  const { level: levelParam } = Route.useParams();
  const navigate = useNavigate();
  const levelId = Number(levelParam);
  const level = getLevel(levelId);

  const [seconds, setSeconds] = useState(0);
  const [paused, setPaused] = useState(false);
  const [placed, setPlaced] = useState(0);
  const [misses, setMisses] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const startedAt = useRef<number>(Date.now());

  useEffect(() => {
    if (paused) return;
    const iv = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(iv);
  }, [paused]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "p" || e.key === "P") setPaused((p) => !p);
      if (e.key === "r" || e.key === "R") restart();
      if (e.key === "Escape") navigate({ to: "/" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!level) {
    return (
      <div className="mx-auto max-w-md p-8 text-center">
        <p>Level not found.</p>
        <Link
          to="/"
          className="mt-4 inline-block rounded-xl border-b-[4px] border-[#6d28d9] bg-[#8b5cf6] text-primary-foreground px-4 py-2 font-bold active:scale-95 transition"
        >
          Home
        </Link>
      </div>
    );
  }

  const total = 9;
  const score = Math.max(100, 1500 - seconds * 5 - misses * 50);

  const restart = () => {
    sfx.click();
    setSeconds(0);
    setPlaced(0);
    setMisses(0);
    startedAt.current = Date.now();
    setResetKey((k) => k + 1);
  };

  const onSolved = async () => {
    const elapsed = Math.floor((Date.now() - startedAt.current) / 1000);
    const finalScore = Math.max(100, 1500 - elapsed * 5 - misses * 50);
    await completeLevel(level.id, finalScore);
    navigate({
      to: "/complete/$level",
      params: { level: String(level.id) },
      search: { t: elapsed, s: finalScore, m: misses },
    });
  };

  const mm = String(Math.floor(seconds / 60)).padStart(1, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="starfield relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pb-6 pt-5">
      {/* Top bar */}
      <div className="flex items-center gap-2">
        <Link
          to="/"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-card text-lg"
          aria-label="Back"
        >
          ←
        </Link>
        <div className="grid flex-1 grid-cols-3 gap-2">
          <div className="rounded-xl border border-white/10 bg-card/70 px-2 py-1.5 text-center">
            <div className="text-[10px] font-bold tracking-widest text-muted-foreground">
              LEVEL {level.id}
            </div>
            <div className="truncate text-sm font-extrabold text-cyan">{level.name}</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-card/70 px-2 py-1.5 text-center">
            <div className="text-[10px] font-bold tracking-widest text-muted-foreground">TIME</div>
            <div className="text-sm font-extrabold text-yellow">
              {mm}:{ss}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-card/70 px-2 py-1.5 text-center">
            <div className="text-[10px] font-bold tracking-widest text-muted-foreground">SCORE</div>
            <div className="text-sm font-extrabold text-pink">{score}</div>
          </div>
        </div>
        <button
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume" : "Pause"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-card text-lg"
        >
          {paused ? "▶" : "⏸"}
        </button>
      </div>

      {/* Learn pill */}
      <div className="mt-3 flex justify-center">
        <button
          onClick={() => setPaused(true)}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-card/80 px-4 py-2 text-sm font-extrabold tracking-wide text-yellow"
        >
          <span className="text-cyan">▣</span> LEARN · {level.name.toUpperCase()}
        </button>
      </div>

      {/* Progress bar */}
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full bg-gradient-primary transition-all"
          style={{ width: `${(placed / total) * 100}%` }}
        />
      </div>
      <div className="mt-1 flex justify-between text-xs text-muted-foreground">
        <span>
          {placed}/{total} PIECES
        </span>
        <span>{misses} MISSES</span>
      </div>

      {/* Puzzle */}
      <div className="mt-4 flex flex-1 flex-col items-center justify-center">
        <PuzzleBoard
          key={resetKey}
          image={level.image}
          size={3}
          onSolved={onSolved}
          onProgress={(p, _t, m) => {
            setPlaced(p);
            setMisses(m);
          }}
        />
      </div>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Drag pieces to solve · P pause · R restart · Esc exit
      </p>

      {/* Pause overlay */}
      {paused && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-background/80 backdrop-blur-sm"
          onClick={() => setPaused(false)}
        >
          <div
            className="mx-4 w-full max-w-sm rounded-3xl border border-white/10 bg-card p-6 text-center shadow-glow"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-black bg-gradient-title">Paused</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Level {level.id} of {TOTAL_LEVELS} · {level.name}
            </p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-3 text-left text-sm">
              <div className="mb-2 font-bold text-yellow">💡 Did you know?</div>
              <p className="text-foreground/90">{level.facts[0]}</p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <button
                onClick={() => setPaused(false)}
                className="rounded-xl border-b-[6px] border-[#6d28d9] bg-[#8b5cf6] py-3 font-extrabold text-primary-foreground active:scale-95 transition"
              >
                Resume
              </button>
              <button
                onClick={restart}
                className="rounded-xl border border-white/10 bg-card py-3 font-extrabold"
              >
                Restart
              </button>
            </div>
            <Link
              to="/"
              className="mt-2 block rounded-xl border border-white/10 py-2 text-sm font-bold"
            >
              Home
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
