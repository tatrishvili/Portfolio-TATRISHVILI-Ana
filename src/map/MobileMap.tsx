import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { useI18n } from "../i18n";
import { asset } from "../lib/asset";
import { ArtImg, PortalVortex, Scene } from "./art";
import { runIntro, shouldPlayIntro, type IntroStage } from "./intro";
import { LevelCard, LevelContent } from "./LevelCards";
import { MedallionDisc, num, projectOf, useOpenProject } from "./Medallions";
import { ART, LEVELS, MEDALLIONS, PATH_START, PORTAL, TILES, ZONES, curve } from "./world";

/**
 * The glowing path between two blocks. It leaves from the middle of the block above (or from `x0`,
 * e.g. Ana's start tile) and arrives in the middle of the block below, with a little sign that says
 * which level comes next. Its two ends go a bit INTO the blocks (they are drawn on top of it),
 * so the pieces of path always join up — no cut ends.
 */
const STROKE = { halo: 38, core: 17, dots: 3 }; // in screen px — the same for every piece of path
function Connector({ from, to, flip, sign, x0 = 180 }: { from: string; to: string; flip: boolean; sign?: string; x0?: number }) {
  const d = x0 !== 180 ? `M${x0} -6 C ${x0} 50, 180 50, 180 126`
    : flip ? "M180 -6 C 120 45, 240 75, 180 126" : "M180 -6 C 240 45, 120 75, 180 126";
  const id = `cg-${from.slice(1)}-${to.slice(1)}-${flip ? 1 : 0}`;
  return (
    <div className="map-connector" aria-hidden={!sign}>
      <svg viewBox="0 0 360 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        </defs>
        <path d={d} stroke={`url(#${id})`} strokeOpacity="0.3" strokeWidth={STROKE.halo} fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d={d} stroke={`url(#${id})`} strokeWidth={STROKE.core} fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d={d} stroke="#F4F8FF" strokeOpacity="0.5" strokeWidth={STROKE.dots} strokeDasharray="2 16" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      {sign && <span className="connector-sign" style={{ borderColor: to }}>{sign} <span aria-hidden>↓</span></span>}
    </div>
  );
}

