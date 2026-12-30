import { lessons, type Round } from "./lessons.ts";
import { drills } from "./drills.ts";

export type Progress = {
  done: number;
  base: boolean[];
  results: Record<string, boolean>;
  xp: number;
  streak: number;
  day: number;
  seen: Record<string, number>;
};
export type Game = {
  mode: "assessment" | "lesson" | "practice" | "review";
  i: number;
  j: number;
};
export const fresh = (): Progress => ({
  done: 0,
  base: [],
  results: {},
  xp: 0,
  streak: 0,
  day: 0,
  seen: {},
});
export function load() {
  try {
    return {
      progress: localStorage.okra1
        ? validate(JSON.parse(localStorage.okra1))
        : fresh(),
      welcome: !localStorage.okra1 && !localStorage.okraWelcome,
      persistent: true,
    };
  } catch {
    return { progress: fresh(), welcome: true, persistent: false };
  }
}
export const pct = (a: boolean[]) =>
  a.length
    ? Math.round((a.filter(Boolean).length / a.length) * 100) + "%"
    : "—";
export const today = () => {
  let d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
};
export function rounds(i: number, j: number): [Round, Round] {
  if (!j) return [lessons[i][3], lessons[i][4]];
  return drills[i][j - 1];
}
// Keep the initial check short. Reviews still show the full set of replies.
export function assessmentRound(skill: number): Round {
  const [question] = rounds(skill, 1);
  return { ...question, replies: question.replies.slice(0, 3) };
}
export function results(s: Progress, i: number) {
  return Object.entries(s.results)
    .filter(([k]) => k.startsWith(i + "-"))
    .map(([, v]) => v);
}
export function nextDrill(s: Progress, i: number) {
  const choices = Array.from({ length: 8 }, (_, k) => k + 2);
  return choices.sort(
    (a, b) => (s.seen[i + "-" + a] || 0) - (s.seen[i + "-" + b] || 0),
  )[0];
}
export function weak(s: Progress) {
  const value = (i: number) => {
    const v = results(s, i);
    return (
      (v.filter(Boolean).length + 1) / (v.length + 2) +
      (s.base[i] === false ? -0.15 : 0) +
      v.length * 0.008
    );
  };
  return lessons.map((_, i) => i).sort((a, b) => value(a) - value(b))[0];
}
export function recordAnswer(
  s: Progress,
  game: Game,
  k: number,
  correct: boolean,
) {
  if (game.mode === "review") return s;
  const day = today(),
    streak = day === s.day ? s.streak : day === s.day + 1 ? s.streak + 1 : 1;
  const next = { ...s, day, streak, xp: s.xp + (correct ? 10 : 5) };
  if (game.mode === "assessment") next.base = [...s.base, correct];
  else {
    const key = [game.i, game.j, k].join("-");
    next.results = { ...s.results, [key]: s.results[key] ?? correct };
  }
  return next;
}
export function complete(s: Progress, g: Game): Progress {
  return {
    ...s,
    done: g.mode === "lesson" && g.i === s.done ? s.done + 1 : s.done,
    seen: { ...s.seen, [g.i + "-" + g.j]: Date.now() },
  };
}
function record(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object" && !Array.isArray(v);
}
function number(n: unknown): n is number {
  return typeof n === "number" && Number.isSafeInteger(n) && n >= 0;
}
export function validate(value: unknown): Progress {
  if (!record(value)) throw Error();
  const { done, base, results, xp, streak, day, seen } = value;
  if (
    !number(done) ||
    !number(xp) ||
    !number(streak) ||
    !number(day) ||
    done > lessons.length ||
    !Array.isArray(base) ||
    base.length > lessons.length ||
    base.some((v) => typeof v !== "boolean") ||
    !record(results) ||
    !record(seen)
  )
    throw Error();
  const clean = fresh();
  for (const [key, v] of Object.entries(results)) {
    if (!/^(?:[0-9]|1[0-4])-[02-9]-[01]$/.test(key) || typeof v !== "boolean")
      throw Error();
    clean.results[key] = v;
  }
  for (const [key, v] of Object.entries(seen)) {
    if (!/^(?:[0-9]|1[0-4])-[02-9]$/.test(key) || !number(v)) throw Error();
    clean.seen[key] = v;
  }
  return { ...clean, done, base, xp, streak, day };
}
export async function readBackup(file: File) {
  if (file.size > 100000) throw Error();
  const data: unknown = JSON.parse(await file.text());
  if (!record(data) || data.app !== "OKRA" || data.version !== 1) throw Error();
  return validate(data.progress);
}
