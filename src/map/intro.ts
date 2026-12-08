/**
 * The opening scene, in 4 stages:
 *   "wait"   → the portal pictures are loading (nothing shown yet, so nothing "pops")
 *   "enter"  → the portal island fades and floats in
 *   "charge" → the swirl speeds up little by little and its centre lights up
 *   "drop"   → Ana appears from the eye of the swirl, floats, then drifts down onto her tile
 *   "done"   → the swirl slows down again, her label and the speech bubble appear
 * (and "idle" = no intro at all, e.g. when arriving on "/#level-3")
 *
 * The movements use the Web Animations API (element.animate) — like CSS @keyframes,
 * but written in JS so we can plug in the real distances on screen.
 */
import { asset } from "../lib/asset";
import { readMapMemory } from "../lib/mapMemory";
import { DROP_CTRL, PATH_START, PORTAL } from "./world";

export type IntroStage = "idle" | "wait" | "enter" | "charge" | "drop" | "done";

/** Each new stage is also announced here (the portal vortex listens to speed up / slow down).
 *  No React state → changing stage does not re-draw the whole map in the middle of the animation. */
export const introEvents = new EventTarget();

/**
 * Ana's flight: ONE smooth curve (a quadratic Bézier, same as the guide in Figma
 * « Ana — chute ») from the eye of the swirl to her tile — no zig-zag.
 * start = eye of the swirl relative to her tile, ctrl = the curve's control point (both in px).
 */
export function playPortalDrop(body: HTMLElement, start: [number, number], ctrl: [number, number], ring?: HTMLElement | null) {
  const bez = (t: number) => [0, 1].map((i) => (1 - t) ** 2 * start[i] + 2 * (1 - t) * t * ctrl[i]); // end = (0, 0)
  const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2); // ease-in-out
  const OUT = 0.22, LAND = 0.86; // she comes out of the portal (0 → 22 %), flies (→ 86 %), then lands
  const frames: Keyframe[] = [
    { transform: `translate(${start[0]}px, ${start[1]}px) scale(0)`, opacity: 0, offset: 0 },
    { transform: `translate(${start[0]}px, ${start[1]}px) scale(0.45)`, opacity: 1, offset: OUT },
  ];
  for (let i = 1; i <= 12; i++) {
    const t = i / 12, [x, y] = bez(ease(t));
    frames.push({ transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(0.45 + 0.55 * ease(t)).toFixed(3)})`, opacity: 1, offset: OUT + (LAND - OUT) * t });
  }
  frames.push(
    { transform: "translate(0, 0) scale(1.1, 0.9)", opacity: 1, offset: 0.92 },
    { transform: "translate(0, 0) scale(1)", opacity: 1, offset: 1 },
  );
  const anim = body.animate(frames, { duration: 2600, fill: "backwards" });
  // sparkle ring where she lands
  if (ring) ring.animate(
    [{ transform: "translate(-50%, -50%) scale(0.2)", opacity: 0.9 }, { transform: "translate(-50%, -50%) scale(1.7)", opacity: 0 }],
    { duration: 750, delay: 2600 * LAND, easing: "ease-out", fill: "both" },
  );
  return anim;
}

/**
 * Runs the whole intro. `root` = the map element (desktop world or mobile scene),
 * `body` = inner part of Ana's pin, `getOffset` = eye of the swirl relative to her tile (px).
 * Returns a cleanup function.
 */
export function runIntro(body: HTMLElement, ring: HTMLElement | null, getScale: () => number, setStage: (s: IntroStage) => void) {
  let cancelled = false, anim: Animation | null = null;
  const timers: number[] = [];
  const go = (s: IntroStage) => { setStage(s); introEvents.dispatchEvent(new CustomEvent("stage", { detail: s })); };
  body.style.opacity = "0";
  go("wait");
  const load = (f: string) => { const im = new Image(); im.src = asset(`map/${f}.webp`); return im.decode().catch(() => undefined); };
  // start only when the page has finished loading (+ 2 frames): nothing else is busy, so no stutter
  const pageLoaded = new Promise<void>((r) => (document.readyState === "complete" ? r() : window.addEventListener("load", () => r(), { once: true })));
  const twoFrames = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
  Promise.all([...["portalBase", "portalFrames"].map(load), pageLoaded]).then(twoFrames).then(() => {
    if (cancelled) return;
    go("enter");
    timers.push(window.setTimeout(() => go("charge"), 700));
    timers.push(window.setTimeout(() => {
      // measure where Ana's face is inside the pin, so she comes out of the very centre of the swirl
      const disc = body.querySelector<HTMLElement>(".map-pin-disc");
      const b = body.getBoundingClientRect(), d = disc?.getBoundingClientRect();
      const faceToTip = d ? b.bottom - (d.top + d.height / 2) : 0;
      const s = getScale(); // screen px per world unit
      const start: [number, number] = [(PORTAL.cx - PATH_START[0]) * s, (PORTAL.cy - PATH_START[1]) * s + faceToTip];
      const ctrl: [number, number] = [(DROP_CTRL[0] - PATH_START[0]) * s, (DROP_CTRL[1] - PATH_START[1]) * s];
      body.style.opacity = "";
      go("drop");
      anim = playPortalDrop(body, start, ctrl, ring);
      anim.onfinish = () => go("done");
    }, 1900));
  });
  return () => { cancelled = true; timers.forEach(clearTimeout); anim?.cancel(); body.style.opacity = ""; };
}

/** The intro plays when the map opens at the top for the first time in this visit
 *  (not when arriving on "/#level-3", nor when coming back from a project page). */
export function shouldPlayIntro() {
  return !/^#level-\d$/.test(window.location.hash) && window.scrollY < 50 && !readMapMemory();
}
