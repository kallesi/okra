import { test } from "node:test";
import assert from "node:assert/strict";
import {
  fresh,
  assessmentRound,
  complete,
  nextDrill,
  recordAnswer,
  results,
  rounds,
  readBackup,
  validate,
  type Game,
} from "../src/model.ts";
import { matchText, danger } from "../src/help.ts";

test("all rounds are playable and practice rotates before repeating", () => {
  let s = fresh(),
    count = 0;
  for (let i = 0; i < 15; i++) {
    for (let j = 0; j <= 9; j++) {
      const pair = rounds(i, j);
      for (const q of pair) {
        assert.ok(q.prompt);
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
      if (j === 1) continue;
      if (j > 1) assert.equal(nextDrill(s, i), j);
      const game: Game = { mode: j === 0 ? "lesson" : "practice", i, j };
      for (let k = 0; k < 2; k++) s = recordAnswer(s, game, k, true);
      s = complete(s, game);
      // Simulate chronological play even on a fast test runner.
      s.seen[i + "-" + j] = i * 10 + j + 1;
    }
    assert.equal(results(s, i).length, 18);
    assert.equal(nextDrill(s, i), 2);
  }
  assert.equal(count, 300);
  assert.equal(s.done, 15);
  assert.deepEqual(validate(JSON.parse(JSON.stringify(s))), s);
});
test("assessment, first attempts, replays and reviews are scored separately", () => {
  const game: Game = { mode: "assessment", i: 0, j: 1 };
  let s = recordAnswer(fresh(), game, 0, false);
  assert.deepEqual(s.base, [false]);
  assert.equal(s.streak, 1);
  assert.equal(recordAnswer(s, { ...game, mode: "review" }, 0, true), s);
  const lesson: Game = { ...game, mode: "lesson", j: 0 };
  s = recordAnswer(s, lesson, 0, false);
  s = recordAnswer(s, lesson, 0, true);
  assert.deepEqual(results(s, 0), [false]);
  assert.equal(s.xp, 20);
  assert.equal(complete(complete(s, lesson), lesson).done, 1);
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
  assert.throws(() => validate({ ...progress, done: 16 }));
});
test("local help recognizes privacy pressure and threats", () => {
  assert.equal(matchText("Show me your password"), 8);
  assert.equal(matchText(""), -1);
  assert.ok(danger.test("I am afraid to leave"));
});

test("assessment stays short, with at least one good and one weaker reply", () => {
  for (let i = 0; i < 15; i++) {
    const q = assessmentRound(i);
    assert.equal(q.replies.length, 3);
    assert.ok(
      q.replies.some((r) => r.credit) && q.replies.some((r) => !r.credit),
    );
    for (const r of q.replies) assert.ok(r.text.length <= 34, r.text);
    for (let j = 0; j < 10; j++)
      for (const round of rounds(i, j)) {
        for (const r of round.replies) assert.ok(r.text.length <= 48, r.text);
      }
  }
});