/** The projects, as a zigzag of medallions on a winding path. The whole row is one big tap target. */
function ProjectTrail() {
  const { lang, t } = useI18n();
  const open = useOpenProject();
  const ROW = 150; // px between two medallions (must match .trail-row height in map.css)
  const pts = MEDALLIONS.map((_, i) => [i % 2 === 0 ? 70 : 290, i * ROW + ROW / 2] as [number, number]);
  const d = curve([[180, -12], ...pts, [180, MEDALLIONS.length * ROW + 12]]); // ends go under the paths above/below
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <svg viewBox={`0 0 360 ${MEDALLIONS.length * ROW}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d={d} stroke="#42B8FF" strokeOpacity="0.3" strokeWidth={STROKE.halo} fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d={d} stroke="#42B8FF" strokeWidth={STROKE.core} fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d={d} stroke="#F4F8FF" strokeOpacity="0.5" strokeWidth={STROKE.dots} strokeDasharray="2 16" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <ul className="relative" aria-label={t.map.levels[3]}>
        {MEDALLIONS.map((m, i) => {
          const p = projectOf(m.id);
          const left = i % 2 === 0;
          return (
            <li key={m.id} className="trail-row">
              <a href={`${asset("")}projets/${m.id}`} onClick={(e) => open(e, m.id)} className={`trail-link ${left ? "" : "flex-row-reverse"}`}>
                <span className="trail-med"><MedallionDisc img={m.img} /></span>
                <span className="trail-label">
                  <span className="font-extrabold text-arctic"><b className="text-amber">{num(i)}</b>&nbsp; {p.title[lang]}</span>
                  <span className="text-[0.8rem] text-ice">{p.tag[lang]}</span>
                  <span className="text-[0.8rem] font-extrabold text-sky">{t.map.l3.tap}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Start scene: Ana's portal island + her start tile; the portal spins and drops her on the tile. */
const START_BOX = { x: 660, y: 150, w: 670, h: 730 };
/** x of Ana's tile in the connectors' 0–360 units: the path down to her card leaves from there. */
const START_X0 = ((PATH_START[0] - START_BOX.x) / START_BOX.w) * 360;
function StartScene() {
  const { t } = useI18n();
  const sceneRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const [stage0] = useState<IntroStage>(() => (shouldPlayIntro() ? "wait" : "idle"));
  useEffect(() => {
    const scene = sceneRef.current, body = bodyRef.current;
    if (!scene || !body || stage0 !== "wait") return; // decided once, when the map opened

    return runIntro(body, ringRef.current, () => scene.getBoundingClientRect().width / START_BOX.w, (s) => { scene.dataset.intro = s; });
  }, []);
  const left = `${((PATH_START[0] - START_BOX.x) / START_BOX.w) * 100}%`, top = `${((PATH_START[1] - START_BOX.y) / START_BOX.h) * 100}%`;
  return (
    <div ref={sceneRef} className="mx-auto w-full max-w-[420px]" data-intro={stage0}>
      <Scene box={START_BOX} items={[{ ...ART.portalBase, className: "portal-part" }]}>
        <PortalVortex portal={PORTAL} box={START_BOX} />
        <ArtImg a={TILES[0].a} box={START_BOX} className="tile-on" />
        <span ref={ringRef} className="land-ring" style={{ left, top }} />
        <div className="map-pin map-pin-static" style={{ left, top }}>
          <span ref={bodyRef} className="map-pin-body">
            <span className="map-pin-label">{t.map.pin}</span>
            <span className="map-pin-disc"><img src={asset("map/ana-icon.webp")} alt="" /></span>
            <span className="map-pin-tip" />
          </span>
        </div>
        <p className="map-bubble" style={{ left: "6%", top: "0%" }}>{t.map.bubble}</p>
      </Scene>
    </div>
  );
}

/**
 * Mobile / tablet map (< 1024 px): the same journey in one column — island, card, island, card…
 */
export default function MobileMap({ onJump }: { onJump: (level: number) => void }) {
  const { t } = useI18n();
  const c = (i: number) => ZONES[LEVELS[i]].c;

  const scenes: Record<number, ReactNode> = {
    0: <StartScene />,
    1: <Scene box={{ x: 49, y: 854, w: 700, h: 675 }} items={[ART.aboutIsland, { ...ART.flower, x: 600, y: 880 }]} className="max-w-[420px]" />,
    2: <Scene box={{ x: 659, y: 2068, w: 636, h: 476 }} items={[ART.grotto, ART.book]} className="max-w-[420px]" />,
    4: <Scene box={{ x: 730, y: 3690, w: 650, h: 632 }} items={[ART.contactIsland]} className="max-w-[420px]" />,
  };

  return (
    <div className="map-mobile mx-auto flex max-w-xl flex-col gap-5 px-4 pb-16 pt-24">
      {LEVELS.map((zone, level) => (
        <Fragment key={zone}>
          {level > 0 && <Connector from={c(level - 1)} to={c(level)} flip={level % 2 === 0} sign={`${t.map.level} ${level} · ${t.map.levels[level]}`} />}
          {scenes[level]}
          {scenes[level] && <Connector from={c(level)} to={c(level)} flip={level % 2 === 1} x0={level === 0 ? START_X0 : undefined} />}
          <LevelCard level={level}>
            <LevelContent level={level} onJump={onJump} />
          </LevelCard>
          {level === 3 && <><Connector from={c(3)} to={c(3)} flip /><ProjectTrail /></>}
        </Fragment>
      ))}
      <p className="text-center text-sm font-bold text-ice">{t.map.footer}</p>
    </div>
  );
}
