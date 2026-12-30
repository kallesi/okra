import { createContext, type ComponentChildren } from "preact";
import { useContext, useRef, useState, useLayoutEffect } from "preact/hooks";
import { icons } from "./icons";
import { type Game, type Progress, readBackup, fresh } from "./model";
import { backup, updateApp } from "./mobile";

export type Panel = { title: string; body: ComponentChildren };
export type Controls = {
  s: Progress;
  persistent: boolean;
  go: (n: number) => void;
  save: (p: Progress) => void;
  show: (title: string, body: ComponentChildren) => void;
  close: () => void;
  start: (game: Game) => void;
  train: (i: number) => void;
  begin: (test: boolean) => void;
};
export const Context = createContext<Controls | null>(null);
export const useApp = () => useContext(Context)!;
export function Icon({
  name,
  size = 21,
}: {
  name: keyof typeof icons;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.1"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  );
}
export const wizard = (
  <img class="wiz" src="./wizard.svg" alt="Pip the wizard" />
);
export const brand = (
  <>
    <img src="./logo.svg" alt="" />
    OKRA
  </>
);
export function Guide({ children }: { children: ComponentChildren }) {
  return (
    <div class="guide">
      {wizard}
      <div>
        <small>PIP</small>
        {children}
      </div>
    </div>
  );
}
const symbols = [
  "pause",
  "cloud",
  "scan-eye",
  "repeat-2",
  "shield",
  "scale",
  "heart",
  "target",
  "key-round",
  "hand",
  "timer",
  "speech",
  "compass",
  "heart",
  "layers",
] as const;
export function Tile({ i }: { i: number }) {
  return (
    <span class={"tile c" + (i % 5)}>
      <Icon name={symbols[i]} size={28} />
    </span>
  );
}
export function Bar({ n }: { n: number }) {
  return (
    <div class="track">
      <div style={{ width: n + "%" }} />
    </div>
  );
}
export function Sheet({ panel }: { panel: Panel | null }) {
  const ref = useRef<HTMLDialogElement>(null);
  const drag = useRef<number | null>(null);
  // Keep the content in place while the native sheet slides offscreen.
  const [leaving, setLeaving] = useState<Panel | null>(null);
  const visible = panel ?? leaving;
  const { close } = useApp();
  useLayoutEffect(() => {
    const el = ref.current!;
    if (panel) {
      setLeaving(panel);
      el.showModal();
      el.scrollTop = 0;
    } else {
      el.close();
      const timer = window.setTimeout(() => setLeaving(null), 280);
      return () => clearTimeout(timer);
    }
  }, [panel]);
  function release(y?: number) {
    const el = ref.current!;
    el.classList.remove("dragging");
    el.style.transform = "";
    if (y !== undefined && drag.current !== null && y - drag.current > 62)
      close();
    drag.current = null;
  }
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target !== ref.current) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (
          e.clientY < r.top ||
          e.clientY > r.bottom ||
          e.clientX < r.left ||
          e.clientX > r.right
        )
          close();
      }}
    >
      <div
        class="handle"
        onPointerDown={(e) => {
          if (!e.isPrimary) return;
          drag.current = e.clientY;
          e.currentTarget.setPointerCapture(e.pointerId);
          ref.current!.classList.add("dragging");
        }}
        onPointerMove={(e) => {
          if (drag.current !== null)
            ref.current!.style.transform =
              "translateY(" + Math.max(0, e.clientY - drag.current) + "px)";
        }}
        onPointerUp={(e) => release(e.clientY)}
        onPointerCancel={() => release()}
      />
      <div class="between">
        <h2>{visible?.title}</h2>
        <button class="dismiss" aria-label="Close" onClick={close}>
          <Icon name="x" />
        </button>
      </div>
      {visible?.body}
    </dialog>
  );
}
function Restore() {
  const ref = useRef<HTMLInputElement>(null);
  const { show, close, begin, save } = useApp();
  async function restore(file: File) {
    try {
      const restored = await readBackup(file);
      function confirm() {
        try {
          localStorage.okra1 = JSON.stringify(restored);
        } catch {
          return show(
            "Storage unavailable",
            <p>
              Enable browser storage and try again. Your progress is unchanged.
            </p>,
          );
        }
        save(restored);
        begin(false);
        show(
          "Progress restored",
          <Guide>
            You’re back. Your lessons, scores, XP and streak history are ready.
          </Guide>,
        );
      }
      show(
        "Restore progress?",
        <>
          <p>
            This file contains {restored.done} completed lessons,{" "}
            {restored.base.length} assessment answers and {restored.xp} XP.
            Restoring replaces the progress on this device.
          </p>
          <button class="primary" id="confirmRestore" onClick={confirm}>
            Restore progress
          </button>
          <button class="secondary" onClick={close}>
            Cancel
          </button>
        </>,
      );
    } catch {
      show(
        "Couldn’t restore",
        <p>Choose an OKRA JSON backup. Your progress is unchanged.</p>,
      );
    }
  }
  return (
    <>
      <button class="restore" onClick={() => ref.current?.click()}>
        <Icon name="rotate-ccw" size={17} /> Restore from JSON
      </button>
      <input
        hidden
        ref={ref}
        type="file"
        accept=".json,application/json"
        onChange={(e) => {
          const file = e.currentTarget.files?.[0];
          e.currentTarget.value = "";
          if (file) void restore(file);
        }}
      />
    </>
  );
}
export function Welcome() {
  const { begin } = useApp();
  return (
    <div class="welcome">
      <main>
        <section class="launch">
          <div class="scene">
            <div class="brand">{brand}</div>
            {wizard}
          </div>
          <div class="invitation">
            <small>MEET PIP, YOUR GUIDE</small>
            <h1>Find your footing.</h1>
            <p>
              Practice what to say when a conversation gets tough. Try a reply,
              see how it lands, and build your skills one turn at a time.
            </p>
            <button class="primary" onClick={() => begin(true)}>
              Start assessment <Icon name="arrow-right" size={18} />
            </button>
            <span>15 questions · About 3 minutes</span>
            <button class="secondary" onClick={() => begin(false)}>
              Explore first
            </button>
            <Restore />
          </div>
        </section>
      </main>
    </div>
  );
}
export function Settings() {
  const { s, persistent, save, show, go } = useApp();
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(
    "Updates reload the app. Saved progress stays on this device. Backups contain progress only.",
  );
  function reset() {
    show(
      "Erase all progress?",
      <>
        <p>
          This permanently removes your scores, streak, XP and completed lessons
          on this device.
        </p>
        <button
          class="primary"
          onClick={() => {
            save(fresh());
            go(0);
          }}
        >
          Erase everything
        </button>
      </>,
    );
  }
  return (
    <>
      <div class="tools">
        <button class="secondary" onClick={() => backup(s)}>
          <Icon name="download" size={18} /> Back up to JSON
        </button>
        <Restore />
        <button
          class="secondary"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            await updateApp(setStatus);
            setBusy(false);
          }}
        >
          <Icon name="rotate-ccw" size={18} /> Update app
        </button>
      </div>
      <p id="updateStatus" role="status">
        {status}
      </p>
      <h3>Install OKRA</h3>
      <p>
        Open the browser menu and choose Install app, or use Share → Add to Home
        Screen on iPhone. Open once online to cache all lessons.
      </p>
      <h3>On this device</h3>
      <p>
        {persistent
          ? "Only progress is saved here. Anyone using this browser can see it."
          : "Storage unavailable. Progress may disappear when you leave."}{" "}
        Live Help text stays in memory until you clear it or leave the tab in
        OKRA.
      </p>
      <button class="secondary" onClick={reset}>
        Clear progress
      </button>
      <details>
        <summary>Reading & credits</summary>
        <p>
          Original practice inspired by Robert Glover’s No More Mr. Nice Guy,
          Manuel J. Smith’s When I Say No, I Feel Guilty, Robert Greene’s The 48
          Laws of Power and Athol Kay’s The Married Man Sex Life Primer. These
          are selected ideas, not clinical advice.
        </p>
        <p>
          <a href="https://www.cci.health.wa.gov.au/Resources/Looking-After-Yourself/Assertiveness">
            CCI · Assert Yourself!
          </a>
          <br />
          <a href="https://www.nhs.uk/live-well/getting-help-for-domestic-violence/">
            NHS · Getting help
          </a>
          <br />
          <a href="LICENSES.txt">Fonts & icons</a>
        </p>
      </details>
    </>
  );
}
