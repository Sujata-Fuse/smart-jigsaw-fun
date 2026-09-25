import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { loadData, setSound, type SaveData, badgeFor } from "@/lib/storage";
import { TOTAL_LEVELS, LEVELS, CATEGORY_ICON } from "@/lib/levels";
import { sfx } from "@/lib/sound";
import { loadUser, clearUser, type UserProfile } from "@/lib/user";
import { SignupScreen } from "@/components/SignupScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Puzzle & Learn — Kids Educational Puzzle Game" },
      { name: "description", content: "40 fun jigsaw puzzles for kids 5–10. Learn a new fact every level — monuments, animals, space, vehicles and more." },
      { property: "og:title", content: "Puzzle & Learn" },
      { property: "og:description", content: "40 fun jigsaw puzzles for kids — learn a new fact every level." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [data, setData] = useState<SaveData | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [ready, setReady] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setData(loadData());
    setUser(loadUser());
    setReady(true);
  }, []);
  if (!ready || !data) return null;

  if (!user) {
    if (!showSignup) {
      return (
        <div className="starfield relative mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-5 pb-10 pt-6">
          <div className="mx-auto mb-8 grid w-44 grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-card/60 p-3 shadow-card">
            {["🏛️", "🚀", "🔦", "🌍", "🗼", "💡", "🏔️", "⚛️", "🌙"].map((ic, i) => (
              <div
                key={i}
                className="flex aspect-square items-center justify-center rounded-lg text-2xl shadow-card"
                style={{
                  background: ["#3b82f6", "#a855f7", "#f59e0b", "#06b6d4", "#ef4444", "#facc15", "#10b981", "#8b5cf6", "#ec4899"][i],
                }}
              >
                {ic}
              </div>
            ))}
          </div>

          <h1 className="text-center text-6xl font-black tracking-tight mb-2">
            <span className="text-[#fff9e6]">Puzzle</span>
            <span className="text-[#ffc14d]">&amp;</span>
            <span className="text-[#c084fc]">Learn</span>
          </h1>
          <p className="mb-12 text-center text-sm text-muted-foreground">
            {TOTAL_LEVELS} puzzles · Learn a new fact every level
          </p>

          <button
            onClick={() => { sfx.click(); setShowSignup(true); }}
            className="w-full rounded-2xl border-b-[6px] border-[#6d28d9] bg-[#8b5cf6] py-4 text-xl font-extrabold tracking-wide text-primary-foreground shadow-glow transition active:scale-[0.98]"
          >
            ▶ LET'S PLAY
          </button>
        </div>
      );
    }
    return <SignupScreen onDone={(u) => { setUser(u); setData(loadData()); }} />;
  }

  if (editingProfile) return <SignupScreen initialUser={user} onDone={(u) => { setUser(u); setData(loadData()); setEditingProfile(false); }} />;

  const continueLevel = Math.min(TOTAL_LEVELS, data.unlocked);
  const hasProgress = data.completed.length > 0;
  const badge = badgeFor(data.streak);
  const progressPct = (data.completed.length / TOTAL_LEVELS) * 100;

  const toggleSound = () => {
    const next = !data.soundOn;
    setSound(next);
    setData({ ...data, soundOn: next });
    if (next) sfx.click();
  };

  const start = () => { sfx.click(); navigate({ to: "/levels" }); };
  const cont = () => { sfx.click(); navigate({ to: "/play/$level", params: { level: String(continueLevel) } }); };

  // 9 preview icons for the hero logo
  const heroIcons = ["🏛️", "🚀", "🔦", "🌍", "🗼", "💡", "🏔️", "⚛️", "🌙"];

  return (
    <div className="starfield relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-10 pt-6">
      {/* Top bar */}
      <div className="mb-8 flex items-center justify-between">
        <button
          onClick={() => setEditingProfile(true)}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-card/60 px-3 py-1.5 shadow-card transition hover:bg-white/10 active:scale-95"
        >
          <span className="text-xl">{user.avatar || "👤"}</span>
          <div className="flex flex-col text-left">
            <span className="text-xs font-extrabold leading-tight">{user.nickname || user.name}</span>
            <span className="text-[10px] font-bold tracking-widest text-cyan/80 leading-tight">EDIT PROFILE</span>
          </div>
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleSound}
            aria-label={data.soundOn ? "Mute sound" : "Unmute sound"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-card text-lg"
          >
            {data.soundOn ? "🔊" : "🔈"}
          </button>
          <Link
            to="/cards"
            className="flex items-center gap-2 rounded-full border border-white/10 bg-card px-3 py-2"
          >
            <span>🏆</span>
            <span className="text-xs font-bold tracking-wide">{data.completed.length} CARDS</span>
          </Link>
        </div>
      </div>

      {/* Logo grid */}
      <div className="mx-auto mb-6 grid w-44 grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-card/60 p-3 shadow-card">
        {heroIcons.map((ic, i) => (
          <div
            key={i}
            className="flex aspect-square items-center justify-center rounded-lg text-2xl shadow-card"
            style={{
              background: ["#3b82f6", "#a855f7", "#f59e0b", "#06b6d4", "#ef4444", "#facc15", "#10b981", "#8b5cf6", "#ec4899"][i],
            }}
          >
            {ic}
          </div>
        ))}
      </div>

      {/* Title */}
      <h1 className="text-center text-6xl font-black tracking-tight">
        <span className="text-[#fff9e6]">Puzzle</span>
        <span className="text-[#ffc14d]">&amp;</span>
        <span className="text-[#c084fc]">Learn</span>
      </h1>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        {TOTAL_LEVELS} puzzles · Learn a new fact every level
      </p>

      {/* Streak */}
      <div className="mt-4 flex justify-center">
        <div className="flex items-center gap-2 rounded-full bg-[#ffc14d] text-[#1e1b4b] px-4 py-2 shadow-glow">
          <span className="text-lg">🔥</span>
          <span className="text-sm font-extrabold tracking-wide">{data.streak} DAY{data.streak === 1 ? "" : "S"} STREAK</span>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-10 space-y-3">
        <button
          onClick={start}
          className="w-full rounded-2xl border-b-[6px] border-[#6d28d9] bg-[#8b5cf6] py-4 text-lg font-extrabold tracking-wide text-primary-foreground shadow-glow transition active:scale-[0.98]"
        >
          ▶ START GAME
        </button>
        {hasProgress && continueLevel <= TOTAL_LEVELS && (
          <button
            onClick={cont}
            className="w-full rounded-2xl border border-white/10 bg-gradient-secondary py-4 text-base font-extrabold tracking-wide text-primary-foreground shadow-card transition active:scale-[0.98]"
          >
            ▸ CONTINUE · LVL {continueLevel}
          </button>
        )}
        <Link
          to="/levels"
          className="block w-full rounded-2xl border border-white/10 bg-card/80 py-4 text-center text-base font-extrabold tracking-wide shadow-card"
        >
          📚 All Levels
        </Link>
      </div>

      {/* Progress */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-card/60 p-4">
        <div className="mb-2 flex items-center justify-between text-xs font-bold tracking-widest text-muted-foreground">
          <span>PROGRESS</span>
          <span>{data.completed.length}/{TOTAL_LEVELS} SOLVED</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-gradient-primary transition-all" style={{ width: `${Math.max(2, progressPct)}%` }} />
        </div>
      </div>

      {badge && (
        <div className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-yellow/30 bg-yellow/10 p-3 text-sm">
          <span className="text-xl">{badge.emoji}</span>
          <span className="font-bold">{badge.name} unlocked!</span>
        </div>
      )}

      {data.completed.length >= TOTAL_LEVELS && (
        <Link to="/finish" className="mt-4 block rounded-2xl bg-gradient-primary py-3 text-center font-extrabold shadow-glow">
          🎉 See Final Reward
        </Link>
      )}

      {/* Footer */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={() => { clearUser(); window.location.reload(); }}
          className="text-xs font-bold text-muted-foreground underline decoration-white/20 hover:text-white transition"
        >
          Logout / Switch User
        </button>
      </div>

      {/* Hidden but ensures levels & icons are referenced for tree-shake safety */}
      <span className="sr-only">{LEVELS.length} levels · {Object.keys(CATEGORY_ICON).length} categories</span>
    </div>
  );
}
