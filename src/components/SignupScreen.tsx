import { useState } from "react";
import { saveUser, type UserProfile } from "@/lib/user";
import { sfx } from "@/lib/sound";

const AVATARS = ["🦁", "🐼", "🦊", "🐯", "🐵", "🦄", "🐰", "🐸", "🐨"];

export function SignupScreen({
  onDone,
  initialUser,
}: {
  onDone: (u: UserProfile) => void;
  initialUser?: UserProfile | null;
}) {
  const [name, setName] = useState(initialUser?.name || "");
  const [nickname, setNickname] = useState(initialUser?.nickname || "");
  const [age, setAge] = useState<string>(initialUser?.age?.toString() || "");
  const [avatar, setAvatar] = useState<string>(initialUser?.avatar || AVATARS[0]);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedNick = nickname.trim();
    if (trimmedName.length < 2) {
      setErr("Please enter your name (at least 2 letters).");
      return;
    }
    if (trimmedNick.length < 2) {
      setErr("Please enter a fun nickname (at least 2 letters).");
      return;
    }
    const ageNum = age ? Number(age) : undefined;
    if (age && (Number.isNaN(ageNum!) || ageNum! < 3 || ageNum! > 30)) {
      setErr("Age should be between 3 and 30.");
      return;
    }
    const user: UserProfile = {
      ...(initialUser?.id ? { id: initialUser.id } : {}),
      name: trimmedName,
      nickname: trimmedNick,
      age: ageNum,
      avatar,
      createdAt: initialUser?.createdAt || new Date().toISOString(),
    };
    try {
      await saveUser(user);
      sfx.click();
      onDone(user);
    } catch (e: any) {
      console.error("Save User Error:", e);
      setErr(`Failed: ${e?.message || JSON.stringify(e)}`);
    }
  };

  return (
    <div className="starfield relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-10 pt-8">
      <div className="mx-auto mb-4 grid w-32 grid-cols-3 gap-1.5 rounded-2xl border border-white/10 bg-card/60 p-2 shadow-card">
        {["🧩", "🚀", "🌟", "🦁", "🌍", "🎨", "🏛️", "🎓", "🏆"].map((ic, i) => (
          <div
            key={i}
            className="flex aspect-square items-center justify-center rounded-lg text-xl shadow-card"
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

      <h1 className="text-center text-4xl font-black tracking-tight">
        <span className="bg-gradient-title">{initialUser ? "Edit Profile" : "Create Profile"}</span>
      </h1>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        {initialUser ? "Update your details below" : "Enter your details to get started 🎉"}
      </p>

      <form onSubmit={submit} className="mt-8 space-y-5">
        <div>
          <label className="mb-2 block text-xs font-bold tracking-widest text-muted-foreground">
            YOUR NAME *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Type your real name"
            maxLength={20}
            autoFocus
            className="w-full rounded-2xl border border-white/10 bg-card/80 px-4 py-4 text-lg font-bold outline-none focus:border-cyan/60"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold tracking-widest text-muted-foreground">
            CHOOSE A FUN NICKNAME *
          </label>
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="Enter your nickname"
            maxLength={20}
            className="w-full rounded-2xl border border-white/10 bg-card/80 px-4 py-4 text-lg font-bold outline-none focus:border-cyan/60"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold tracking-widest text-muted-foreground">
            AGE (OPTIONAL)
          </label>
          <input
            type="number"
            inputMode="numeric"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="5 – 10"
            min={3}
            max={15}
            className="w-full rounded-2xl border border-white/10 bg-card/80 px-4 py-4 text-lg font-bold outline-none focus:border-cyan/60"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold tracking-widest text-muted-foreground">
            PICK YOUR AVATAR
          </label>
          <div className="grid grid-cols-5 gap-2">
            {AVATARS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => {
                  setAvatar(a);
                  sfx.click();
                }}
                className={`flex aspect-square items-center justify-center rounded-xl border-2 text-2xl transition ${
                  avatar === a
                    ? "border-[#6d28d9] bg-[#8b5cf6] shadow-glow scale-105"
                    : "border-white/10 bg-card/60"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        {err && (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-center text-sm font-semibold text-red-300">
            {err}
          </div>
        )}

        <button
          type="submit"
          className="w-full rounded-2xl border-b-[6px] border-[#6d28d9] bg-[#8b5cf6] py-4 text-lg font-extrabold tracking-wide text-primary-foreground shadow-glow transition active:scale-[0.98]"
        >
          {initialUser ? "💾 SAVE PROFILE" : "▶ START PLAYING"}
        </button>
      </form>
    </div>
  );
}
