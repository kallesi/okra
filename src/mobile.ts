import type { Progress } from "./model";
export const reduced = matchMedia("(prefers-reduced-motion: reduce)");
export function setupMobile() {
  // Native dialogs move focus automatically, even when opened by touch.
  document.addEventListener(
    "pointerdown",
    () => {
      document.documentElement.dataset.pointer = "true";
    },
    true,
  );
  document.addEventListener(
    "keydown",
    () => {
      delete document.documentElement.dataset.pointer;
    },
    true,
  );
  // Safari can ignore viewport scale limits.
  for (const type of ["gesturestart", "gesturechange"])
    document.addEventListener(type, (e) => e.preventDefault(), {
      passive: false,
    });
  document.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length > 1) e.preventDefault();
    },
    { passive: false },
  );
  document.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey) e.preventDefault();
    },
    { passive: false },
  );
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && ["+", "=", "-", "0"].includes(e.key))
      e.preventDefault();
  });
  document.addEventListener("contextmenu", (e) => {
    if (!(e.target as Element).closest("textarea,input,a")) e.preventDefault();
  });
  document.addEventListener("pointerdown", (e) => {
    const button = (e.target as Element).closest(
      "button:not(:disabled):not(.dismiss)",
    );
    if (!button || reduced.matches || !button.animate) return;
    button.animate(
      [{ scale: 1 }, { scale: 0.965, offset: 0.34 }, { scale: 1 }],
      { duration: 210, easing: "ease-out" },
    );
  });
}
export function backup(s: Progress) {
  const json = JSON.stringify(
    { app: "OKRA", version: 1, progress: s },
    null,
    2,
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([json], { type: "application/json" }),
  );
  link.download = "OKRA-" + new Date().toISOString().slice(0, 10) + ".json";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
export async function updateApp(status: (message: string) => void) {
  status("Checking for updates…");
  try {
    const reg = await navigator.serviceWorker.getRegistration();
    if (!reg || !navigator.onLine) throw Error();
    await reg.update();
    const worker = reg.installing || reg.waiting || reg.active;
    if (!worker) throw Error();
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(Error()), 30000);
      const channel = new MessageChannel();
      channel.port1.onmessage = (e) => {
        clearTimeout(timer);
        e.data === true ? resolve() : reject(Error());
      };
      const ready = () => {
        if (worker.state === "redundant") return reject(Error());
        if (worker.state !== "activated") return;
        worker.removeEventListener("statechange", ready);
        status("Refreshing offline files…");
        worker.postMessage("refresh", [channel.port2]);
      };
      worker.addEventListener("statechange", ready);
      ready();
    });
    location.reload();
  } catch {
    status(
      "Update unavailable. Check your connection and try again. Progress is unchanged.",
    );
  }
}
