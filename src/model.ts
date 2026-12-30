import { lessons, type Round } from "./lessons.ts";
import { drills } from "./drills.ts";

export type Progress = {
  done: number;
  // Retain legacy starting scores so existing backup files round-trip.
  base: boolean[];
  studied?: number[];
  results: Record<string, boolean>;
  xp: number;
  streak: number;
  day: number;
  seen: Record<string, number>;
};
export type Game = {
  mode: "lesson" | "practice" | "quiz";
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
export function studied(s: Progress) {
  return s.studied ?? Array.from({ length: s.done }, (_, i) => i);
}
export function nextLesson(s: Progress, after = -1) {
  const done = studied(s);
  for (let offset = 1; offset <= lessons.length; offset++) {
    const i = (after + offset) % lessons.length;
    if (!done.includes(i)) return i;
  }
  return -1;
}
export function results(s: Progress, i: number) {
  return Object.entries(s.results)
    .filter(([k]) => k.startsWith(i + "-"))
    .map(([, v]) => v);
}
export const exerciseCount = (i: number) => drills[i].length + 1;
export function nextDrill(s: Progress, i: number) {
  const choices = [2, 3, 4, 5, 6, 7, 8, 9, 1, 0].filter(
    (j) => j < exerciseCount(i),
  );
  return choices.sort(
    (a, b) => (s.seen[i + "-" + a] || 0) - (s.seen[i + "-" + b] || 0),
  )[0];
}
export function weak(s: Progress) {
  const ids = studied(s);
  if (!ids.length) return 0;
  const value = (i: number) => {
    const v = results(s, i);
    return (v.filter(Boolean).length + 1) / (v.length + 2) + v.length * 0.008;
  };
  return [...ids].sort((a, b) => value(a) - value(b))[0];
}
function award(s: Progress, xp: number) {
  const day = today();
  const streak =
    day === s.day ? s.streak : day === s.day + 1 ? s.streak + 1 : 1;
  return { ...s, day, streak, xp: s.xp + xp };
}
export function recordAnswer(
  s: Progress,
  game: Game,
  k: number,
  correct: boolean,
) {
  if (game.mode !== "quiz") return s;
  const key = [game.i, game.j, k].join("-");
  return {
    ...award(s, correct ? 10 : 5),
    results: { ...s.results, [key]: s.results[key] ?? correct },
  };
}
export function complete(s: Progress, g: Game): Progress {
  if (g.mode === "lesson") {
    const read = studied(s);
    if (read.includes(g.i)) return s;
    return { ...award(s, 10), studied: [...read, g.i], done: read.length + 1 };
  }
  return {
    ...(g.mode === "practice" ? award(s, 5) : s),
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
  if (value.studied !== undefined) {
    const read = value.studied;
    if (
      !Array.isArray(read) ||
      read.length !== done ||
      new Set(read).size !== read.length ||
      read.some((i) => !number(i) || i >= lessons.length)
    )
      throw Error();
    clean.studied = read;
  }
  function validKey(key: string, score: boolean) {
    if (!(score ? /^(0|[1-9]\d*)-\d-[01]$/ : /^(0|[1-9]\d*)-\d$/).test(key))
      return false;
    const [i, j] = key.split("-").map(Number);
    return i < lessons.length && j < exerciseCount(i);
  }
  for (const [key, v] of Object.entries(results)) {
    if (!validKey(key, true) || typeof v !== "boolean") throw Error();
    clean.results[key] = v;
  }
  for (const [key, v] of Object.entries(seen)) {
    if (!validKey(key, false) || !number(v)) throw Error();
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
