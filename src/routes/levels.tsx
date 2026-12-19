import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LEVELS, CATEGORY_ICON } from "@/lib/levels";
import { loadData, type SaveData } from "@/lib/storage";

export const Route = createFileRoute("/levels")({
  head: () => ({ meta: [{ title: "All Levels — Puzzle & Learn" }] }),
  component: LevelsPage,
});

function LevelsPage() {
  const [data, setData] = useState<SaveData | null>(null);
  useEffect(() => {
    loadData().then(setData);
  }, []);
  if (!data) return null;

  return (
    <div className="starfield relative mx-auto min-h-dvh w-full max-w-md px-5 pb-10 pt-6">
      <div className="flex items-center gap-3">
        <Link
          to="/"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-card"
        >
          ←
        </Link>
        <h1 className="text-2xl font-black bg-gradient-title">All Levels</h1>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        {data.completed.length} of {LEVELS.length} solved
      </p>

      <div className="mt-5 grid grid-cols-3 gap-3">
        {LEVELS.map((l) => {
          const unlocked = l.id <= data.unlocked;
          const done = data.completed.includes(l.id);
          return (
            <div key={l.id} className="relative">
              {unlocked ? (
                <Link
                  to="/play/$level"
                  params={{ level: String(l.id) }}
                  className={`block overflow-hidden rounded-2xl border bg-card shadow-card transition active:scale-95 ${done ? "border-yellow/50" : "border-white/10"}`}
                >
                  <div className="relative aspect-square">
                    <img
                      src={l.image}
                      alt={l.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute left-1 top-1 rounded-md bg-black/60 px-1.5 py-0.5 text-[10px] font-extrabold">
                      {l.id}
                    </span>
                    <span className="absolute right-1 top-1 text-base">
                      {CATEGORY_ICON[l.category]}
                    </span>
                    {done && (
                      <span className="absolute bottom-1 right-1 rounded-full bg-yellow/90 px-1.5 text-[10px] font-extrabold text-background">
                        ★
                      </span>
                    )}
                  </div>
                  <div className="truncate p-1.5 text-center text-[11px] font-bold">{l.name}</div>
                </Link>
              ) : (
                <div className="block overflow-hidden rounded-2xl border border-white/5 bg-card/40 opacity-60">
                  <div className="relative flex aspect-square items-center justify-center bg-black/40 text-2xl">
                    🔒
                    <span className="absolute left-1 top-1 rounded-md bg-black/60 px-1.5 py-0.5 text-[10px] font-extrabold">
                      {l.id}
                    </span>
                  </div>
                  <div className="truncate p-1.5 text-center text-[11px] font-bold text-muted-foreground">
                    Locked
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
