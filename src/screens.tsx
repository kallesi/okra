import { useState, useRef, useEffect } from "preact/hooks";
import { lessons, levels } from "./lessons";
import { pct, results, weak } from "./model";
import { patterns, danger, safety, matchText } from "./help";
import { Bar, Guide, Icon, Tile, useApp, wizard } from "./ui";

function Assessment() {
  const { s, start } = useApp();
  return (
    <button
      class="primary"
      onClick={() => start({ mode: "assessment", i: s.base.length, j: 1 })}
    >
      {s.base.length ? "Resume" : "Start"} assessment{" "}
      <Icon name="arrow-right" size={18} />
    </button>
  );
}
export function Learn() {
  const { s, show, close, start } = useApp();
  const [level, setLevel] = useState(Math.min(2, Math.floor(s.done / 5)));
  const count = Math.min(5, Math.max(0, s.done - level * 5));
  function select(i: number) {
    setLevel(i);
    close();
    window.scrollTo(0, 0);
  }
  function choose() {
    show(
      "Choose level",
      levels.map((l, i) => (
        <button class="choice" key={i} onClick={() => select(i)}>
          Level {i + 1} · {l}{" "}
          <Icon name={i * 5 > s.done ? "lock-keyhole" : "chevron-right"} />
        </button>
      )),
    );
  }
  function intro(i: number) {
    if (i > s.done)
      return show(
        "Lesson locked",
        <>
          <p>Finish {lessons[s.done][0]} first, or explore the Library.</p>
          <button class="primary" onClick={() => intro(s.done)}>
            Go to next lesson
          </button>
        </>,
      );
    show(
      lessons[i][0],
      <>
        <Guide>{lessons[i][2]}</Guide>
        <button
          class="primary"
          onClick={() => start({ mode: "lesson", i, j: 0 })}
        >
          Begin lesson <Icon name="play" size={16} />
        </button>
      </>,
    );
  }
  return (
    <div key={level} class="learn">
      <section class="hero">
        <div>
          <button class="pill" onClick={choose}>
            Level {level + 1} <Icon name="chevron-down" size={16} />
          </button>
          <h1>{levels[level]}</h1>
          {s.base.length < 15 ? (
            <>
              <p>15 questions · 3 minutes</p>
              <Assessment />
            </>
          ) : (
            <>
              <p>{count} of 5 lessons complete</p>
              <Bar n={count * 20} />
            </>
          )}
        </div>
        {wizard}
      </section>
      <div class="between section">
        <h2>Lesson path</h2>
        <span>{count} / 5 completed</span>
      </div>
      <div class="path">
        {lessons.map(
          ([t, d], i) =>
            Math.floor(i / 5) === level && (
              <button
                key={i}
                onClick={() => intro(i)}
                class={"row " + (i === s.done ? "current" : "")}
              >
                <Tile i={i} />
                <div>
                  <small>LESSON {i + 1}</small>
                  <strong>{t}</strong>
                  <span class="desc">{d}</span>
                </div>
                {i === s.done ? (
                  <b class="primary">
                    <Icon name="play" size={15} /> Start
                  </b>
                ) : i < s.done ? (
                  <Icon name="circle-check" size={24} />
                ) : (
                  <Icon name="lock-keyhole" size={20} />
                )}
              </button>
            ),
        )}
      </div>
      {level < 2 && (
        <button class="nextLevel" onClick={() => select(level + 1)}>
          Level {level + 2} · {levels[level + 1]}
          <Icon name="chevron-right" />
        </button>
      )}
    </div>
  );
}
function Skills({
  select,
  score = true,
}: {
  select: (i: number) => void;
  score?: boolean;
}) {
  const { s } = useApp();
  return (
    <>
      {lessons.map(([t, d], i) => {
        const a = results(s, i),
          n = a.length,
          rate = a.filter(Boolean).length / n;
        const rank = !n
          ? "Unrated"
          : n < 4
            ? "Early estimate"
            : rate < 0.5
              ? "Needs work"
              : rate < 0.8
                ? "Developing"
                : n < 10
                  ? "On track"
                  : "Strong";
        return (
          <button key={i} class="row skill" onClick={() => select(i)}>
            <Tile i={i} />
            <div>
              <strong>{t}</strong>
              <span>{score ? rank + " · " + n + "/18 rated" : d}</span>
              {score && <Bar n={(rate || 0) * 100} />}
            </div>
            {score ? pct(a) : <Icon name="chevron-right" />}
          </button>
        );
      })}
    </>
  );
}
export function Practice() {
  const { s, train } = useApp(),
    i = weak(s);
  return (
    <>
      <h1>Practice</h1>
      <Guide>
        Try <b>{lessons[i][0]}</b>. More than one reply can work.
        <button class="primary" onClick={() => train(i)}>
          Practice now <Icon name="arrow-right" size={16} />
        </button>
      </Guide>
      <h2>Choose a skill</h2>
      <Skills select={train} />
    </>
  );
}
function useReference() {
  const { show, train } = useApp();
  return (i: number) => {
    const [title, , desc, a, b] = lessons[i];
    show(
      title,
      <>
        <p>{desc}</p>
        <small>EXAMPLE</small>
        {[a, b].map((x) => (
          <div key={x.prompt}>
            <p>“{x.prompt}”</p>
            <p class="mint">
              {x.kind === "speech"
                ? `“${x.replies[0].text}”`
                : x.replies[0].text}
            </p>
          </div>
        ))}
        <button class="primary" onClick={() => train(i)}>
          Practice this skill
        </button>
      </>,
    );
  };
}
export function Library() {
  const reference = useReference();
  return (
    <>
      <h1>Library</h1>
      <p>15 skills · 150 conversations · 300 rounds</p>
      <Skills select={reference} score={false} />
    </>
  );
}
export function ProgressScreen() {
  const { s, train, start, show } = useApp();
  function breakdown(i: number) {
    const v = results(s, i);
    show(
      lessons[i][0],
      <>
        <p>
          First assessment ·{" "}
          {s.base[i] === undefined
            ? "Pending"
            : s.base[i]
              ? "Correct"
              : "Missed"}
        </p>
        <p>
          First tries · {v.filter(Boolean).length} correct out of {v.length}
        </p>
        {s.base[i] !== undefined && (
          <button
            class="secondary"
            onClick={() => start({ mode: "review", i, j: 1 })}
          >
            Replay question
          </button>
        )}
        <Guide>{lessons[i][2]}</Guide>
        <button class="primary" onClick={() => train(i)}>
          Practice
        </button>
      </>,
    );
  }
  return (
    <>
      <h1>Progress</h1>
      <div class="grid">
        {[
          ["Starting score", s.base.length === 15 ? pct(s.base) : "—"],
          ["First try", pct(Object.values(s.results))],
          ["Lessons", s.done + "/15"],
        ].map(([t, v]) => (
          <div key={t} class="panel">
            {t}
            <h2>{v}</h2>
          </div>
        ))}
      </div>
      {s.base.length < 15 && <Assessment />}
      <details>
        <summary>How scoring works</summary>
        <p>Starting score · 15 questions, one per skill.</p>
        <p>
          First try · Your first answer to each of 18 prompts per skill. Replays
          don’t change your score.
        </p>
        <p>
          Ratings are estimates. Below 50% needs work, 50–79% is developing, and
          80% or higher is on track. After ten answers, 80% earns Strong.
        </p>
        <p>
          Earn 10 XP for a good answer or 5 XP for trying. Assessment reviews
          are unscored.
        </p>
      </details>
      <h2>Skill breakdown</h2>
      <Skills select={breakdown} />
    </>
  );
}
export function Live() {
  const { show } = useApp(),
    reference = useReference();
  const [text, setText] = useState(""),
    [id, pick] = useState<number | null>(null);
  const advice = useRef<HTMLDivElement>(null);
  const p = id === null ? null : patterns[id];
  useEffect(() => {
    if (id !== null) advice.current?.scrollIntoView({ block: "nearest" });
  }, [id]);
  function support() {
    show("Safety first", <p>{safety}</p>);
  }
  function analyze() {
    if (danger.test(text)) {
      pick(null);
      support();
    } else pick(matchText(text));
  }
  return (
    <article>
      <div class="between">
        <h1>Live Help</h1>
        <button
          class="secondary"
          onClick={() => {
            setText("");
            pick(null);
          }}
        >
          Clear
        </button>
      </div>
      <p>Type what they said or pick a situation. Nothing is sent or saved.</p>
      <textarea
        aria-label="What did they say?"
        placeholder="If you really cared, you’d…"
        autocomplete="off"
        spellcheck={false}
        maxLength={800}
        value={text}
        onInput={(e) => {
          setText(e.currentTarget.value);
          pick(null);
        }}
      />
      <button class="primary" onClick={analyze}>
        Find a reply <Icon name="sparkles" size={18} />
      </button>
      <button class="secondary" onClick={support}>
        I feel unsafe
      </button>
      <div id="advice" ref={advice} aria-live="polite">
        {id !== null &&
          (p ? (
            <div class="panel">
              <small>POSSIBLE MATCH</small>
              <h2>{p[0]}</h2>
              <p>Use only what feels safe and true.</p>
              <b>Try saying</b>
              <h3 class="mint">“{p[1]}”</h3>
              <b>If they push</b>
              <h3>“{p[2]}”</h3>
              <button class="secondary" onClick={() => reference(id)}>
                {lessons[id][0]}
                <Icon name="chevron-right" />
              </button>
            </div>
          ) : (
            <p>No clear match. Try a situation below.</p>
          ))}
      </div>
      <h3>Choose a situation</h3>
      {patterns.map(([t], i) => (
        <button key={i} class="chip" onClick={() => pick(i)}>
          {t}
        </button>
      ))}
    </article>
  );
}
