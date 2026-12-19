import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { TOTAL_LEVELS } from "@/lib/levels";
import { loadData, badgeFor, type SaveData } from "@/lib/storage";
import { Confetti } from "@/components/Confetti";

export const Route = createFileRoute("/finish")({
  head: () => ({ meta: [{ title: "You Did It! — Puzzle & Learn" }] }),
  component: FinishPage,
});

function FinishPage() {
  const [data, setData] = useState<SaveData | null>(null);
  useEffect(() => {
    loadData().then(setData);
  }, []);
  if (!data) return null;
  const badge = badgeFor(data.streak);
  const allDone = data.completed.length >= TOTAL_LEVELS;

  return (
    <div className="starfield relative mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-6 pb-10 pt-10 text-center">
      {allDone && <Confetti count={100} />}
      <div className="text-6xl">🏆</div>
      <h1 className="mt-4 text-3xl font-black bg-gradient-title">Congratulations!</h1>
      <p className="mt-2 text-base text-muted-foreground">
        You completed all {TOTAL_LEVELS} levels of Puzzle &amp; Learn!
      </p>

      <div className="mt-6 grid w-full grid-cols-2 gap-3">
        <div className="rounded-2xl border border-white/10 bg-card/70 p-4">
          <div className="text-[10px] font-bold tracking-widest text-muted-foreground">
            TOTAL STARS
          </div>
          <div className="mt-1 text-3xl font-black text-yellow">
            ★ {data.totalScore.toLocaleString()}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-card/70 p-4">
          <div className="text-[10px] font-bold tracking-widest text-muted-foreground">STREAK</div>
          <div className="mt-1 text-3xl font-black text-orange">🔥 {data.streak}</div>
        </div>
      </div>

      {badge && (
        <div className="mt-4 w-full rounded-2xl border border-yellow/30 bg-yellow/10 p-4">
          <div className="text-4xl">{badge.emoji}</div>
          <div className="mt-1 font-extrabold">{badge.name}</div>
        </div>
      )}

      <Link
        to="/"
        className="mt-6 block w-full rounded-2xl border-b-[6px] border-[#6d28d9] bg-[#8b5cf6] py-4 text-lg font-extrabold text-primary-foreground shadow-glow active:scale-[0.98] transition"
      >
        Play Again
      </Link>
      <Link
        to="/cards"
        className="mt-2 w-full rounded-2xl border border-white/10 bg-card py-3 font-extrabold"
      >
        View My Cards
      </Link>
    </div>
  );
}
