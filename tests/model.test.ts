import { test } from "node:test";
import assert from "node:assert/strict";
import {
  fresh,
  nextLesson,
  studied,
  complete,
  nextDrill,
  exerciseCount,
  recordAnswer,
  results,
  rounds,
  readBackup,
  validate,
  type Game,
} from "../src/model.ts";
import { teaching } from "../src/teaching.ts";

test("all rounds are playable and practice rotates before repeating", () => {
  let s = fresh(),
    count = 0;
  for (let i = 0; i < 30; i++) {
    s = complete(s, { mode: "lesson", i, j: 0 });
    for (const j of [2, 3, 4, 5, 6, 7, 8, 9, 1, 0].filter(
      (j) => j < exerciseCount(i),
    )) {
      const pair = rounds(i, j);
      for (const q of pair) {
        assert.ok(q.prompt);
        for (const r of q.replies) assert.ok(r.text.length <= 48, r.text);
        assert.ok(q.tip || q.replies.every((r) => r.note));
        if (i < 5) assert.equal(q.replies.filter((r) => r.credit).length, 2);
        assert.ok(pair[0].scene);
        assert.equal(q.replies.length, i < 5 ? 4 : 3);
        assert.ok(q.replies[0].credit);
        assert.ok(q.replies.some((r) => !r.credit));
        assert.ok(q.replies.every((r) => r.text.trim()));
        assert.equal(
          new Set(q.replies.map((r) => r.text)).size,
          q.replies.length,
        );
        count++;
      }

      assert.equal(nextDrill(s, i), j);
      const game: Game = { mode: "quiz", i, j };
      for (let k = 0; k < 2; k++) s = recordAnswer(s, game, k, true);
      s = complete(s, game);
      // Simulate chronological play even on a fast test runner.
      s.seen[i + "-" + j] = count;
    }
    assert.equal(results(s, i).length, 2 * exerciseCount(i));
    assert.equal(nextDrill(s, i), 2);
  }
  assert.equal(count, 390);
  assert.equal(s.done, 30);
  assert.deepEqual(validate(JSON.parse(JSON.stringify(s))), s);
});
test("reading in any order, rehearsing and scoring first quiz attempts", () => {
  assert.equal(teaching.length, 30);
  for (const page of teaching)
    for (const text of Object.values(page)) assert.ok(text.trim());
  const game: Game = { mode: "lesson", i: 8, j: 0 };
  let s = complete({ ...fresh(), done: 2 }, game);
  assert.deepEqual(studied(s), [0, 1, 8]);
  assert.equal(nextLesson(s), 2);
  assert.equal(complete(s, game), s);
  assert.throws(() => validate({ ...s, studied: [0, 1, 1] }));
  s = complete(s, { ...game, mode: "practice" });
  assert.equal(s.xp, 15);
  assert.equal(s.streak, 1);
  assert.deepEqual(results(s, 8), []);
  const quiz: Game = { ...game, mode: "quiz" };
  s = recordAnswer(s, quiz, 0, false);
  s = recordAnswer(s, quiz, 0, true);
  assert.deepEqual(results(s, 8), [false]);
  assert.equal(s.xp, 30);
});
test("version 1 backup compatibility and rejection of invalid progress", async () => {
  const progress = {
    done: 1,
    base: [true, false],
    results: { "0-0-0": true },
    xp: 35,
    streak: 1,
    day: 20000,
    seen: { "0-0": 1730000000000 },
  };
  const file = (version: number) =>
    new File([JSON.stringify({ app: "OKRA", version, progress })], "okra.json");
  assert.deepEqual(await readBackup(file(1)), progress);
  await assert.rejects(readBackup(file(2)));
  assert.throws(() => validate({ ...progress, results: { "0-0-0": "false" } }));
  assert.throws(() => validate({ ...progress, done: 31 }));
});

test("start with any manipulation lesson and keep progress", () => {
  const s = complete(fresh(), { mode: "lesson", i: 17, j: 0 });
  assert.deepEqual(studied(validate(s)), [17]);
  assert.equal(nextLesson(s, 17), 18);
  assert.throws(() => validate({ ...s, seen: { "17-3": 1 } }));
  assert.throws(() => validate({ ...s, results: { "30-1-0": true } }));
});
