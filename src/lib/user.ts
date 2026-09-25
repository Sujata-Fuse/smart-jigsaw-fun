const USERS_KEY = "puzzle-learn-users-v1";
const ACTIVE_ID_KEY = "puzzle-learn-active-user-v1";
const LEGACY_USER_KEY = "puzzle-learn-user-v1";

export interface UserProfile {
  id?: string;
  name: string;
  nickname: string;
  age?: number;
  avatar?: string;
  createdAt: string;
}

export function loadUsers(): UserProfile[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw) return JSON.parse(raw) as UserProfile[];
    
    const oldRaw = localStorage.getItem(LEGACY_USER_KEY);
    if (oldRaw) {
      const oldUser = JSON.parse(oldRaw) as UserProfile;
      if (!oldUser.id) oldUser.id = "player_legacy";
      localStorage.setItem(USERS_KEY, JSON.stringify([oldUser]));
      localStorage.removeItem(LEGACY_USER_KEY);
      if (!localStorage.getItem(ACTIVE_ID_KEY)) {
        localStorage.setItem(ACTIVE_ID_KEY, oldUser.id);
      }
      return [oldUser];
    }
    return [];
  } catch {
    return [];
  }
}

export function loadUser(): UserProfile | null {
  if (typeof window === "undefined") return null;
  const activeId = localStorage.getItem(ACTIVE_ID_KEY);
  if (!activeId) {
    return null;
  }
  const users = loadUsers();
  return users.find(u => u.id === activeId) || null;
}

export function saveUser(u: UserProfile) {
  if (typeof window === "undefined") return;
  const users = loadUsers();
  
  let existingIndex = -1;
  if (u.id) {
    existingIndex = users.findIndex(x => x.id === u.id);
  } else {
    existingIndex = users.findIndex(x => x.nickname.toLowerCase() === u.nickname.toLowerCase());
  }

  if (existingIndex >= 0) {
    u.id = users[existingIndex].id;
    users[existingIndex] = u;
  } else {
    if (!u.id) {
      u.id = "player_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7);
    }
    users.push(u);
  }
  
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  localStorage.setItem(ACTIVE_ID_KEY, u.id!);
}

export function clearUser() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACTIVE_ID_KEY);
}
