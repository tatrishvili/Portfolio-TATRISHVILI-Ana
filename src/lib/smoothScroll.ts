/**
 * Smooth mouse-wheel scrolling (Lenis). Instead of jumping 100 px per wheel "click",
 * the page glides to its new position. Only on computers with a mouse/trackpad:
 * phones already scroll smoothly with their finger.
 */
import Lenis from "lenis";
import "lenis/dist/lenis.css";

let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (lenis || window.matchMedia("(pointer: coarse)").matches) return () => {};
  lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 0.9 });
  let id = 0;
  const raf = (t: number) => { lenis?.raf(t); id = requestAnimationFrame(raf); };
  id = requestAnimationFrame(raf);
  return () => { cancelAnimationFrame(id); lenis?.destroy(); lenis = null; };
}

/** Scrolls so that `el` sits in the middle of the screen (smoothly when Lenis is on). */
export function scrollToCenter(el: HTMLElement) {
  const offset = -Math.max(0, (window.innerHeight - el.offsetHeight) / 2);
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
  else el.scrollIntoView({ block: "center" });
}
