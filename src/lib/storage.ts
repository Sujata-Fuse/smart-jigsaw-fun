import { supabase } from "./supabase";

export interface SaveData {
  unlocked: number;
  completed: number[];
  bestScores: Record<number, number>;
  totalScore: number;
  streak: number;
  lastPlayedDate: string | null;
  soundOn: boolean;
}

const defaultData: SaveData = {
  unlocked: 1,
  completed: [],
  bestScores: {},
  totalScore: 0,
  streak: 0,
  lastPlayedDate: null,
  soundOn: true,
};

function getActivePlayerId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("puzzle-learn-active-user-v1");
}

export async function loadData(): Promise<SaveData> {
  const playerId = getActivePlayerId();
  if (!playerId) return defaultData;

  try {
    // Fetch progress
    const { data: progress } = await supabase
      .from("player_progress")
      .select("*")
      .eq("player_id", playerId)
      .maybeSingle();

    // Fetch scores
    const { data: scores } = await supabase
      .from("level_scores")
      .select("level_id, best_score")
      .eq("player_id", playerId);

    if (!progress) {
      // First time, create default progress
      await supabase.from("player_progress").insert({
        player_id: playerId,
        unlocked_level: 1,
        total_score: 0,
        streak: 0,
        sound_on: true,
      });
      return defaultData;
    }

    const bestScores: Record<number, number> = {};
    const completed: number[] = [];

    if (scores) {
      for (const row of scores) {
        bestScores[row.level_id] = row.best_score;
        completed.push(row.level_id);
      }
    }

    // Cache sound setting for synchronous reads in sound.ts
    if (typeof window !== "undefined") {
      localStorage.setItem(`sound-setting-${playerId}`, String(progress.sound_on));
    }

    return {
      unlocked: progress.unlocked_level,
      completed,
      bestScores,
      totalScore: progress.total_score,
      streak: progress.streak,
      lastPlayedDate: progress.last_played_date,
      soundOn: progress.sound_on,
    };
  } catch (err) {
    console.error(err);
    return defaultData;
  }
}

export function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function updateStreak(d: SaveData): SaveData {
  const today = todayStr();
  if (d.lastPlayedDate === today) return d;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
  let streak = d.streak;
  if (d.lastPlayedDate === yStr) streak += 1;
  else streak = 1;
  return { ...d, streak, lastPlayedDate: today };
}

export function badgeFor(streak: number): { name: string; emoji: string } | null {
  if (streak >= 30) return { name: "Super Learner Trophy", emoji: "🏆" };
  if (streak >= 15) return { name: "Gold Badge", emoji: "🥇" };
  if (streak >= 7) return { name: "Silver Badge", emoji: "🥈" };
  if (streak >= 3) return { name: "Bronze Badge", emoji: "🥉" };
  return null;
}

export async function completeLevel(level: number, score: number): Promise<SaveData> {
  let d = await loadData();
  d = updateStreak(d);

  if (!d.completed.includes(level)) {
    d.completed.push(level);
    d.totalScore += score;
  }

  d.unlocked = Math.max(d.unlocked, Math.min(40, level + 1));
  const prev = d.bestScores[level] ?? 0;
  const isNewBest = score > prev;
  if (isNewBest) {
    d.bestScores[level] = score;
  }

  const playerId = getActivePlayerId();
  if (playerId) {
    // Upsert level score if it's a new best
    if (isNewBest) {
      await supabase.from("level_scores").upsert(
        {
          player_id: playerId,
          level_id: level,
          best_score: score,
        },
        { onConflict: "player_id, level_id" },
      );
    }

    // Update progress
    await supabase
      .from("player_progress")
      .update({
        unlocked_level: d.unlocked,
        total_score: d.totalScore,
        streak: d.streak,
        last_played_date: d.lastPlayedDate,
      })
      .eq("player_id", playerId);
  }

  return d;
}

export async function setSound(on: boolean) {
  const playerId = getActivePlayerId();
  if (playerId) {
    await supabase.from("player_progress").update({ sound_on: on }).eq("player_id", playerId);
    if (typeof window !== "undefined") {
      localStorage.setItem(`sound-setting-${playerId}`, String(on));
    }
  }
}

// Synchronous helper for sound.ts
export function isSoundOnLocal(): boolean {
  if (typeof window === "undefined") return true;
  const playerId = getActivePlayerId();
  if (!playerId) return true;
  return localStorage.getItem(`sound-setting-${playerId}`) !== "false";
}
