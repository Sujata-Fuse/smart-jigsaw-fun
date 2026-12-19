import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LEVELS, CATEGORY_ICON } from "@/lib/levels";
import { loadData, type SaveData } from "@/lib/storage";

export const Route = createFileRoute("/cards")({
  head: () => ({ meta: [{ title: "My Cards — Puzzle & Learn" }] }),
  component: CardsPage,
});

function CardsPage() {
  const [data, setData] = useState<SaveData | null>(null);
  useEffect(() => {
    loadData().then(setData);
  }, []);
  if (!data) return null;

  const collected = LEVELS.filter((l) => data.completed.includes(l.id));

  return (
    <div className="starfield relative mx-auto min-h-dvh w-full max-w-md px-5 pb-10 pt-6">
      <div className="flex items-center gap-3">
        <Link
          to="/"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-card"
        >
          ←
        </Link>
        <h1 className="text-2xl font-black bg-gradient-title">My Cards</h1>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{collected.length} learned</p>

      {collected.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-white/10 bg-card/60 p-8 text-center">
          <div className="text-4xl">🎴</div>
          <p className="mt-3 font-bold">No cards yet!</p>
          <p className="mt-1 text-sm text-muted-foreground">Complete puzzles to collect cards.</p>
          <Link
            to="/"
            className="mt-4 inline-block rounded-xl border-b-[4px] border-[#6d28d9] bg-[#8b5cf6] text-primary-foreground px-4 py-2 font-extrabold transition active:scale-95"
          >
            Start playing
          </Link>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {collected.map((l) => (
            <div
              key={l.id}
              className="flex gap-3 rounded-2xl border border-white/10 bg-card/70 p-3 shadow-card"
            >
              <img
                src={l.image}
                alt={l.name}
                className="h-20 w-20 shrink-0 rounded-xl object-cover"
                loading="lazy"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span>{CATEGORY_ICON[l.category]}</span>
                  <h2 className="truncate font-extrabold">{l.name}</h2>
                  <span className="ml-auto text-xs font-bold text-yellow">
                    ★ {data.bestScores[l.id] ?? 0}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{l.facts[0]}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
