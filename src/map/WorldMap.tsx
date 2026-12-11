import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useI18n } from "../i18n";
import { asset } from "../lib/asset";
import { ArtImg, FxEyes, FxStar, Glow, PortalVortex, StarTail } from "./art";
import { runIntro, shouldPlayIntro, type IntroStage } from "./intro";
import { LevelCard, LevelContent } from "./LevelCards";
import { MedallionDisc, ProjectPreview, num, projectOf, useOpenProject } from "./Medallions";
import {
  ART, ASTEROIDS, BUBBLE, CARDS, EYES, FULL_PATH, GLOWS, MEDALLIONS, MEDALLION_SIZE, PATHS, PATH_END_Y, PATH_START, PORTAL, PURPLE_STARS, STARS, TILES, WORLD, px, py,
} from "./world";

const BOX = { x: 0, y: 0, w: WORLD.w, h: WORLD.h };

/**
 * Desktop map (≥ 1024 px). Three layers, all scaled with the window width:
 *   1. an SVG in world units (1440 × 4640): glows, rocks, the glowing path (all still) + small HTML stars/eyes that move
 *   2. Ana's drawings (WebP images) placed with percentages, the portal swirl on top of the portal
 *   3. HTML on top: medallion links, name tags, the glass cards, the avatar pin
 */
