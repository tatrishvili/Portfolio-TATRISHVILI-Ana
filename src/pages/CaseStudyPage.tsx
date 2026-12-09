import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Link, useParams } from "react-router";
import Hud from "../components/Hud";
import { CASE_STUDIES, SKILLS, type SkillKey, type UsedSkill } from "../data/caseStudies";
import { PROJECTS, type Bi, type Project, type Shot } from "../data/projects";
import { useI18n } from "../i18n";
import { asset } from "../lib/asset";
import { scrollToCenter, startSmoothScroll } from "../lib/smoothScroll";
import { useMinWidth } from "../lib/useMinWidth";
import { PlaceholderArt, num } from "../map/Medallions";
import { MEDALLIONS } from "../map/world";
import NotFoundPage from "./NotFoundPage";

/**
 * A project's case study (/projets/:slug), Figma « Final2 » (desktop) + « Final2 · mobile (390) ».
 *
 * The project is a small level: a glowing path goes down from the project's medallion and passes
 * 5 checkpoints (the same hexagon tiles as the home map), one per step:
 *   1 La mission → 2 Le défi → 3 La démarche → 4 Le résultat → 5 Ce que j'ai gagné → next project.
 * On a computer Ana walks from tile to tile while you scroll (her bubble changes at each step)
 * and the top bar shows « Étape 2 / 5 ». On a phone the path goes straight down between the cards.
 * The texts live in src/data/caseStudies.ts (FR + EN).
 */

/* ---------- colours of the 5 steps (from Final2) ---------- */
const STEP_C = ["#F369D5", "#1265C5", "#A855F7", "#2D4BD8", "#C52EFF"]; // card tint, chip, top-bar segment
const GLOW = ["#7E096460", "#11529E4A", "#16032860", "#2D4BD86B", "#4313566B"]; // card shadow
const HIGH = ["#F369D5", "#AE76F0", "#F369D5", "#B87CFF", "#F369D5"]; // *highlighted* words of the titles
const LABEL = ["#F369D5", "#8FB4FF", "#D8B4FE", "#9DB8FF", "#E9A8FF"]; // « Compétences utilisées »
/** Checkpoint tiles (Ana's art, same as the home map). Step 1 = her pink tile, then purple / violet. */
const TILE_SRC = ["cs/tile00.webp", "map/tile1.webp", "map/tileC.webp", "map/tile1.webp", "map/tileC.webp"];
/**
 * Desktop placement copied from Final2 (a 1440 px wide frame): card left edge + width, x of its
 * checkpoint, and the space above it. The page scales this with the screen width.
 */
const PLACE = [
  { l: 153, w: 880, tx: 1194, mt: 163 },
  { l: 433, w: 880, tx: 273, mt: 169 },
  { l: 153, w: 900, tx: 1193, mt: 221 },
  { l: 517, w: 880, tx: 273, mt: 300 },
  { l: 141, w: 700, tx: 1193, mt: 142 },
];
const pc = (v: number) => `${((v / 1440) * 100).toFixed(3)}%`;

/** "De la maquette au *back-office*" → the part between stars in colour. */
function hl(s: string, color: string) {
  return s.split("*").map((part, i) => (i % 2 ? <span key={i} style={{ color }}>{part}</span> : <Fragment key={i}>{part}</Fragment>));
}

/* ---------- small pieces ---------- */
function SkillIcon({ k, big }: { k: SkillKey; big?: boolean }) {
  const s: { label: string; file?: string; letter?: string } = SKILLS[k];
  return s.file
    ? <img src={asset(`skills/${s.file}`)} alt="" className={big ? "csx-obj-logo" : "csx-skill-logo"} loading="lazy" decoding="async" />
    : <span className={`csx-letter ${big ? "csx-obj-logo" : "csx-skill-logo"}`} aria-hidden>{s.letter}</span>;
}

