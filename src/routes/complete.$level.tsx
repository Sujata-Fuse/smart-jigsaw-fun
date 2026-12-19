import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { zodValidator } from "@tanstack/zod-adapter";
import { getLevel, TOTAL_LEVELS } from "@/lib/levels";
import { loadData } from "@/lib/storage";
import { Confetti } from "@/components/Confetti";
import { sfx } from "@/lib/sound";
import { StarIcon } from "@/components/StarIcon";

const searchSchema = z.object({
  t: z.number().optional().default(0),
  s: z.number().optional().default(0),
  m: z.number().optional().default(0),
});

export const Route = createFileRoute("/complete/$level")({
  validateSearch: zodValidator(searchSchema),
  component: CompletePage,
  notFoundComponent: () => <div className="p-8 text-center">Level not found.</div>,
  errorComponent: ({ error }: any) => <div className="p-8 text-center text-sm">{error?.message || String(error)}</div>,
});

function CompletePage() {
  const { level: levelParam } = Route.useParams();
  const { t, s } = Route.useSearch();
  const navigate = useNavigate();
  const levelId = Number(levelParam);
  const level = getLevel(levelId);
  const [factIdx, setFactIdx] = useState(0);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    sfx.win();
    const tm = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(tm);
  }, []);

  const [data, setData] = useState<any>(null);

  useEffect(() => {
    loadData().then(setData);
  }, []);

  if (!level) return <div className="p-8 text-center">Level not found.</div>;
  if (!data) return <div className="p-8 text-center">Loading...</div>;

  const best = data.bestScores[level.id] ?? s;
  const isNewBest = s >= best;
  const mm = String(Math.floor(t / 60));
  const ss = String(t % 60).padStart(2, "0");
  const isLast = level.id >= TOTAL_LEVELS;

  const next = () => {
    sfx.click();
    if (isLast) navigate({ to: "/finish" });
    else navigate({ to: "/play/$level", params: { level: String(level.id + 1) } });
  };

  return (
    <div className="starfield relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-8 pt-8">
      {showConfetti && <Confetti />}

      <div className="text-center">
        <StarIcon className="mx-auto h-40 w-40 animate-pop-in drop-shadow-2xl" />
        <h1
          className="mt-2 text-4xl font-black tracking-wide text-[#ffc14d]"
          style={{
            textShadow:
              "0 4px 0 #1e1b4b, 2px 2px 0 #1e1b4b, -2px -2px 0 #1e1b4b, 2px -2px 0 #1e1b4b, -2px 2px 0 #1e1b4b",
            WebkitTextStroke: "1.5px #1e1b4b",
          }}
        >
          Puzzle Complete!
        </h1>
        <p className="mt-2 text-sm font-bold text-muted-foreground">
          Level {level.id} of {TOTAL_LEVELS} • {level.name}
        </p>
      </div>

      <div className="mx-auto mt-4 w-44 overflow-hidden rounded-2xl border border-white/10 shadow-card">
        <img src={level.image} alt={level.name} className="aspect-square w-full object-cover" />
      </div>

      {/* Fact card */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-card/70 p-5 text-center shadow-card">
        <div className="mb-2 flex items-center justify-center gap-2 text-xs font-extrabold tracking-widest text-yellow">
          <span>💡</span> DID YOU KNOW? <span>💡</span>
        </div>
        <p className="text-base font-bold leading-relaxed">{level.facts[factIdx]}</p>
        <div className="mt-3 flex justify-center gap-1.5">
          {level.facts.map((_, i) => (
            <button
              key={i}
              onClick={() => setFactIdx(i)}
              aria-label={`Fact ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === factIdx ? "w-6 bg-yellow" : "w-1.5 bg-white/30"}`}
            />
          ))}
        </div>
      </div>

      {/* Score row */}
      <div className="mt-4 rounded-2xl border border-white/10 bg-card/70 p-4">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="text-[10px] font-bold tracking-widest text-muted-foreground">SCORE</div>
            <div className="text-2xl font-black text-yellow">{s.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-[10px] font-bold tracking-widest text-muted-foreground">TIME</div>
            <div className="text-2xl font-black text-cyan">
              {mm}:{ss}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-bold tracking-widest text-muted-foreground">BEST</div>
            <div className="text-2xl font-black text-pink">{best.toLocaleString()}</div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <span className="rounded-full bg-[#ffc14d] text-[#1e1b4b] px-3 py-1 text-xs font-extrabold">
            🔥 {data.streak}-day streak
          </span>
          {isNewBest && (
            <span className="rounded-full border border-yellow/40 bg-yellow/10 px-3 py-1 text-xs font-extrabold text-yellow">
              🏅 NEW BEST
            </span>
          )}
        </div>
      </div>

      <button
        onClick={next}
        className="mt-5 w-full rounded-2xl border-b-[6px] border-[#6d28d9] bg-[#8b5cf6] py-4 text-lg font-extrabold text-primary-foreground shadow-glow active:scale-[0.98] transition"
      >
        {isLast ? "Finish 🏆" : "Next Level →"}
      </button>

      <div className="mt-3 grid grid-cols-4 gap-2">
        <button
          onClick={() => setFactIdx((i) => (i + 1) % level.facts.length)}
          className="rounded-xl border border-white/10 bg-card/70 py-3 text-xs font-bold"
        >
          📖 Read Again
        </button>
        <Link
          to="/cards"
          className="rounded-xl border border-white/10 bg-card/70 py-3 text-center text-xs font-bold"
        >
          🏆 Cards
        </Link>
        <Link
          to="/play/$level"
          params={{ level: String(level.id) }}
          className="rounded-xl border border-white/10 bg-card/70 py-3 text-center text-xs font-bold"
        >
          ↻ Replay
        </Link>
        <Link
          to="/"
          className="rounded-xl border border-white/10 bg-card/70 py-3 text-center text-xs font-bold"
        >
          ⌂ Home
        </Link>
      </div>
    </div>
  );
}
