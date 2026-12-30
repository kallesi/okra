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

function shuffle(count: number) {
  const options = Array.from({ length: count }, (_, index) => index);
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
  const [first, setFirst] = useState(0);
  const feedback = useRef<HTMLDivElement>(null);
  const pair = rounds(i, j),
    q = pair[k],
    prev = pair[0];
  const options = useMemo(() => shuffle(q?.replies.length ?? 0), [i, j, k]);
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
    const next = recordAnswer(s, game, k, q.replies[x].credit);
    save(next);
    if (base) {
      if (next.base.length < 15) return start({ ...game, i: i + 1 });
      go(4);
      const target = weak(next);
      return show(
        "Starting score · " + pct(next.base),
        <>
          <Guide>
            You got {next.base.filter(Boolean).length} out of 15 right.{" "}
            {next.base.every(Boolean)
              ? "You got them all. Ready to try a full conversation?"
              : "Start with " +
                lessons[target][0] +
                ". Tap any skill in Progress to try the question again."}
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
      setFirst(choice ?? 0);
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
  const picked = choice === null ? null : q.replies[choice];
  const previous = prev.replies[first];
  const accepted = q.replies.filter((r) => r.credit).length;
  return (
    <article key={k} class="question">
      <div class="between">
        <button class="dismiss" aria-label="Exit" onClick={() => go(tab)}>
          <Icon name="x" />
        </button>
        <b>{base ? "Starting assessment" : lessons[i][0]}</b>
        <span>{base ? i + 1 + " / 15" : k + 1 + " / 2"}</span>
      </div>
      <Bar n={base ? (i / 15) * 100 : k * 50} />
      {k === 1 && (
        <div class="history">
          “{prev.prompt}”<br />
          {previous.credit ? "You" : "Suggested response"} ·{" "}
          {previous.credit ? previous.text : prev.replies[0].text}
        </div>
      )}
      {q.scene && <p>{q.scene}</p>}
      <h2 class="bubble">{q.kind === "event" ? q.prompt : `“${q.prompt}”`}</h2>
      <h3>
        {q.kind !== "speech" ? "What would you do?" : "How would you respond?"}
      </h3>
      {options.map((x) => (
        <button
          key={x}
          class={
            "choice o" +
            x +
            (choice === null
              ? ""
              : q.replies[x].credit
                ? " good"
                : x === choice
                  ? " bad"
                  : "")
          }
          aria-pressed={choice === null ? undefined : choice === x}
          disabled={choice !== null}
          onClick={() => answer(x)}
        >
          <span>{q.replies[x].text}</span>
          {choice !== null && q.replies[x].credit && (
            <span class="credit" aria-label="Recommended">
              <Icon name="check" size={17} />
            </span>
          )}
        </button>
      ))}
      <div id="feedback" ref={feedback} aria-live="polite">
        {picked && (
          <Guide>
            <b>
              {picked.credit
                ? "Good choice."
                : accepted > 1
                  ? "Two options work well here."
                  : "Try the highlighted option."}{" "}
              {mode !== "review" && "+" + (picked.credit ? 10 : 5) + " XP"}
            </b>
            <p>{picked.note || q.tip || lessons[i][2]}</p>
            <button class="primary" onClick={advance}>
              {k ? "Finish" : "Continue"}
            </button>
          </Guide>
        )}
      </div>
    </article>
  );
}
