import { loadUser } from "./user";

const LEGACY_KEY = "puzzle-learn-v1";

export interface SaveData {
  unlocked: number; // highest unlocked level (1..40)
  completed: number[]; // completed level ids
  bestScores: Record<number, number>; // level -> best score
  totalScore: number;
  streak: number;
  lastPlayedDate: string | null; // YYYY-MM-DD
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

export function getStorageKey() {
  const user = loadUser();
  if (user && user.id) {
    if (user.id === "player_legacy") {
      return LEGACY_KEY;
    }
    return `puzzle-learn-progress-${user.id}`;
  }
  return LEGACY_KEY;
}

export function loadData(): SaveData {
  if (typeof window === "undefined") return defaultData;
  try {
    const raw = localStorage.getItem(getStorageKey());
    if (!raw) return defaultData;
    return { ...defaultData, ...JSON.parse(raw) };
  } catch {
    return defaultData;
  }
}

export function saveData(d: SaveData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(getStorageKey(), JSON.stringify(d));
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

export function completeLevel(level: number, score: number): SaveData {
  let d = loadData();
  d = updateStreak(d);
  if (!d.completed.includes(level)) {
    d.completed = [...d.completed, level];
    d.totalScore += score;
  }
  d.unlocked = Math.max(d.unlocked, Math.min(40, level + 1));
  const prev = d.bestScores[level] ?? 0;
  if (score > prev) d.bestScores[level] = score;
  saveData(d);
  return d;
}

export function setSound(on: boolean) {
  const d = loadData();
  d.soundOn = on;
  saveData(d);
}
