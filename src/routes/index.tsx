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
      {
        name: "description",
        content:
          "40 fun jigsaw puzzles for kids 5–10. Learn a new fact every level — monuments, animals, space, vehicles and more.",
      },
      { property: "og:title", content: "Puzzle & Learn" },
      {
        property: "og:description",
        content: "40 fun jigsaw puzzles for kids — learn a new fact every level.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [data, setData] = useState<SaveData | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [ready, setReady] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [viewingProfile, setViewingProfile] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([loadData(), loadUser()]).then(([d, u]) => {
      setData(d);
      setUser(u);
      setReady(true);
    });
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
                  background: [
                    "#3b82f6",
                    "#a855f7",
                    "#f59e0b",
                    "#06b6d4",
                    "#ef4444",
                    "#facc15",
                    "#10b981",
                    "#8b5cf6",
                    "#ec4899",
                  ][i],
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
            onClick={() => {
              sfx.click();
              setShowSignup(true);
            }}
            className="w-full rounded-2xl border-b-[6px] border-[#6d28d9] bg-[#8b5cf6] py-4 text-xl font-extrabold tracking-wide text-primary-foreground shadow-glow transition active:scale-[0.98]"
          >
            ▶ LET'S PLAY
          </button>
        </div>
      );
    }
    return (
      <SignupScreen
        onDone={(u) => {
          setUser(u);
          loadData().then(setData);
        }}
      />
    );
  }

  if (editingProfile)
    return (
      <SignupScreen
        initialUser={user}
        onDone={(u) => {
          setUser(u);
          loadData().then(setData);
          setEditingProfile(false);
          setViewingProfile(true);
        }}
      />
    );

  if (viewingProfile) {
    const progressPct = (data.completed.length / TOTAL_LEVELS) * 100;
    
    return (
      <div className="starfield relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 py-6 overflow-hidden">
        
        {/* Header */}
        <div className="relative flex items-center justify-center mb-10">
          <button 
            onClick={() => setViewingProfile(false)}
            className="absolute left-0 flex h-12 w-12 items-center justify-center rounded-full bg-[#8b5cf6] text-white shadow-card transition active:scale-95 text-2xl font-black pb-1"
          >
            ←
          </button>
          <div className="flex items-center gap-2">
            <span className="text-[#ffc14d] text-2xl">🪄</span>
            <h2 className="text-3xl font-black text-[#ffc14d] tracking-wide" style={{ textShadow: "0 4px 12px rgba(255, 193, 77, 0.3)" }}>
              My Profile
            </h2>
            <span className="text-[#ffc14d] text-2xl">🪄</span>
          </div>
        </div>

        {/* Avatar Section */}
        <div className="flex flex-col items-center relative z-10">
          <div className="relative mb-4">
            <div className="absolute -right-2 -top-4 text-4xl rotate-[15deg] z-20">👑</div>
            <div className="flex h-32 w-32 items-center justify-center rounded-full border-[6px] border-[#a855f7]/30 bg-[#c084fc]/20 shadow-glow text-7xl">
              {user.avatar || "👤"}
            </div>
          </div>
          
          <div className="rounded-full bg-[#fff9e6] px-8 py-2 shadow-card mb-2">
            <h1 className="text-3xl font-black text-[#1e1b4b] tracking-tight">{user.nickname || user.name}</h1>
          </div>
          
          <div className="rounded-full bg-[#8b5cf6] px-4 py-1 mb-2 shadow-sm">
            <p className="text-sm font-extrabold text-white tracking-wider">Age: {user.age || "Unknown"}</p>
          </div>
          
          <div className="flex items-center gap-2 mt-1 text-[#ffc14d]">
            <span className="text-lg">🪄</span>
            <span className="font-extrabold text-white text-sm tracking-widest">{user.avatar === "🦄" ? "Unicorn" : user.avatar === "🐰" ? "Bunny" : user.avatar === "🐸" ? "Frog" : user.avatar === "🐨" ? "Koala" : "Puzzle"} Lover</span>
            <span className="text-lg">🪄</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-8 grid grid-cols-2 gap-4 relative z-10">
          <div className="rounded-3xl bg-[#ffe4a0] p-4 flex flex-col items-center justify-center shadow-card relative overflow-hidden">
            <div className="flex items-center justify-center gap-3 w-full">
              <span className="text-5xl drop-shadow-md">🔥</span>
              <div className="flex flex-col items-center">
                <span className="text-4xl font-black text-[#1e1b4b] tracking-tighter">{data.streak}</span>
              </div>
            </div>
            <span className="mt-1 text-xs font-black tracking-widest text-[#1e1b4b]/70">DAY STREAK</span>
          </div>
          
          <div className="rounded-3xl bg-[#d8b4fe] p-4 flex flex-col items-center justify-center shadow-card relative overflow-hidden">
            <div className="flex items-center justify-center gap-3 w-full">
              <span className="text-5xl drop-shadow-md">⭐</span>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black text-[#1e1b4b] tracking-tighter">{data.totalScore}</span>
              </div>
            </div>
            <span className="mt-1 text-xs font-black tracking-widest text-[#1e1b4b]/70">SCORE</span>
          </div>
          
          <div className="col-span-2 rounded-3xl bg-[#4c1d95]/40 border-2 border-[#8b5cf6]/30 p-5 shadow-card relative overflow-hidden flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-3">
              <span className="text-5xl drop-shadow-md animate-bounce-slow">🧩</span>
              <div className="flex flex-col">
                <div className="text-3xl font-black text-white tracking-tighter">
                  {data.completed.length} <span className="text-xl text-white/70">/ {TOTAL_LEVELS}</span>
                </div>
                <span className="text-xs font-black tracking-widest text-white/70">PUZZLES SOLVED</span>
              </div>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-[#1e1b4b]/50">
              <div
                className="h-full bg-[#a3e635] transition-all rounded-full"
                style={{ width: `${Math.max(4, progressPct)}%` }}
              />
            </div>
            <div className="absolute right-4 bottom-6 text-xl text-[#ffc14d] rotate-12 opacity-80">✨</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-auto pt-8 space-y-3 relative z-10">
          <button
            onClick={() => {
              setViewingProfile(false);
              setEditingProfile(true);
            }}
            className="flex items-center justify-center gap-2 w-full rounded-[2rem] border-b-[6px] border-[#6d28d9] bg-[#8b5cf6] py-4 text-lg font-extrabold tracking-wide text-white shadow-glow active:scale-95 transition"
          >
            <span>✏️</span> EDIT PROFILE
          </button>
          <button
            onClick={() => {
              clearUser();
              window.location.reload();
            }}
            className="flex items-center justify-center gap-2 w-full rounded-[2rem] border-b-[6px] border-[#312e81] bg-[#4f46e5] py-4 text-lg font-extrabold tracking-wide text-white shadow-card active:scale-95 transition"
          >
            <span>👥</span> SWITCH PLAYER
          </button>
        </div>
      </div>
    );
  }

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

  const start = () => {
    sfx.click();
    navigate({ to: "/levels" });
  };
  const cont = () => {
    sfx.click();
    navigate({ to: "/play/$level", params: { level: String(continueLevel) } });
  };

  // 9 preview icons for the hero logo
  const heroIcons = ["🏛️", "🚀", "🔦", "🌍", "🗼", "💡", "🏔️", "⚛️", "🌙"];

  return (
    <div className="starfield relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-10 pt-6">
      {/* Top bar */}
      <div className="mb-8 flex items-center justify-between">
        <button
          onClick={() => setViewingProfile(true)}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-card/60 px-3 py-1.5 shadow-card transition hover:bg-white/10 active:scale-95"
        >
          <span className="text-xl">{user.avatar || "👤"}</span>
          <div className="flex flex-col text-left">
            <span className="text-xs font-extrabold leading-tight">
              {user.nickname || user.name}
            </span>
            <span className="text-[10px] font-bold tracking-widest text-cyan/80 leading-tight">
              VIEW PROFILE
            </span>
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
              background: [
                "#3b82f6",
                "#a855f7",
                "#f59e0b",
                "#06b6d4",
                "#ef4444",
                "#facc15",
                "#10b981",
                "#8b5cf6",
                "#ec4899",
              ][i],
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
          <span className="text-sm font-extrabold tracking-wide">
            {data.streak} DAY{data.streak === 1 ? "" : "S"} STREAK
          </span>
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
            className="w-full rounded-2xl border-b-[6px] border-[#0891b2] bg-[#06b6d4] py-4 text-base font-extrabold tracking-wide text-primary-foreground shadow-card transition active:scale-[0.98]"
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
          <span>
            {data.completed.length}/{TOTAL_LEVELS} SOLVED
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-gradient-primary transition-all"
            style={{ width: `${Math.max(2, progressPct)}%` }}
          />
        </div>
      </div>

      {badge && (
        <div className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-yellow/30 bg-yellow/10 p-3 text-sm">
          <span className="text-xl">{badge.emoji}</span>
          <span className="font-bold">{badge.name} unlocked!</span>
        </div>
      )}

      {data.completed.length >= TOTAL_LEVELS && (
        <Link
          to="/finish"
          className="mt-4 block rounded-2xl border-b-[6px] border-[#6d28d9] bg-[#8b5cf6] py-3 text-center font-extrabold shadow-glow text-primary-foreground active:scale-[0.98] transition"
        >
          🎉 See Final Reward
        </Link>
      )}

      {/* Footer is now empty as switch profile moved to Profile View */}
      <div className="mt-8 flex justify-center pb-8" />

      {/* Hidden but ensures levels & icons are referenced for tree-shake safety */}
      <span className="sr-only">
        {LEVELS.length} levels · {Object.keys(CATEGORY_ICON).length} categories
      </span>
    </div>
  );
}
