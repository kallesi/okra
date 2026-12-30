import { useLayoutEffect, useMemo, useRef, useState } from "preact/hooks";
import {
  type Game,
  recordAnswer,
  complete,
  rounds,
  weak,
  results,
  pct,
} from "./model";
import { lessons } from "./lessons";
import { Bar, Guide, Icon, useApp, wizard } from "./ui";
import { reduced } from "./mobile";

function shuffle(three: boolean) {
  const options = three ? [0, 1, 2] : [0, 1];
  for (let n = options.length - 1; n > 0; n--) {
    let m = Math.floor(Math.random() * (n + 1));
    [options[n], options[m]] = [options[m], options[n]];
  }
  return options;
}
export function Quiz({ game, tab }: { game: Game; tab: number }) {
  const { s, save, show, close, go, train, start } = useApp();
  const { mode, i, j } = game,
    base = mode === "assessment";
  const [k, setStep] = useState(0),
    [choice, setChoice] = useState<number | null>(null),
    [points, setPoints] = useState(0);
  const feedback = useRef<HTMLDivElement>(null);
  const pair = rounds(i, j),
    q = pair[k],
    prev = pair[0];
  const options = useMemo(() => shuffle(Boolean(q?.[4])), [i, j, k]);
  useLayoutEffect(() => {
    if (choice !== null)
      feedback.current?.scrollIntoView({
        block: "nearest",
        behavior: reduced.matches ? "auto" : "smooth",
      });
    else window.scrollTo(0, 0);
  }, [choice, k]);
  function answer(x: number) {
    if (choice !== null) return;
    const next = recordAnswer(s, game, k, x === 0);
    save(next);
    if (base) {
      if (next.base.length < 15) return start({ ...game, i: i + 1 });
      go(4);
      const target = weak(next);
      return show(
        "Starting score · " + pct(next.base),
        <>
          <Guide>
            You hit {next.base.filter(Boolean).length} of 15.{" "}
            {next.base.every(Boolean)
              ? "Clean sweep. Try a tougher conversation."
              : "Start with " +
                lessons[target][0] +
                ". Tap any skill in Progress to replay its starting check."}
          </Guide>
          <button class="primary" onClick={() => train(target)}>
            Practice {lessons[target][0]}
          </button>
          <button class="secondary" onClick={close}>
            See breakdown
          </button>
        </>,
      );
    }
    setChoice(x);
    setPoints(points + next.xp - s.xp);
  }
  function advance() {
    if (!k) {
      setStep(1);
      setChoice(null);
      return;
    }
    if (mode === "review") return go(4);
    save(complete(s, game));
    setChoice(null);
    setStep(2);
  }
  if (k === 2)
    return (
      <article class="finish">
        {wizard}
        <h1>{mode === "lesson" ? "Lesson" : "Practice"} complete</h1>
        <h2 class="mint">+{points} XP</h2>
        <p>
          {lessons[i][0]} · {pct(results(s, i))} first-try accuracy
        </p>
        <button
          class="primary"
          onClick={() => (mode === "lesson" ? go(0) : train(i))}
        >
          {mode === "lesson" ? "Back to path" : "Next conversation"}
        </button>
        <button class="secondary" onClick={() => go(4)}>
          View progress
        </button>
      </article>
    );
  return (
    <article key={k} class="question">
      <div class="between">
        <button aria-label="Exit" onClick={() => go(tab)}>
          <Icon name="x" />
        </button>
        <b>{base ? "Starting assessment" : lessons[i][0]}</b>
        <span>{base ? i + 1 + " / 15" : k + 1 + " / 2"}</span>
      </div>
      <Bar n={base ? (i / 15) * 100 : k * 50} />
      {k === 1 && (
        <div class="history">
          “{prev[1]}”<br />
          You · {prev[2]}
        </div>
      )}
      <p>{q[0]}</p>
      <h2 class="bubble">“{q[1]}”</h2>
      <h3>Pick your move</h3>
      {options.map((x) => (
        <button
          key={x}
          class={
            "choice o" +
            x +
            (choice === null ? "" : !x ? " good" : x === choice ? " bad" : "")
          }
          disabled={choice !== null}
          onClick={() => answer(x)}
        >
          {q[x + 2]}
        </button>
      ))}
      <div id="feedback" ref={feedback} aria-live="polite">
        {choice !== null && (
          <Guide>
            <b>
              {choice ? "Try the highlighted move." : "Solid move."}{" "}
              {mode !== "review" && "+" + (choice ? 5 : 10) + " XP"}
            </b>
            <p>{q[5 + choice] || lessons[i][2]}</p>
            <button class="primary" onClick={advance}>
              {k ? "Finish" : "Continue"}
            </button>
          </Guide>
        )}
      </div>
    </article>
  );
}
