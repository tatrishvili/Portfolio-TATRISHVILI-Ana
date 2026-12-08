/**
 * Small drawing helpers for the map.
 * - Glow, Rock, Eyes, Star: little SVG shapes drawn in world units (inside the map <svg>).
 * - ArtImg / Scene: Ana's own illustrations (WebP exported from Figma), placed with percentages.
 * Everything here is decoration (aria-hidden); the real content lives in the HTML cards.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { asset } from "../lib/asset";
import { introEvents, type IntroStage } from "./intro";
import { px, py, type Art } from "./world";

/** Soft round glow behind a zone (a radial gradient — much cheaper than a blur filter). */
export function Glow({ id, color, cx, cy, r, opacity = 0.32 }: { id: string; color: string; cx: number; cy: number; r: number; opacity?: number }) {
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={opacity} />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.8} fill={`url(#${id})`} />
    </>
  );
}

export function Rock({ x, y, s, flip }: { x: number; y: number; s: number; flip: boolean }) {
  const pts = [[0, 60], [18, 20], [40, 8], [60, 0], [78, 14], [100, 40], [96, 70], [70, 84], [30, 80]].map(([a, b]) => `${flip ? 100 - a : a},${b}`).join(" ");
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <polygon points={pts} fill="#0B1433" />
      <path d="M30 40 q10 -14 22 -4 q6 8 -4 12" stroke="#16224d" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** Glowing eyes in the dark — they blink now and then. */
export function Eyes({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="blink" style={{ animationDelay: `${delay}s` }}>
        <ellipse cx="7" cy="6" rx="6" ry="4" fill="#FFE066" />
        <ellipse cx="27" cy="6" rx="6" ry="4" fill="#FFE066" />
      </g>
    </g>
  );
}

function starPoints(r: number, inner = 0.45, n = 5) {
  const p: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    const rr = i % 2 ? r * inner : r;
    p.push(`${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`);
  }
  return p.join(" ");
}

/** Ana's sparkle star (from « L'Âme Flottante »), with its little dotted tail. */
export function Star({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="twinkle" style={{ animationDelay: `${delay}s` }}>
        <polygon points={starPoints(22)} fill="#FFF6B0" stroke="#FFE066" strokeWidth="2" filter="url(#starGlow)" />
        <polygon points={starPoints(8)} fill="#FFFFFF" />
      </g>
      {[0, 1, 2, 3].map((k) => (
        <circle key={k} cx={-30 + k * 8} cy={30 + k * 10} r="2" fill="#FFF6B0" opacity={0.8 - k * 0.15} />
      ))}
    </g>
  );
}

export function MapDefs() {
  return (
    <defs>
      <filter id="starGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#FFE066" floodOpacity="0.9" />
      </filter>
    </defs>
  );
}

/**
 * One of Ana's drawings, placed inside a box of `box.w × box.h` world units
 * (the whole world on desktop, a cropped zone on mobile).
 */
export function ArtImg({ a, box, className, style, eager }: {
  a: Art; box: { x: number; y: number; w: number; h: number }; className?: string; style?: CSSProperties; eager?: boolean;
}) {
  return (
    <img
      src={asset(`map/${a.src}.webp`)}
      alt=""
      aria-hidden
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`map-art ${className ?? ""}`}
      style={{
        left: `${((a.x - box.x) / box.w) * 100}%`,
        top: `${((a.y - box.y) / box.h) * 100}%`,
        width: `${(a.w / box.w) * 100}%`,
        ...style,
      }}
    />
  );
}

/**
 * The portal's vortex = Ana's 12 hand-adjusted frames (Figma « Animation — portail »,
 * « Portail v2 — 01 (0°) » → « 12 (82.5°) »), played one after the other like a cartoon.
 * They sit side by side in ONE picture (portalFrames.webp, a "sprite strip") seen through a
 * window the size of the opening: sliding the strip by one frame = next frame.
 * Her spiral has 4 arms, so after 12 frames × 7.5° = 90° it looks like frame 01 again (seamless loop).
 *
 * Smoothness: a 2nd copy of the strip, always ONE frame ahead, fades in over each frame, so the
 * turn looks continuous. Only `transform` and `opacity` are animated (Web Animations API): the
 * graphics card plays them on its own, so the vortex never stutters, even while the page is busy.
 */
const FRAMES = 12, FRAME_MS = 375; // 12 × 375 ms = 90° every 4.5 s = one full turn every 18 s

