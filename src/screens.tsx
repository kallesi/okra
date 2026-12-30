import { lessons, levels } from "./lessons";
import { pct, results, weak, studied, exerciseCount } from "./model";
import { Bar, Guide, Icon, useApp, wizard } from "./ui";
import { Art } from "./art";
import { teaching } from "./teaching";

function Gallery({ level }: { level: number }) {
  const { s, start } = useApp();
  const done = studied(s);
  return (
    <section class="chapter" id={"level-" + level}>
      <div class="between section">
        <div>
          <small>Level {level + 1}</small>
          <h2>{levels[level]}</h2>
        </div>
        <span>
          {done.filter((i) => Math.floor(i / 5) === level).length} / 5 read
        </span>
      </div>
      <div class="gallery">
        {lessons.map(
          ([title, desc], i) =>
            Math.floor(i / 5) === level && (
              <button
                class="cover"
                key={i}
                onClick={() => start({ mode: "lesson", i, j: 0 })}
              >
                <Art i={i} />
                <div class="caption">
                  <div class="between">
                    <small>Lesson {i + 1}</small>
                    {done.includes(i) ? (
                      <span class="read">
                        <Icon name="circle-check" size={18} />
                        Read
                      </span>
                    ) : (
                      <Icon name="chevron-right" size={17} />
                    )}
                  </div>
                  <strong>{title}</strong>
                  <span>{desc}</span>
                </div>
              </button>
            ),
        )}
      </div>
    </section>
  );
}
export function Learn() {
  return (
    <div class="learn">
      <section class="hero topics">
        <div>
          <small class="pill">Learn in any order</small>
          <h1>Choose a level</h1>
        </div>
        {wizard}
      </section>
      <div class="levelPicker">
        {levels.map((name, level) => (
          <button
            key={name}
            onClick={() =>
              document.getElementById("level-" + level)?.scrollIntoView()
            }
          >
            <small>Level {level + 1}</small>
            <strong>{name}</strong>
            <Icon name="chevron-right" size={16} />
          </button>
        ))}
      </div>
      {levels.map((_, level) => (
        <Gallery key={level} level={level} />
      ))}
    </div>
  );
}
function Skills({ type }: { type: "practice" | "progress" | "library" }) {
  const { s, show, train, start } = useApp();
  function select(i: number) {
    const [title, , desc] = lessons[i],
      v = results(s, i);
    if (type === "practice") return train(i);
    show(
      title,
      <>
        <Art i={i} />
        {type === "progress" ? (
          <>
            <p>
              {v.length
                ? `${v.filter(Boolean).length} of ${v.length} correct on the first try.`
                : "No scored questions yet."}
            </p>
            <p>
              {studied(s).includes(i) ? "Lesson complete" : "Lesson unread"} ·{" "}
              {
                Object.keys(s.seen).filter((key) => key.startsWith(i + "-"))
                  .length
              }{" "}
              exercises completed
            </p>
          </>
        ) : (
          <>
            <p>{desc}</p>
            <small>Try saying</small>
            <h3>{teaching[i].reply}</h3>
            <p>{teaching[i].why}</p>
          </>
        )}
        <button
          class="primary"
          onClick={() => start({ mode: "lesson", i, j: 0 })}
        >
          Read lesson
        </button>
        <button class="secondary" onClick={() => train(i)}>
          Practice
        </button>
      </>,
    );
  }
  return (
    <>
      {lessons.map(([title, desc], i) => {
        const a = results(s, i),
          n = a.length,
          rate = a.filter(Boolean).length / n;
        const rank = !n
          ? "No quiz yet"
          : n < 4
            ? "Early estimate"
            : rate < 0.5
              ? "Needs work"
              : rate < 0.8
                ? "Developing"
                : n < Math.min(10, 2 * exerciseCount(i))
                  ? "On track"
                  : "Strong";
        return (
          <button key={i} class="row skill" onClick={() => select(i)}>
            <div class="thumb">
              <Art i={i} />
            </div>
            <div>
              <strong>{title}</strong>
              <span>
                {type === "progress"
                  ? rank + (n ? " · " + n + "/" + 2 * exerciseCount(i) : "")
                  : desc}
              </span>
              {type === "progress" && <Bar n={(rate || 0) * 100} />}
            </div>
            {type === "progress" ? pct(a) : <Icon name="chevron-right" />}
          </button>
        );
      })}
    </>
  );
}
export function Practice() {
  const { s, train, start } = useApp();
  const i = weak(s);
  return (
    <article>
      <h1>Practice</h1>
      <Guide>
        {s.done ? (
          <>
            <b>{lessons[i][0]}</b>
            <br /> Use your own words, then compare your reply with an example.
            <button class="primary" onClick={() => train(i)}>
              Try it aloud <Icon name="arrow-right" size={16} />
            </button>
          </>
        ) : (
          <>
            Start with a short lesson, or pick a skill below to practice.
            <button
              class="primary"
              onClick={() => start({ mode: "lesson", i: 0, j: 0 })}
            >
              Read first lesson
            </button>
          </>
        )}
      </Guide>
      <h2>Choose a skill</h2>
      <Skills type="practice" />
    </article>
  );
}
export function Library() {
  return (
    <article>
      <h1>Library</h1>
      <p>Quick reminders and words to try.</p>
      <Skills type="library" />
    </article>
  );
}
export function ProgressScreen() {
  const { s } = useApp();
  return (
    <article>
      <h1>Progress</h1>
      <div class="grid">
        {[
          ["Lessons", s.done + "/" + lessons.length],
          ["Exercises", Object.keys(s.seen).length],
          ["Quiz accuracy", pct(Object.values(s.results))],
        ].map(([t, v]) => (
          <div key={t} class="panel">
            {t}
            <h2>{v}</h2>
          </div>
        ))}
      </div>
      <details>
        <summary>How progress works</summary>
        <p>
          Finish a new lesson for 10 XP. Practice out loud for 5 XP. Nothing is
          recorded.
        </p>
        <p>
          Optional quizzes earn 10 XP per good reply or 5 XP for trying. Only
          your first answer counts toward accuracy.
        </p>
        <p>
          Ratings are estimates until four answers. Under 50% needs work. From
          50% you’re developing, and from 80% you’re on track. After ten
          answers, 80% earns Strong.
        </p>
      </details>
      <h2>Skill breakdown</h2>
      <Skills type="progress" />
    </article>
  );
}