export default function WorldMap({ level, visited, onJump }: { level: number; visited: number; onJump: (level: number) => void }) {
  const { lang, t } = useI18n();
  const worldRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const pinBodyRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  // first stage of the intro; the next ones are written straight on the element (see runIntro)
  const [stage0] = useState<IntroStage>(() => (shouldPlayIntro() ? "wait" : "idle"));
  const closeTimer = useRef(0);
  const open = useOpenProject();

  // hover: open at once, close with a short delay so the mouse can travel to the preview card
  const show = (i: number) => { window.clearTimeout(closeTimer.current); setHover(i); };
  const hide = () => { window.clearTimeout(closeTimer.current); closeTimer.current = window.setTimeout(() => setHover(null), 160); };

  // --- intro: the portal spins faster and drops Ana on her starting tile
  useEffect(() => {
    const world = worldRef.current, body = pinBodyRef.current;
    if (!world || !body || stage0 !== "wait") return; // decided once, when the map opened
    return runIntro(body, ringRef.current, () => world.getBoundingClientRect().width / WORLD.w, (s) => { world.dataset.intro = s; });
  }, []);

  // --- the pin walks along the path while you scroll
  useEffect(() => {
    const path = pathRef.current, world = worldRef.current, pin = pinRef.current;
    if (!path || !world || !pin) return;
    const len = path.getTotalLength();
    // Checkpoints = the level tiles: [world y, distance along the path]. Between two checkpoints the
    // scroll moves Ana at an even pace ALONG the path, so she follows the bends without jumping.
    const nearestLength = (x: number, y: number) => {
      let best = 0, bestD = Infinity;
      for (let l = 0; l <= len; l += 4) {
        const p = path.getPointAtLength(l); const d = (p.x - x) ** 2 + (p.y - y) ** 2;
        if (d < bestD) { bestD = d; best = l; }
      }
      return best;
    };
    const checkpoints: [number, number][] = [[PATH_START[1], 0], [1560, nearestLength(600, 1560)], [2420, nearestLength(980, 2420)], [PATH_END_Y, len]];
    const lengthForY = (y: number) => {
      if (y <= checkpoints[0][0]) return 0;
      for (let k = 1; k < checkpoints.length; k++) {
        const [y0, l0] = checkpoints[k - 1], [y1, l1] = checkpoints[k];
        if (y <= y1) return l0 + ((y - y0) / (y1 - y0)) * (l1 - l0);
      }
      return len;
    };

    let current = -1, target = 0, raf = 0, scale = 1;
    // move the pin with `transform` (the GPU just slides it, no page re-layout = smoother)
    const place = (l: number) => {
      const p = path.getPointAtLength(l);
      pin.style.transform = `translate3d(${(p.x * scale).toFixed(1)}px, ${(p.y * scale).toFixed(1)}px, 0) translate(-50%, -100%)`;
    };
    // each frame Ana covers 14 % of the remaining distance → she glides and slows down gently
    const tick = () => {
      raf = 0;
      current = current < 0 ? target : current + (target - current) * 0.14;
      if (Math.abs(target - current) < 0.5) current = target;
      place(current);
      if (current !== target) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      const rect = world.getBoundingClientRect();
      scale = rect.width / WORLD.w;
      target = lengthForY((window.innerHeight * 0.55 - rect.top) / scale); // middle of the screen, in world units
      if (!raf) raf = requestAnimationFrame(tick);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const hovered = hover !== null ? MEDALLIONS[hover] : null;

  // Card position. The « Mes projets » card slides next to the hovered medallion so the preview
  // is always on screen (for the lower ones — 04, 05, 06 — it moves down to the right edge).
  const cardBox = (lvl: number, c: { x: number; y: number; w: number }) => {
    // Cards have a maximum width in rem (standard text sizes, see the end of map.css), so on big screens
    // they don't grow with the map. Right-hand cards are anchored by their right edge: if they get
    // narrower, they stay against the side of the screen and the islands in the middle keep their room.
    // …and on smaller laptop screens (≈1280 px wide with Windows at 125–150 %) a share of the window
    const maxWidth = lvl === 3 ? "min(24rem, 28vw)" : lvl === 2 ? "min(36rem, 42vw)" : "min(32rem, 38vw)";
    const right = (x: number, w: number) => px(WORLD.w - (x + w));
    if (lvl === 3 && hovered && hovered.y > 3000) {
      return { right: right(1110, 310), top: py(hovered.y - 60), width: px(310), maxWidth };
    }
    if (c.x >= WORLD.w / 2) return { right: right(c.x, c.w), top: py(c.y), width: px(c.w), maxWidth };
    return { left: px(c.x), top: py(c.y), width: px(c.w), maxWidth };
  };

  return (
    <div ref={worldRef} className="map-world" data-intro={stage0} data-hover={hover !== null ? "" : undefined} style={{ aspectRatio: `${WORLD.w} / ${WORLD.h}` }}>
      {/* ---------- 1. the SVG layer ---------- */}
      <svg viewBox={`0 0 ${WORLD.w} ${WORLD.h}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t.map.artLabel}>
        {GLOWS.map((g, i) => <Glow key={i} id={`glow-${i}`} color={g.c} cx={g.cx} cy={g.cy} r={g.r} opacity={g.o} />)}
        {PATHS.map((p, i) => {
          const stroke = p.from === p.to ? p.from : `url(#path-grad-${i})`;
          return (
            <g key={i}>
              {p.from !== p.to && (
                <defs>
                  <linearGradient id={`path-grad-${i}`} gradientUnits="userSpaceOnUse" x1="0" y1={p.y1} x2="0" y2={p.y2}>
                    <stop offset="0" stopColor={p.from} />
                    <stop offset="1" stopColor={p.to} />
                  </linearGradient>
                </defs>
              )}
              <path d={p.d} stroke={stroke} strokeOpacity="0.25" strokeWidth="64" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path d={p.d} stroke={stroke} strokeWidth="30" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
        {/* little white dots along the path and the stars' dotted tails (all still) */}
        {PATHS.map((p, i) => (
          <path key={`dots-${i}`} d={p.d} stroke="#F4F8FF" strokeOpacity="0.55" strokeWidth="4" strokeDasharray="2 22" fill="none" strokeLinecap="round" />
        ))}
        {STARS.map(([x, y, sc], i) => <StarTail key={i} x={x} y={y} s={sc} />)}
        <path ref={pathRef} d={FULL_PATH} fill="none" stroke="none" />
      </svg>

      {/* ---------- 1b. what moves (blinking eyes, twinkling stars): small HTML pieces, animated by the GPU ---------- */}
      {EYES.map(([x, y], i) => <FxEyes key={i} x={x} y={y} delay={i * 0.9} />)}
      {STARS.map(([x, y, sc], i) => <FxStar key={i} x={x} y={y} s={sc} delay={i * 0.4} />)}
      {/* Ana's hand-drawn asteroids (they float gently) and purple stars (they twinkle) */}
      {ASTEROIDS.map(([x, y, w, tilt, flip], i) => (
        <img
          key={`ast-${i}`}
          src={asset("cs/asteroid.webp")}
          alt=""
          aria-hidden
          className="map-deco map-asteroid"
          style={{ left: px(x - w / 2), top: py(y - w / 2), width: px(w), "--tilt": `${tilt}deg`, "--flip": flip ? -1 : 1, animationDelay: `${-i * 1.7}s` } as CSSProperties}
          loading="lazy"
          decoding="async"
        />
      ))}
      {PURPLE_STARS.map(([x, y, w, kind], i) => (
        <img
          key={`ps-${i}`}
          src={asset(`cs/${kind}.webp`)}
          alt=""
          aria-hidden
          className="map-deco map-purple-star"
          style={{ left: px(x - w / 2), top: py(y - w / 2), width: px(w), animationDelay: `${-i * 0.7}s` }}
          loading="lazy"
          decoding="async"
        />
      ))}

      {/* ---------- 2. Ana's drawings ---------- */}
      <ArtImg a={ART.contactIsland} box={BOX} />
      <ArtImg a={ART.prop} box={BOX} />
      <ArtImg a={ART.portalBase} box={BOX} eager className="portal-part" />
      <PortalVortex portal={PORTAL} box={BOX} />
      <ArtImg a={ART.aboutIsland} box={BOX} />
      <ArtImg a={ART.flower} box={BOX} />
      <ArtImg a={ART.grotto} box={BOX} />
      {/* tiles BEFORE the book island, like in Figma: its trees and waterfall stay in front */}
      {TILES.map(({ level, a }) => <ArtImg key={a.src} a={a} box={BOX} className={visited >= level ? "tile-on" : "tile-off"} />)}
      <ArtImg a={ART.flag} box={BOX} className={`flag ${visited >= 1 ? "flag-up" : ""}`} />
      <ArtImg a={ART.book} box={BOX} />

      {/* ---------- 3. project medallions (real links, reachable with Tab) ---------- */}
      {MEDALLIONS.map((m, i) => {
        const p = projectOf(m.id);
        return (
          <a
            key={m.id}
            href={`${asset("")}projets/${m.id}`}
            className="med-link"
            style={{ left: px(m.x), top: py(m.y), width: px(MEDALLION_SIZE) }}
            aria-label={`${num(i)} — ${p.title[lang]} · ${t.map.l3.open}`}
            onMouseEnter={() => show(i)}
            onMouseLeave={hide}
            onFocus={() => show(i)}
            onBlur={hide}
            onClick={(e) => open(e, m.id)}
          >
            <MedallionDisc img={m.img} active={hover === i} />
          </a>
        );
      })}
      {MEDALLIONS.map((m, i) => (
        // the name tag is clickable too (hidden from screen readers: the medallion link already says it all)
        <a
          key={m.id}
          href={`${asset("")}projets/${m.id}`}
          className={`tower-label tower-label-link tag-${m.labelSide} ${hover === i ? "is-active" : ""}`}
          style={{ left: px(m.label[0]), top: py(m.label[1]) }}
          aria-hidden
          tabIndex={-1}
          onMouseEnter={() => show(i)}
          onMouseLeave={hide}
          onClick={(e) => open(e, m.id)}
        >
          <b>{num(i)}</b> {projectOf(m.id).title[lang]}
        </a>
      ))}
      {/* ---------- the five glass cards ----------
           The « Mes projets » card doubles as the preview: hovering a medallion shows that
           project inside it (nothing pops up over the other medallions). */}
      {Object.entries(CARDS).map(([lvl, c]) => (
        <LevelCard key={lvl} level={Number(lvl)} style={{ position: "absolute", ...cardBox(Number(lvl), c) }}>
          {Number(lvl) === 3 && hovered && hover !== null ? (
            <div key={hover} className="card-swap" onMouseEnter={() => show(hover)} onMouseLeave={hide}>
              <ProjectPreview index={hover} />
            </div>
          ) : (
            <div key="intro" className="card-swap flex flex-col gap-[inherit]"><LevelContent level={Number(lvl)} onJump={onJump} /></div>
          )}
        </LevelCard>
      ))}

      {/* ---------- Ana's avatar pin (moves with the scroll; dropped by the portal at the start) ---------- */}
      <span ref={ringRef} className="land-ring" style={{ left: px(PATH_START[0]), top: py(PATH_START[1]) }} aria-hidden />
      <div ref={pinRef} className="map-pin map-pin-free" aria-hidden>
        <span ref={pinBodyRef} className="map-pin-body">
          {/* a tip for the level you are on (it changes as Ana reaches the next level) */}
          <span key={`${level}-${lang}`} className="map-pin-label map-pin-hint">{t.map.pinHints[level] ?? t.map.pin}</span>
          <span className="map-pin-disc"><img src={asset("map/ana-icon.webp")} alt="" /></span>
          <span className="map-pin-tip" />
        </span>
      </div>
      <p className="map-bubble" style={{ left: px(BUBBLE[0]), top: py(BUBBLE[1]) }} aria-hidden>{t.map.bubble}</p>

      <p className="absolute w-full text-center text-sm font-bold text-ice" style={{ top: py(4560) }}>{t.map.footer}</p>
    </div>
  );
}
