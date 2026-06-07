import type { Match, MeetingIdea, UserProfile } from "@/types";

export interface UserAccount {
  id: string;
  email: string;
  password: string;
  profile: UserProfile | null;
  myIdea: MeetingIdea | null;
  passedIds: string[];
  matches: Match[];
  createdAt: string;
}

const USERS_KEY = "meet-and-eat-users";
const SESSION_KEY = "meet-and-eat-session";

function loadUsers(): UserAccount[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as UserAccount[]) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: UserAccount[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getSessionUserId(): string | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return (JSON.parse(raw) as { userId: string }).userId ?? null;
  } catch {
    return null;
  }
}

function setSessionUserId(userId: string | null) {
  if (userId) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ userId }));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

export function findUserByEmail(email: string): UserAccount | undefined {
  const normalized = email.trim().toLowerCase();
  return loadUsers().find((u) => u.email === normalized);
}

export function findUserById(id: string): UserAccount | undefined {
  return loadUsers().find((u) => u.id === id);
}

export function registerUser(email: string, password: string): UserAccount {
  const normalized = email.trim().toLowerCase();
  if (findUserByEmail(normalized)) {
    throw new Error("Пользователь с таким email уже зарегистрирован");
  }
  if (password.length < 6) {
    throw new Error("Пароль должен быть не короче 6 символов");
  }

  const user: UserAccount = {
    id: `user-${Date.now()}`,
    email: normalized,
    password,
    profile: null,
    myIdea: null,
    passedIds: [],
    matches: [],
    createdAt: new Date().toISOString(),
  };

  const users = loadUsers();
  users.push(user);
  saveUsers(users);
  setSessionUserId(user.id);
  return user;
}

export function loginUser(email: string, password: string): UserAccount {
  const user = findUserByEmail(email);
  if (!user || user.password !== password) {
    throw new Error("Неверный email или пароль");
  }
  setSessionUserId(user.id);
  return user;
}

export function logoutUser() {
  setSessionUserId(null);
}

export function updateUserAccount(user: UserAccount) {
  const users = loadUsers();
  const index = users.findIndex((u) => u.id === user.id);
  if (index === -1) return;
  users[index] = user;
  saveUsers(users);
}

export function accountToAppState(user: UserAccount) {
  return {
    userId: user.id,
    email: user.email,
    profile: user.profile,
    myIdea: user.myIdea,
    passedIds: user.passedIds,
    matches: user.matches,
  };
}

export function appStateToAccount(
  userId: string,
  _email: string,
  state: {
    profile: UserProfile | null;
    myIdea: MeetingIdea | null;
    passedIds: string[];
    matches: Match[];
  },
): UserAccount | null {
  const existing = findUserById(userId);
  if (!existing) return null;
  return { ...existing, ...state };
}
