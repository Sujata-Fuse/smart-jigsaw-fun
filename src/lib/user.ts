import { supabase } from "./supabase";

const ACTIVE_ID_KEY = "puzzle-learn-active-user-v1";

export interface UserProfile {
  id?: string;
  name: string;
  nickname: string;
  age?: number;
  avatar?: string;
  createdAt: string;
}

export async function getDeviceId(): Promise<string> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (session) return session.user.id;

  const { data, error } = await supabase.auth.signInAnonymously();
  if (error || !data.user) throw new Error("Failed to initialize anonymous session");
  return data.user.id;
}

export async function loadUsers(): Promise<UserProfile[]> {
  if (typeof window === "undefined") return [];
  try {
    const deviceId = await getDeviceId();
    const { data } = await supabase
      .from("players")
      .select("*")
      .eq("auth_user_id", deviceId)
      .order("created_at", { ascending: true });

    if (!data) return [];

    return data.map((d: any) => ({
      id: d.id,
      name: d.name,
      nickname: d.nickname,
      age: d.age,
      avatar: d.avatar,
      createdAt: d.created_at,
    }));
  } catch (err) {
    console.error(err);
    return [];
  }
}

export async function loadUser(): Promise<UserProfile | null> {
  if (typeof window === "undefined") return null;
  const activeId = localStorage.getItem(ACTIVE_ID_KEY);
  if (!activeId) return null;

  const users = await loadUsers();
  return users.find((u) => u.id === activeId) || null;
}

export async function saveUser(u: UserProfile) {
  if (typeof window === "undefined") return;
  const deviceId = await getDeviceId();

  if (u.id) {
    await supabase
      .from("players")
      .update({
        name: u.name,
        nickname: u.nickname,
        age: u.age,
        avatar: u.avatar,
      })
      .eq("id", u.id);
  } else {
    const { data, error } = await supabase
      .from("players")
      .insert({
        auth_user_id: deviceId,
        name: u.name,
        nickname: u.nickname,
        age: u.age,
        avatar: u.avatar,
      })
      .select("id")
      .single();

    if (error) throw error;
    if (data) u.id = data.id;
  }

  if (u.id) {
    localStorage.setItem(ACTIVE_ID_KEY, u.id);
  }
}

export function clearUser() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACTIVE_ID_KEY);
}