function Skills({ list, title, color }: { list: UsedSkill[]; title: string; color: string }) {
  const { lang } = useI18n();
  if (!list.length) return null;
  return (
    <div className="csx-skills">
      <p className="csx-label" style={{ color }}>{title}</p>
      <ul className="csx-skill-list">
        {list.map((u) => {
          const k = typeof u === "string" ? u : u.k;
          const note = typeof u === "string" ? null : u.note[lang];
          return (
            <li key={k} className="csx-skill">
              <SkillIcon k={k} />
              {SKILLS[k].label}{note && <> · {note}</>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Chip({ i }: { i: number }) {
  const { t } = useI18n();
  return <p className="csx-chip" style={{ "--c": STEP_C[i] } as CSSProperties}>{t.caseStudy.stepWord} {i + 1} · {t.caseStudy.stepNames[i]}</p>;
}

function Disc({ img, className }: { img: string | null; className: string }) {
  return (
    <span className={className} aria-hidden>
      {img ? <img src={asset(`map/${img}.webp`)} alt="" decoding="async" /> : <PlaceholderArt />}
    </span>
  );
}

/** Step 3: a pile of screens. Click the front one (or a tab) to bring the next one forward. */
function Screens({ shots }: { shots: Shot[] }) {
  const { lang, t } = useI18n();
  const [cur, setCur] = useState(0);
  const n = shots.length;
  const order = shots.map((_, k) => (cur + k) % n).slice(0, 3); // front first
  return (
    <div className="csx-screens">
      <div className="csx-pile" data-count={order.length}>
        {[...order].reverse().map((k, depth) => {
          const pos = order.length - 1 - depth; // 0 = front
          const front = pos === 0;
          return (
            <button
              key={k}
              type="button"
              className={`csx-screen is-${pos}`}
              onClick={() => n > 1 && setCur((cur + 1) % n)}
              tabIndex={front ? 0 : -1}
              aria-hidden={!front}
              aria-label={front ? (n > 1 ? `${t.caseStudy.nextScreen} (${shots[k].title[lang]})` : shots[k].title[lang]) : undefined}
            >
              <img src={shots[k].src} alt={front ? shots[k].alt : ""} loading="lazy" decoding="async" />
            </button>
          );
        })}
        {n > 1 && <span className="csx-point" aria-hidden>{cur + 1}</span>}
        <p className="csx-tip" key={cur}>{shots[cur].desc[lang]}</p>
      </div>
      {n > 1 && (
        <div className="csx-tabs" role="group" aria-label={t.caseStudy.screens}>
          {shots.map((s, k) => (
            <button key={k} type="button" className={`csx-tab ${k === cur ? "is-on" : ""}`} aria-pressed={k === cur} onClick={() => setCur(k)}>
              {s.title[lang]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- the page ---------- */
type Geo = { w: number; h: number; d: string; tiles: { x: number; y: number }[] };

export default function CaseStudyPage() {
  const { slug } = useParams();
  const { lang, t } = useI18n();
  const c = t.caseStudy;
  const desktop = useMinWidth(1024);
  const project = PROJECTS.find((p) => p.id === slug);
  const cs = slug ? CASE_STUDIES[slug] : undefined;
  const index = MEDALLIONS.findIndex((m) => m.id === slug);

  const [step, setStep] = useState(0); // the step in the middle of the screen
  const [zoom, setZoom] = useState<number | null>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLSpanElement>(null);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const tileRefs = useRef<(HTMLElement | null)[]>([]); // 0–4 = steps, 5 = arrival
  const zoneRefs = useRef<(HTMLElement | null)[]>([]); // phone: the gaps between cards
  const anaRef = useRef<HTMLDivElement>(null);
  const [anaNear, setAnaNear] = useState<number | null>(0); // the tile Ana stands on (null = walking)
  const anaPos = useRef(-1); // where Ana is on the path (length); -1 = not placed yet

  useEffect(() => startSmoothScroll(), []);
  // a new project always opens at the top, with its name in the browser tab
  useEffect(() => { window.scrollTo(0, 0); setZoom(null); setStep(0); anaPos.current = -1; }, [slug]);
  useEffect(() => {
    if (!project) return;
    const before = document.title;
    document.title = `${project.title[lang]} · Ana Tatrishvili`;
    return () => { document.title = before; };
  }, [project, lang]);

  /** Measures where the tiles are, then draws the path through them. */
  const measure = useCallback(() => {
    const main = mainRef.current;
    if (!main) return;
    const m = main.getBoundingClientRect();
    const centre = (el: HTMLElement | null | undefined) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.left - m.left + r.width / 2, y: r.top - m.top + r.height / 2, top: r.top - m.top, bottom: r.bottom - m.top };
    };
    const tiles = tileRefs.current.map((el) => centre(el)).filter((p): p is NonNullable<typeof p> => !!p);
    let d = "";
    if (desktop) {
      const disc = centre(discRef.current);
      if (!disc || tiles.length < 6) return;
      const pts = [{ x: disc.x, y: disc.bottom - 6 }, ...tiles];
      d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], k = (b.y - a.y) * 0.6; // vertical handles, like the Figma path
        d += ` C${a.x.toFixed(1)} ${(a.y + k).toFixed(1)} ${b.x.toFixed(1)} ${(b.y - k).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }
    } else {
      // phone: one straight piece in each gap between two cards (it slides a little under them)
      for (const z of zoneRefs.current) {
        const r = centre(z);
        if (r) d += `M${(m.width / 2).toFixed(1)} ${(r.top - 16).toFixed(1)} V${(r.bottom + 16).toFixed(1)} `;
      }
    }
    // offsetHeight = the content's height only. (scrollHeight also counted this drawing itself, so the
    // page could grow but never shrink again → a big empty space under the footer.)
    const h = main.offsetHeight;
    // nothing moved → keep the same object (so Ana's walk isn't restarted for nothing)
    setGeo((g) => (g && g.d === d && g.h === h && g.w === m.width ? g : { w: m.width, h, d, tiles: tiles.map(({ x, y }) => ({ x, y })) }));
  }, [desktop]);

  useLayoutEffect(() => {
    measure();
    const main = mainRef.current;
    if (!main) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(main);
    stepRefs.current.forEach((el) => el && ro.observe(el));
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [measure, slug, lang]);

  // which step is in the middle of the screen
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const line = window.innerHeight * 0.6;
        let s = 0;
        stepRefs.current.forEach((el, i) => { if (el && el.getBoundingClientRect().top < line) s = i; });
        setStep(s);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [slug]);

  // Phone: when the step changes, Ana glides to its tile (CSS transition, 0.7 s) and talks once there.
  const [phoneHop, setPhoneHop] = useState(false);
  const lastPhoneStep = useRef(-1);
  useEffect(() => {
    if (desktop) return;
    const s = Math.min(step, 4);
    if (lastPhoneStep.current === -1 || lastPhoneStep.current === s) { lastPhoneStep.current = s; return; }
    lastPhoneStep.current = s;
    setPhoneHop(true);
    const id = setTimeout(() => setPhoneHop(false), 700);
    return () => clearTimeout(id);
  }, [desktop, step]);
  useEffect(() => { lastPhoneStep.current = -1; setPhoneHop(false); }, [slug]);

  // Computer: Ana walks along the path while you scroll, like on the home map.
  // Checkpoints = the tiles: between two tiles the scroll moves her at an even pace ALONG the path.
  useEffect(() => {
    const ana = anaRef.current, main = mainRef.current;
    if (!desktop || !geo || !ana || !main || geo.tiles.length < 2) return;
    // A copy of the path, outside the page, built from the same drawing. (Right after opening the next
    // project, the path on the page can still report the OLD project's length for a moment.)
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", geo.d);
    const len = path.getTotalLength();
    const nearestLength = (x: number, y: number) => {
      let best = 0, bestD = Infinity;
      for (let l = 0; l <= len; l += 4) {
        const p = path.getPointAtLength(l); const d = (p.x - x) ** 2 + (p.y - y) ** 2;
        if (d < bestD) { bestD = d; best = l; }
      }
      return best;
    };
    // Her walk stops on the 5th step tile: the last tile (arrival) belongs to the trophy alone,
    // as in the Figma design « Final2 » — she doesn't stand on it or push it aside.
    const cps = geo.tiles.slice(0, 5).map((p) => ({ y: p.y, l: nearestLength(p.x, p.y) }));
    const last = cps[cps.length - 1];
    // On each tile she stops for a short stretch of scroll (STAY px above and below it) to say her line.
    // It stays short: the tiles zigzag across the whole page, so every pixel of scroll spent standing
    // still makes her rush faster across the screen afterwards.
    const STAY = 50;
    // Between two tiles she speeds up gently, walks, then slows down as she reaches the next tile
    // (half "smoothstep" curve, half straight line → soft start and stop, but never too fast in the middle).
    const ease = (u: number) => 0.4 * u + 0.6 * u * u * (3 - 2 * u);
    // `endY` = the furthest the scroll line can go (bottom of the page). If the page can't scroll far
    // enough to reach her last tile, her last stretch is squeezed so she still arrives at the bottom.
    const lengthForY = (y: number, endY: number) => {
      if (y <= cps[0].y + STAY) return cps[0].l; // she waits on tile 1 until you scroll past it
      for (let k = 1; k < cps.length; k++) {
        const a = cps[k - 1], b = cps[k];
        const y0 = a.y + STAY;
        const y1 = k === cps.length - 1 ? Math.max(y0 + 40, Math.min(b.y - STAY, endY - 20)) : b.y - STAY;
        if (y < y1) return a.l + ease((y - y0) / (y1 - y0)) * (b.l - a.l);
        if (y <= b.y + STAY) return b.l;
      }
      return last.l;
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // `anaPos` keeps her position when the page re-measures itself (an image finishing loading, the
    // font arriving…): she carries on from where she is instead of jumping.
    let target = 0, raf = 0, near: number | null | undefined;
    // move her with `transform` (the GPU just slides her, no page re-layout = smoother)
    const place = (l: number) => {
      const p = path.getPointAtLength(l);
      ana.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, calc(-100% - var(--ana-dy)))`;
      // close to a step tile → she stops and talks; between two tiles the bubble hides while she walks
      const i = cps.findIndex((c) => Math.abs(l - c.l) < 12);
      const n = i < 0 ? null : i;
      if (n !== near) { near = n; setAnaNear(n); } // only tell React when it changes (not every frame)
    };
    // each frame Ana covers 12 % of the remaining distance → she glides and slows down gently
    const tick = () => {
      raf = 0;
      let cur = anaPos.current;
      cur = cur < 0 || reduce ? target : cur + (target - cur) * 0.12;
      if (Math.abs(target - cur) < 0.3) cur = target;
      anaPos.current = cur;
      place(cur);
      if (cur !== target) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      const line = window.innerHeight * 0.55 - main.getBoundingClientRect().top;
      const endY = line + (document.documentElement.scrollHeight - window.innerHeight - window.scrollY);
      target = lengthForY(line, endY);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [desktop, geo]);

  if (!project || !cs) return <NotFoundPage />;

  const med = index >= 0 ? MEDALLIONS[index] : null;
  const nextMed = index >= 0 && index < MEDALLIONS.length - 1 ? MEDALLIONS[index + 1] : null;
  const next = nextMed ? PROJECTS.find((p) => p.id === nextMed.id) : undefined;
  const site = project.links.find((l) => l.kind === "site");
  const others = project.links.filter((l) => l !== site);
  const shots = project.shots;
  const urlText = cs.result.url?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const reached = (i: number) => (desktop ? i <= step : true);

  // Ana: on a computer she walks along the path (see above); on a phone she hops to the tile of the
  // step you are reading, and her bubble hides while she moves (like on the computer)
  const phoneStep = Math.min(step, 4);
  const anaAt = desktop ? anaNear : phoneHop ? null : phoneStep;
  const anaTile = geo?.tiles[desktop ? 1 : phoneStep];
  // step 2 = the project's own line; other steps use the project's lines when it has them, else the common ones
  const bubble = anaAt === null ? null : anaAt === 1 ? cs.bubble[lang] : (cs.lines?.[anaAt as 0 | 2 | 3 | 4]?.[lang] ?? c.bubbles[anaAt]);

  const jump = (i: number) => { const el = stepRefs.current[i]; if (el) scrollToCenter(el); };
  const L = (b: Bi) => b[lang];
  const colon = lang === "fr" ? " : " : ": "; // French puts a space before ":"

  const rowStyle = (i: number) => ({
    "--c": STEP_C[i], "--glow": GLOW[i],
    "--l": pc(PLACE[i].l), "--w": pc(PLACE[i].w), "--tx": pc(PLACE[i].tx), "--mt": `${PLACE[i].mt}px`,
    "--r": pc(1440 - PLACE[i].l - PLACE[i].w), // space on the right (right-hand cards stay against it)
  }) as CSSProperties;

  const zone = (i: number, extra?: ReactNode) => (
    <div className={`csx-zone ${i === 1 ? "is-ana" : ""}`} ref={(el) => { zoneRefs.current[i] = el; }} aria-hidden>
      <span className={`csx-tile-box ${i === 0 ? "is-small" : ""}`} ref={(el) => { tileRefs.current[i] = el; }}>
        <img src={asset(TILE_SRC[i])} alt="" className={`csx-tile ${reached(i) ? "is-on" : ""}`} decoding="async" />
      </span>
      {extra}
    </div>
  );

  return (
    <div className="csx-page bg-map min-h-full">
      <Hud track={{ label: c.progress, word: c.stepWord, names: c.stepNames, colors: STEP_C, current: step, onJump: jump }} />
      <Decor desktop={desktop} />

      <main className="csx-main" id="main" ref={mainRef}>
        {/* the glowing path, drawn under the cards */}
        {geo && (
          <svg className="csx-path" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden>
            <defs>
              <linearGradient id="csx-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={geo.h}>
                {STEP_C.map((col, k) => <stop key={k} offset={[0, 0.25, 0.5, 0.72, 1][k]} stopColor={col} />)}
              </linearGradient>
            </defs>
            <path d={geo.d} className="csx-path-halo" />
            <path d={geo.d} className="csx-path-light" />
            <path d={geo.d} className="csx-path-dots" />
          </svg>
        )}

        {/* ---------- hero ---------- */}
        <nav aria-label={c.breadcrumb} className="csx-crumbs">
          <Link to="/#level-3">{c.projects}</Link>
          <span aria-hidden>›</span>
          <span aria-current="page">{project.title[lang]}</span>
        </nav>

        <header className="csx-hero">
          <div className="csx-med" aria-hidden>
            <img src={asset("cs/ring.webp")} alt="" className="csx-planet" decoding="async" />
            <span className="csx-med-glow" />
            <span ref={discRef} className="csx-med-disc-box"><Disc img={med?.img ?? null} className="csx-med-disc" /></span>
          </div>
          <div className="csx-hero-card">
            <p className="csx-chip" style={{ "--c": "#1265C5" } as CSSProperties}>{c.project} {L(cs.kind)}</p>
            <h1 className="csx-title">{hl(L(cs.title), "#F369D5")}</h1>
            <p className="csx-lead">{project.desc[lang]}</p>
            <ul className="csx-objects" aria-label={cs.logos.map((k) => SKILLS[k].label).join(", ")}>
              {cs.logos.map((k, i) => <li key={k} className={`csx-object ${i === 0 ? "is-first" : ""}`}><SkillIcon k={k} big /></li>)}
            </ul>
            <div className="csx-hero-btns">
              {site && <a href={site.href} target="_blank" rel="noreferrer" className="csx-btn csx-btn-pink">{c.visit}</a>}
              {next
                ? <Link to={`/projets/${next.id}`} className="csx-btn csx-btn-ghost">{c.next}</Link>
                : <Link to="/#level-4" className="csx-btn csx-btn-ghost">{c.contact}</Link>}
            </div>
          </div>
        </header>

        {/* ---------- step 1 · the mission ---------- */}
        <section className="csx-row is-left" style={rowStyle(0)} ref={(el) => { stepRefs.current[0] = el; }} aria-labelledby="csx-s1">
          {zone(0)}
          <article className="csx-card">
            <Chip i={0} />
            <h2 id="csx-s1" className="csx-h2">{hl(L(cs.mission.title), HIGH[0])}</h2>
            <p className="csx-text">{L(cs.mission.text)}</p>
            <ul className="csx-pills">
              {([[c.role, cs.mission.role], [c.team, cs.mission.team], [c.context, cs.mission.context], [c.duration, cs.mission.duration]] as const)
                .filter(([, v]) => v)
                .map(([k, v]) => <li key={k} className="csx-pill"><span className="csx-pill-k">{k}{colon}</span>{v![lang]}</li>)}
            </ul>
            <Skills list={cs.mission.skills} title={c.skillsUsed} color={LABEL[0]} />
          </article>
        </section>

        {/* ---------- step 2 · the challenge ---------- */}
        <section className="csx-row is-right" style={rowStyle(1)} ref={(el) => { stepRefs.current[1] = el; }} aria-labelledby="csx-s2">
          {zone(1)}
          <article className="csx-card">
            <Chip i={1} />
            <h2 id="csx-s2" className="csx-h2">{hl(L(cs.challenge.title), HIGH[1])}</h2>
            <p className="csx-text">{L(cs.challenge.text)}</p>
            <Skills list={cs.challenge.skills} title={c.skillsUsed} color={LABEL[1]} />
          </article>
        </section>

        {/* ---------- step 3 · the approach ---------- */}
        <section className="csx-row is-left" style={rowStyle(2)} ref={(el) => { stepRefs.current[2] = el; }} aria-labelledby="csx-s3">
          {zone(2)}
          <article className={`csx-card csx-card-3 ${shots.length ? "has-screens" : ""}`}>
            <div className="csx-col-text">
              <Chip i={2} />
              <h2 id="csx-s3" className="csx-h2">{hl(L(cs.approach.title), HIGH[2])}</h2>
              <ul className="csx-quests">
                {cs.approach.quests.map((q, k) => <li key={k}>{L(q)}</li>)}
              </ul>
            </div>
            {shots.length > 0 && <Screens shots={shots} />}
            <div className="csx-col-skills"><Skills list={cs.approach.skills} title={c.skillsUsed} color={LABEL[2]} /></div>
          </article>
        </section>

        {/* ---------- step 4 · the result ---------- */}
        <section className="csx-row is-right" style={rowStyle(3)} ref={(el) => { stepRefs.current[3] = el; }} aria-labelledby="csx-s4">
          {zone(3)}
          <article className="csx-card">
            <Chip i={3} />
            <h2 id="csx-s4" className="csx-h2">{hl(L(cs.result.title), HIGH[3])}</h2>
            {shots[0] && (
              <figure className="csx-window">
                <div className="csx-window-bar" aria-hidden>
                  <i /><i /><i />
                  {urlText && <span className="csx-url">{urlText}</span>}
                </div>
                <button type="button" className="csx-window-shot" onClick={() => setZoom(0)} aria-label={`${c.enlarge} : ${shots[0].title[lang]}`}>
                  <img src={shots[0].src} alt={shots[0].alt} loading="lazy" decoding="async" />
                </button>
              </figure>
            )}
            <ul className="csx-wins" aria-label={c.wins}>
              {cs.result.wins.map((w, k) => <li key={k}>{L(w)}</li>)}
            </ul>
            <Skills list={cs.result.skills} title={c.skillsUsed} color={LABEL[3]} />
            <div className="flex flex-wrap gap-3">
              {site && <a href={site.href} target="_blank" rel="noreferrer" className="csx-btn csx-btn-plum">{c.visit}</a>}
              {others.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="csx-btn csx-btn-ghost">{l.label?.[lang] ?? c.visit}</a>
              ))}
            </div>
          </article>
        </section>

        {/* ---------- step 5 · what I gained ---------- */}
        <section className="csx-row is-left" style={rowStyle(4)} ref={(el) => { stepRefs.current[4] = el; }} aria-labelledby="csx-s5">
          {zone(4)}
          <article className="csx-card">
            <Chip i={4} />
            <h2 id="csx-s5" className="csx-h2">{hl(c.unlocked, HIGH[4])}</h2>
            <Skills list={cs.gained.tech} title={c.tech} color={LABEL[4]} />
            <p className="csx-label" style={{ color: LABEL[4] }}>{c.soft}</p>
            <p className="csx-xp"><span className="csx-xp-plus" aria-hidden>+1</span> <span><b>{L(cs.gained.soft.name)}</b>{colon}{L(cs.gained.soft.text)}</span></p>
          </article>
        </section>

        {/* ---------- end of the level: next project ---------- */}
        <section className="csx-row csx-row-end" style={{ "--c": "#1265C5", "--glow": "#1265C56B" } as CSSProperties} aria-label={next ? c.levelDone : c.end}>
          <div className="csx-zone is-end" ref={(el) => { zoneRefs.current[5] = el; }} aria-hidden>
            <span className="csx-tile-box" ref={(el) => { tileRefs.current[5] = el; }}>
              <img src={asset("map/tileC.webp")} alt="" className={`csx-tile ${reached(4) ? "is-on" : ""}`} decoding="async" />
              <img src={asset("cs/trophy.webp")} alt="" className="csx-trophy" decoding="async" />
            </span>
          </div>
          <article className="csx-card csx-end">
            {next && nextMed ? (
              <>
                <Disc img={nextMed.img} className="csx-end-disc" />
                <div className="csx-end-text">
                  <p className="csx-kicker">{c.levelDone} {num(index + 1)}</p>
                  <p className="csx-end-title">{next.title[lang]}</p>
                </div>
                <Link to={`/projets/${next.id}`} className="csx-btn csx-btn-cream">
                  {c.continue} <img src={asset("cs/arrow.webp")} alt="" className="csx-arrow" />
                </Link>
              </>
            ) : (
              <>
                <div className="csx-end-text">
                  <p className="csx-kicker">{c.end}</p>
                  <p className="csx-end-title">{c.endText}</p>
                </div>
                <Link to="/#level-4" className="csx-btn csx-btn-cream">
                  {c.contact} <img src={asset("cs/arrow.webp")} alt="" className="csx-arrow" />
                </Link>
              </>
            )}
          </article>
        </section>

        <p className="csx-foot">{t.map.footer}</p>

        {/* Ana, the guide, standing on a checkpoint with her speech bubble */}
        {anaTile && (
          <div
            ref={anaRef}
            className="csx-ana"
            // phone: on the tile of the current step (CSS glides her). Computer: the walking code above writes `transform` itself.
            style={desktop ? undefined : { transform: `translate3d(${anaTile.x}px, ${anaTile.y}px, 0) translate(-50%, calc(-100% - var(--ana-dy)))` }}
            aria-live="polite"
          >
            {bubble && (
              <span className="csx-bubble-box">
                <p className="csx-bubble" key={`${anaAt}-${lang}`}>{bubble}</p>
              </span>
            )}
            <span className="csx-pin" aria-hidden>
              <img src={asset("map/ana-icon.webp")} alt="" />
            </span>
          </div>
        )}
      </main>

      {zoom !== null && <Lightbox project={project} index={zoom} onChange={setZoom} onClose={() => setZoom(null)} />}
    </div>
  );
}

/* ---------- Ana's decorations in the background (positions from her two frames) ---------- */
type D = [src: string, x: number, y: number, w: number, extra?: string];
const DECOR_DESKTOP: D[] = [
  ["star", 1278, 176, 58], ["star", 122, 409, 58], ["star", 1231, 639, 58], ["star", 777, 1376, 58], ["star", 1287, 1587, 58],
  ["star", 252, 1621, 58], ["star", 115, 2618, 58], ["star", 1203, 3395, 58], ["star", 193, 4227, 58], ["star", 1259, 4287, 58],
  ["sparkle", 1214, 845, 65], ["crystal", 249, 2260, 65],
  ["asteroid", -210, 1190, 360, "is-flip"], ["asteroid", 913, 1932, 447],
];
const DECOR_PHONE: D[] = [
  ["star", 322, 817, 58], ["star", 10, 1419, 58], ["star", 322, 1990, 58], ["star", 322, 2858, 58], ["star", 10, 3612, 58], ["star", 322, 4155, 58],
  ["crystal", 24, 2002, 46], ["sparkle", 299, 3632, 32], ["asteroid", 300, 2814, 134], ["asteroid", -40, 4120, 98],
];
/** Soft coloured lights: x, y, w, h (frame units) + colour. */
const NEB: [number, number, number, number, string][] = [
  [760, -220, 900, 760, "#F369D540"], [-360, 520, 980, 820, "#7A3CD02E"], [820, 1050, 900, 800, "#1265C533"], [-300, 1700, 980, 860, "#A855F729"],
  [760, 2300, 1000, 900, "#2D4BD82E"], [-320, 3000, 1000, 880, "#1265C526"], [700, 3500, 1000, 900, "#C52EFF29"], [-200, 4000, 1100, 700, "#F369D51A"],
  [-260, -120, 1000, 820, "#A855F733"], // violet light behind the first card (last, so the phone layout keeps its order)
];

function Decor({ desktop }: { desktop: boolean }) {
  const W = desktop ? 1440 : 390, H = desktop ? 4460 : 4636, k = desktop ? 1 : 0.5;
  const list = desktop ? DECOR_DESKTOP : DECOR_PHONE;
  const box = (x: number, y: number, w: number): CSSProperties => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, width: `${(w / W) * 100}%` });
  return (
    <div className="csx-decor" aria-hidden>
      {NEB.map(([x, y, w, h, col], i) => (
        <span key={i} className="csx-neb" style={{ ...box(desktop ? x : (i % 2 ? -220 : 140), y * (H / 4460), w * k), aspectRatio: `${w} / ${h}`, background: `radial-gradient(closest-side, ${col}, transparent)` }} />
      ))}
      {list.map(([src, x, y, w, extra], i) => (
        <img key={i} src={asset(`cs/${src}.webp`)} alt="" className={`csx-deco ${extra ?? ""}`} style={box(x, y, w)} loading="lazy" decoding="async" />
      ))}
    </div>
  );
}

/** Full-screen picture: ← → to browse, Échap to close. */
function Lightbox({ project, index, onChange, onClose }: { project: Project; index: number; onChange: (i: number) => void; onClose: () => void }) {
  const { lang, t } = useI18n();
  const c = t.caseStudy;
  const n = project.shots.length;
  const go = useCallback((d: number) => onChange((index + d + n) % n), [index, n, onChange]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = overflow; };
  }, [go, onClose]);
  const shot = project.shots[index];
  return createPortal(
    <div className="cs-lightbox" role="dialog" aria-modal="true" aria-label={shot.title[lang]} onClick={onClose} data-lenis-prevent>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={shot.src} alt={shot.alt} />
        <figcaption><b>{shot.title[lang]}</b> · {shot.desc[lang]}</figcaption>
      </figure>
      {n > 1 && (
        <>
          <button type="button" className="cv-close cs-lb-prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label={c.prev}>←</button>
          <button type="button" className="cv-close cs-lb-next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label={c.nextImg}>→</button>
        </>
      )}
      <button type="button" className="cv-close" onClick={onClose} aria-label={c.close} autoFocus>×</button>
    </div>,
    document.body,
  );
}
