/** One shared, frame-capped loop for everything that animates on canvas. */
type Tick = (time: number, delta: number) => void;

const FRAME_MS = 1000 / 45;
const ticks = new Set<Tick>();
let raf = 0;
let last = 0;

function loop(now: number) {
  raf = requestAnimationFrame(loop);
  const elapsed = now - last;
  if (elapsed < FRAME_MS) return;
  last = now;
  const delta = Math.min(elapsed, 400) / 1000;
  ticks.forEach((tick) => tick(now / 1000, delta));
}

export function addTick(tick: Tick) {
  ticks.add(tick);
  if (!raf) raf = requestAnimationFrame(loop);
  return () => {
    ticks.delete(tick);
    if (!ticks.size) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
}

export const prefersStill = () =>
  typeof matchMedia !== "undefined" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Pointer position from -1 to 1, eased by whoever reads it. */
export const pointer = { x: 0, y: 0 };

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return;
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = 1 - (event.clientY / window.innerHeight) * 2;
    },
    { passive: true },
  );
}
