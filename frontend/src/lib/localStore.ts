import type { GameId } from "@/lib/games";

export interface ScoreEntry {
  player: string;
  score: number;
  date: string;
}

export interface RecentEntry {
  gameId: GameId;
  at: number;
}

const FAVORITES_KEY = "gamyytime:favorites";
const THEME_KEY = "gamyytime:theme";
const SCORES_KEY = "gamyytime:scores";
const RECENT_KEY = "gamyytime:recent";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) as T : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window !== "undefined") window.localStorage.setItem(key, JSON.stringify(value));
}

export function getFavorites(): GameId[] {
  return readJson<GameId[]>(FAVORITES_KEY, []);
}

export function toggleFavorite(id: GameId): GameId[] {
  const favorites = getFavorites();
  const next = favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id];
  writeJson(FAVORITES_KEY, next);
  return next;
}

export function getTheme(): "dark" | "light" {
  const saved = readJson<"dark" | "light" | null>(THEME_KEY, null);
  if (saved === "dark" || saved === "light") return saved;
  if (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: light)").matches) return "light";
  return "dark";
}

export function saveTheme(theme: "dark" | "light") {
  writeJson(THEME_KEY, theme);
}

export function getScores(): Record<string, ScoreEntry[]> {
  return readJson<Record<string, ScoreEntry[]>>(SCORES_KEY, {});
}

export function getTopScores(gameId: GameId): ScoreEntry[] {
  return getScores()[gameId] ?? [];
}

export function getBestScore(gameId: GameId): number {
  return getTopScores(gameId).reduce((best, entry) => Math.max(best, entry.score), 0);
}

export function recordScore(gameId: GameId, score: number) {
  if (score <= 0) return;
  const scores = getScores();
  const entries = scores[gameId] ?? [];
  entries.push({ player: "Player", score, date: new Date().toISOString() });
  entries.sort((a, b) => b.score - a.score);
  scores[gameId] = entries.slice(0, 20);
  writeJson(SCORES_KEY, scores);
}

export function getRecentGames(): RecentEntry[] {
  return readJson<RecentEntry[]>(RECENT_KEY, []);
}

export function recordRecentGame(gameId: GameId) {
  const recent = getRecentGames().filter((entry) => entry.gameId !== gameId);
  recent.unshift({ gameId, at: Date.now() });
  writeJson(RECENT_KEY, recent.slice(0, 10));
}
