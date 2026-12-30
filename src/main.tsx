import { render } from "preact";
import { useState, useLayoutEffect, useRef } from "preact/hooks";
import { load, today, nextDrill, type Progress, type Game } from "./model";
import {
  Context,
  brand,
  Icon,
  Sheet,
  type Panel,
  Welcome,
  Settings,
  useApp,
} from "./ui";
import { Learn, Practice, Library, ProgressScreen } from "./screens";
import { Reader, Rehearsal } from "./reader";
import { Quiz } from "./quiz";
import { reduced, setupMobile } from "./mobile";
import "./style.css";

const tabs = [
  ["Learn", "book-open", Learn],
  ["Practice", "dumbbell", Practice],
  ["Library", "library-big", Library],
  ["Progress", "chart-no-axes-column-increasing", ProgressScreen],
] as const;
function Header({ tab }: { tab: number }) {
  const { s, go, show } = useApp();
  return (
    <header>
      <div class="bar">
        <button class="brand" onClick={() => go(0)}>
          {brand}
        </button>
        <nav style={{ "--tab": tab }}>
          {tabs.map(([label, icon], i) => (
            <button
              key={label}
              class={tab === i ? "active" : ""}
              aria-current={tab === i ? "page" : "false"}
              onClick={() => go(i)}
            >
              <Icon name={icon} />
              {label}
            </button>
          ))}
        </nav>
        <div id="stats">
          <button class="counts" onClick={() => go(3)}>
            <span class="fire">
              <Icon name="flame" /> {today() - s.day > 1 ? 0 : s.streak}
            </span>
            <span key={s.xp} class="xp">
              <Icon name="zap" /> {s.xp} XP
            </span>
          </button>
          <button
            class="gear"
            aria-label="Settings"
            onClick={() => show("Settings", <Settings />)}
          >
            <Icon name="settings" size={23} />
          </button>
        </div>
      </div>
    </header>
  );
}
const initial = load();
function App() {
  const [s, setProgress] = useState(initial.progress),
    [persistent, setPersistent] = useState(initial.persistent);
  const [welcome, setWelcome] = useState(initial.welcome),
    [tab, setTab] = useState(0);
  const [game, setGame] = useState<Game | null>(null),
    [panel, setPanel] = useState<Panel | null>(null);
  const main = useRef<HTMLElement>(null),
    previous = useRef(0);
  const close = () => setPanel(null);
  function go(n: number) {
    close();
    setGame(null);
    setTab(n);
    window.scrollTo(0, 0);
  }
  function start(g: Game) {
    close();
    setGame(g);
    window.scrollTo(0, 0);
  }
  function train(i: number) {
    start({ mode: "practice", i, j: nextDrill(s, i) });
  }
  function begin(lesson: boolean) {
    try {
      localStorage.okraWelcome = "1";
    } catch {
      setPersistent(false);
    }
    setWelcome(false);
    go(0);
    if (lesson) start({ mode: "lesson", i: 0, j: 0 });
  }
  function save(progress: Progress) {
    try {
      localStorage.okra1 = JSON.stringify(progress);
      setPersistent(true);
    } catch {
      setPersistent(false);
    }
    setProgress(progress);
  }
  useLayoutEffect(() => {
    const direction = tab < previous.current ? -1 : 1;
    previous.current = tab;
    if (reduced.matches || !main.current?.animate) return;
    main.current.getAnimations().forEach((a) => a.cancel());
    main.current.animate(
      [
        { opacity: 0.25, transform: "translateX(" + direction * 24 + "px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 230, easing: "cubic-bezier(.18,.8,.2,1)" },
    );
  }, [tab, game, welcome]);
  const focused = game?.mode === "lesson" || game?.mode === "practice";
  const Screen = tabs[tab][2];
  const Activity =
    game?.mode === "lesson"
      ? Reader
      : game?.mode === "practice"
        ? Rehearsal
        : Quiz;
  return (
    <Context.Provider
      value={{
        s,
        persistent,
        save,
        go,
        close,
        start,
        train,
        begin,
        show: (title, body) => setPanel({ title, body }),
      }}
    >
      {welcome ? (
        <Welcome />
      ) : (
        <>
          {!focused && <Header tab={tab} />}
          <main ref={main} class={focused ? "focusMode" : undefined}>
            {game ? (
              <Activity
                key={[game.mode, game.i, game.j].join("-")}
                game={game}
                tab={tab}
              />
            ) : (
              <Screen />
            )}
          </main>
        </>
      )}
      <Sheet panel={panel} />
    </Context.Provider>
  );
}
setupMobile();
render(<App />, document.querySelector("#app")!);
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" });