export function PortalVortex({ portal, box }: {
  portal: { x: number; y: number; w: number; h: number; cx: number; cy: number; open: { x: number; y: number; w: number; h: number } };
  box: { x: number; y: number; w: number; h: number };
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const aRef = useRef<HTMLImageElement>(null);
  const bRef = useRef<HTMLImageElement>(null);
  // show the vortex only once Ana's portal under it is loaded too (nothing floating alone)
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    const load = (f: string) => { const im = new Image(); im.src = asset(`map/${f}.webp`); return im.decode().catch(() => undefined); };
    Promise.all([load("portalBase"), load("portalFrames")]).then(() => alive && setReady(true));
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    const root = rootRef.current, a = aRef.current, b = bRef.current;
    if (!root || !a || !b) return;
    const slide = [{ transform: "translateX(0)" }, { transform: "translateX(-100%)" }];
    const loop: KeyframeAnimationOptions = { duration: FRAMES * FRAME_MS, iterations: Infinity, easing: `steps(${FRAMES}, end)` };
    const anims = [
      a.animate(slide, loop), // frame N
      b.animate(slide, { ...loop, iterationStart: 1 / FRAMES + 1e-4 }), // frame N + 1 …
      b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FRAME_MS, iterations: Infinity }), // … fading in
    ];
    // speed: ×9 during the intro (eases in over 1.4 s), back to calm afterwards (eases out over 2.5 s)
    let rate = 1, raf = 0;
    const onStage = (e: Event) => {
      const st = (e as CustomEvent<IntroStage>).detail, burst = st === "charge" || st === "drop";
      root.toggleAttribute("data-burst", burst); // the light in the eye (CSS)
      const from = rate, to = burst ? 9 : 1, ms = burst ? 1400 : 2500, t0 = performance.now();
      if (from === to) return;
      cancelAnimationFrame(raf);
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / ms), ease = burst ? k * k : 1 - (1 - k) * (1 - k);
        rate = from + (to - from) * ease;
        anims.forEach((x) => { x.playbackRate = rate; }); // all 3 together, so they stay in step
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    introEvents.addEventListener("stage", onStage);
    // pause when the portal is off screen (saves battery while you read the other levels)
    const io = new IntersectionObserver(([e]) => anims.forEach((x) => (e.isIntersecting ? x.play() : x.pause())));
    io.observe(root);
    return () => { cancelAnimationFrame(raf); introEvents.removeEventListener("stage", onStage); io.disconnect(); anims.forEach((x) => x.cancel()); };
  }, []);

  const o = portal.open, strip = asset("map/portalFrames.webp");
  return (
    <div
      ref={rootRef}
      className={`portal-vortex ${ready ? "is-ready" : ""}`}
      aria-hidden
      style={{
        left: `${((portal.x - box.x) / box.w) * 100}%`,
        top: `${((portal.y - box.y) / box.h) * 100}%`,
        width: `${(portal.w / box.w) * 100}%`,
        aspectRatio: `${portal.w} / ${portal.h}`,
      }}
    >
      <div
        className="vortex-window"
        style={{
          left: `${((o.x - portal.x) / portal.w) * 100}%`,
          top: `${((o.y - portal.y) / portal.h) * 100}%`,
          width: `${(o.w / portal.w) * 100}%`,
          aspectRatio: `${o.w} / ${o.h}`,
        }}
      >
        <img ref={aRef} className="vortex-strip" src={strip} alt="" draggable={false} />
        <img ref={bRef} className="vortex-strip" src={strip} alt="" draggable={false} />
      </div>
      {/* light in the eye of the swirl: it grows while the portal "charges" */}
      <span
        className="vortex-glow"
        style={{ left: `${((portal.cx - portal.x) / portal.w) * 100}%`, top: `${((portal.cy - portal.y) / portal.h) * 100}%` }}
      />
    </div>
  );
}

/*
 * Things that move on the desktop map are small HTML elements (not shapes inside the big map SVG):
 * the browser can then animate them on the graphics card, without repainting the whole map.
 */
/** Ana's sparkle star — twinkles. (Its little dotted tail is drawn, still, by <StarTail>.) */
export function FxStar({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  const B = 64 * s; // box around the star (with room for its glow), in world units
  return (
    <span className="fx-star" aria-hidden style={{ left: px(x - B / 2), top: py(y - B / 2), width: px(B), animationDelay: `${delay}s` }}>
      <svg viewBox="-32 -32 64 64">
        <polygon points={starPoints(22)} fill="#FFF6B0" stroke="#FFE066" strokeWidth="2" />
        <polygon points={starPoints(8)} fill="#FFFFFF" />
      </svg>
    </span>
  );
}
export function StarTail({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={-30 + k * 8} cy={30 + k * 10} r="2" fill="#FFF6B0" opacity={0.8 - k * 0.15} />)}
    </g>
  );
}
/** Glowing eyes in the dark — they blink now and then. */
export function FxEyes({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  return (
    <span className="fx-eyes" aria-hidden style={{ left: px(x), top: py(y), width: px(34), animationDelay: `${delay}s` }}>
      <svg viewBox="0 0 34 12">
        <ellipse cx="7" cy="6" rx="6" ry="4" fill="#FFE066" />
        <ellipse cx="27" cy="6" rx="6" ry="4" fill="#FFE066" />
      </svg>
    </span>
  );
}

/** A cropped piece of the world (used for the stacked mobile map). */
export function Scene({ box, items, children, className }: {
  box: { x: number; y: number; w: number; h: number }; items: (Art & { className?: string })[]; children?: ReactNode; className?: string;
}) {
  return (
    <div className={`relative mx-auto w-full ${className ?? ""}`} style={{ aspectRatio: `${box.w} / ${box.h}` }} aria-hidden>
      {items.map((a) => <ArtImg key={a.src} a={a} box={box} className={a.className} />)}
      {children}
    </div>
  );
}
