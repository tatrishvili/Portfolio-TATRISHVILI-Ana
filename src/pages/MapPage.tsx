import { useCallback, useEffect, useState } from "react";
import { useMinWidth } from "../lib/useMinWidth";
import Hud from "../components/Hud";
import MobileMap from "../map/MobileMap";
import WorldMap from "../map/WorldMap";
import { LEVELS } from "../map/world";
import { scrollToCenter, startSmoothScroll } from "../lib/smoothScroll";

/**
 * The portfolio as a game map. Scrolling = walking down the path.
 * `level` is the level whose card is in the middle of the screen,
 * `visited` the furthest level reached (lights the XP bar and plants flags).
 */
export default function MapPage() {
  const desktop = useMinWidth(1024);
  const [level, setLevel] = useState(0);
  const [visited, setVisited] = useState(0);

  // watch the six cards: the one crossing the middle of the screen is the current level
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const n = Number((e.target as HTMLElement).dataset.level);
          setLevel(n);
          setVisited((v) => Math.max(v, n));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    document.querySelectorAll("[data-level]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [desktop]);

  // smooth mouse-wheel scrolling while the map is open
  useEffect(() => startSmoothScroll(), []);

  const jump = useCallback((n: number) => {
    const el = document.getElementById(`level-${n}`);
    if (!el) return;
    scrollToCenter(el);
    // move keyboard focus to the level card's title for screen-reader and keyboard users
    el.querySelector<HTMLElement>("h1, h2")?.setAttribute("tabindex", "-1");
    el.querySelector<HTMLElement>("h1, h2")?.focus({ preventScroll: true });
  }, []);

  // arriving with a link like "/#level-3" (e.g. "Voir mes projets" on the 404 page) → go to that level
  useEffect(() => {
    const m = /^#level-(\d)$/.exec(window.location.hash);
    if (!m) return;
    const id = window.setTimeout(() => jump(Number(m[1])), 300);
    return () => window.clearTimeout(id);
  }, [jump]);

  // Alt + arrow keys ↑ ↓ (with no form field focused) move between levels
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag) || !e.altKey) return;
      if (e.key === "ArrowDown") { e.preventDefault(); jump(Math.min(level + 1, LEVELS.length - 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); jump(Math.max(level - 1, 0)); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [level, jump]);

  return (
    <div className="min-h-full bg-map">
      <Hud level={level} visited={visited} onJump={jump} />
      <main>{desktop ? <WorldMap level={level} visited={visited} onJump={jump} /> : <MobileMap onJump={jump} />}</main>
    </div>
  );
}
