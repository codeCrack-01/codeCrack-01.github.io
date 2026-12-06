import { onMount, onCleanup } from "solid-js";

// Lightweight CSS-only VHS pass. A tracking band sweeps down at a random
// interval (2s–5s), riding over faint scanlines. No canvas, no WebGL.
const SWEEP_MS = 1200;
const MIN_GAP = 2000;
const MAX_GAP = 5000;

export default function VhsOverlay() {
  let band;
  let timer;
  let stopped = false;

  onMount(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sweep = () => {
      if (stopped || !band) return;
      band.classList.remove("is-active");
      // restart the animation cleanly on every pass
      void band.offsetWidth;
      band.style.setProperty("--vhs-drift", `${(Math.random() * 4 - 2).toFixed(2)}%`);
      band.classList.add("is-active");
      timer = window.setTimeout(schedule, SWEEP_MS + 80);
    };

    const schedule = () => {
      if (stopped) return;
      const gap = MIN_GAP + Math.random() * (MAX_GAP - MIN_GAP);
      timer = window.setTimeout(sweep, gap);
    };

    schedule();
  });

  onCleanup(() => {
    stopped = true;
    window.clearTimeout(timer);
  });

  return (
    <div aria-hidden="true" class="vhs-overlay">
      <div class="vhs-scanlines" />
      <div class="vhs-band" ref={band} />
    </div>
  );
}
