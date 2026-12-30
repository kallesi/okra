import { useState, useLayoutEffect, useRef } from "preact/hooks";
import { Art } from "./art";
import { lessons } from "./lessons";
import { complete, rounds, studied, nextLesson, type Game } from "./model";
import { teaching } from "./teaching";
import { Icon, useApp, Guide, wizard } from "./ui";
import { reduced } from "./mobile";

type Props = { game: Game; tab: number };
function Heading({
  title,
  back,
  index,
  total,
}: {
  title: string;
  back: () => void;
  index: number;
  total: number;
}) {
  return (
    <div class="between readerHead">
      <button class="dismiss" aria-label="Back" onClick={back}>
        <Icon name="arrow-left" />
      </button>
      <b>{title}</b>
      <span>
        {index} / {total}
      </span>
    </div>
  );
}
export function Reader({ game, tab }: Props) {
  const { s, save, go, start, train } = useApp();
  const { i } = game;
  const page = teaching[i];
  const [step, setStep] = useState(0);
  const [earned, setEarned] = useState(false);
  const next = nextLesson(s);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);
  function finish() {
    setEarned(!studied(s).includes(i));
    save(complete(s, game));
    setStep(3);
  }
  return (
    <article class="reader">
      {step < 3 && (
        <Heading
          title={lessons[i][0]}
          back={() => (step ? setStep(step - 1) : go(tab))}
          index={step + 1}
          total={3}
        />
      )}
      <section class="spread" key={step}>
        {step === 0 && (
          <>
            <Art i={i} />
            <small>Lesson {i + 1} · The idea</small>
            <h1>{page.hook}</h1>
            <p>{page.idea}</p>
            <div class="method">
              <Icon name="sparkles" size={22} />
              <div>
                <b>How to do it</b>
                <p>{page.method}</p>
              </div>
            </div>
            <button class="primary next" onClick={() => setStep(1)}>
              See an example <Icon name="arrow-right" size={17} />
            </button>
          </>
        )}
        {step === 1 && (
          <>
            <Art i={i} story />
            <small>In the moment</small>
            <div class="dialogue">
              <div>
                <b>Fox</b>
                {page.example}
              </div>
              <div>
                <b>Pip</b>
                {page.reply}
              </div>
            </div>
            <h3>Why it works</h3>
            <p>{page.why}</p>
            <button class="primary next" onClick={() => setStep(2)}>
              Try it yourself <Icon name="arrow-right" size={17} />
            </button>
          </>
        )}
        {step === 2 && (
          <>
            <div class="spell">
              <Art i={i} />
              <div>
                <small>In your own words</small>
                <h2>{page.cue}</h2>
              </div>
            </div>
            <h1>Try saying it aloud.</h1>
            <p>{page.rehearse}</p>
            <Guide>{page.check}</Guide>
            <button class="primary next" onClick={finish}>
              Finish lesson <Icon name="check" size={18} />
            </button>
          </>
        )}
        {step === 3 && (
          <div class="finish">
            {wizard}
            <small>
              {earned ? "Lesson complete · +10 XP" : "Lesson complete"}
            </small>
            <h1>{page.takeaway}</h1>
            <button class="primary next" onClick={() => train(i)}>
              Let’s practice <Icon name="arrow-right" size={17} />
            </button>
            {next >= 0 && (
              <button
                class="secondary next"
                onClick={() => start({ mode: "lesson", i: next, j: 0 })}
              >
                Next lesson · {lessons[next][0]}
              </button>
            )}
            <button class="backLink" onClick={() => go(0)}>
              All lessons
            </button>
          </div>
        )}
      </section>
    </article>
  );
}
export function Rehearsal({ game, tab }: Props) {
  const { i, j } = game;
  const { s, start, save, go, train } = useApp();
  const [step, setStep] = useState(0);
  const [shown, setShown] = useState(false);
  const reveal = useRef<HTMLDivElement>(null);
  const pair = rounds(i, j),
    q = pair[step];
  useLayoutEffect(() => {
    if (shown)
      reveal.current?.scrollIntoView({
        block: "nearest",
        behavior: reduced.matches ? "auto" : "smooth",
      });
    else window.scrollTo(0, 0);
  }, [shown, step]);
  function advance() {
    if (step === 1) save(complete(s, game));
    setShown(false);
    setStep(step + 1);
  }
  if (step === 2)
    return (
      <article class="finish">
        {wizard}
        <h1>Practice complete</h1>
        <h2 class="mint">+5 XP</h2>
        <p>{teaching[i].takeaway}</p>
        <button class="primary" onClick={() => train(i)}>
          Try another
        </button>
        <button class="secondary" onClick={() => go(0)}>
          Back to lessons
        </button>
      </article>
    );
  return (
    <article class="reader">
      <Heading
        title={lessons[i][0]}
        index={step + 1}
        total={2}
        back={() => go(tab)}
      />
      <section key={step} class="spread">
        <Art i={i} story />
        <small>
          Practice ·{" "}
          {q.kind === "speech"
            ? "Say your reply aloud"
            : "Think through your next step"}
        </small>
        {q.scene && <p>{q.scene}</p>}
        {step === 1 && (
          <p class="history">Earlier example · {pair[0].replies[0].text}</p>
        )}
        <h2 class="bubble">
          {q.kind === "event" ? q.prompt : `“${q.prompt}”`}
        </h2>
        {!shown ? (
          <>
            <button class="primary next" onClick={() => setShown(true)}>
              Show an example <Icon name="eye" size={18} />
            </button>
            {!step && (
              <button
                class="backLink"
                onClick={() => start({ mode: "quiz", i, j })}
              >
                Take a scored quiz instead
              </button>
            )}
          </>
        ) : (
          <div ref={reveal} class="response" aria-live="polite">
            <small>One approach</small>
            <h2>{q.replies[0].text}</h2>
            <p>{q.tip || q.replies[0].note}</p>
            <button class="primary next" onClick={advance}>
              {step ? "Finish practice" : "Continue"}{" "}
              <Icon name="arrow-right" size={16} />
            </button>
          </div>
        )}
      </section>
    </article>
  );
}
