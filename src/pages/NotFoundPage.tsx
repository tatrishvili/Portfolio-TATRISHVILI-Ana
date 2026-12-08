import { useEffect, type CSSProperties } from "react";
import Hud from "../components/Hud";
import { useI18n } from "../i18n";
import { asset } from "../lib/asset";
import { NeonButton } from "../map/LevelCards";

/** Ana's stars around the 404: left / top in %, width in px, which drawing, twinkle delay (s). */
const STARS: [number, number, number, "sparkle" | "crystal" | "star", number][] = [
  [10, 18, 26, "star", 0], [86, 15, 30, "sparkle", 0.6], [93, 40, 24, "star", 1.2], [6, 37, 22, "crystal", 0.3],
  [42, 12, 20, "crystal", 0.9], [75, 84, 26, "sparkle", 1.5], [58, 33, 16, "star", 2.1],
];

/**
 * 404 — « Perdue dans l'espace » (Figma: "Proposition · 404 — astéroïde", desktop + mobile).
 * The 0 of 404 is Ana's hand-drawn asteroid (it spins slowly), Ana floats next to it, a little lost,
 * and the glowing path of the map comes in from the bottom left and dissolves into dots.
 */
export default function NotFoundPage() {
  const { t } = useI18n();
  const n = t.notFound;

  useEffect(() => {
    const before = document.title;
    document.title = `404 · ${n.title} — Ana Tatrishvili`;
    return () => { document.title = before; };
  }, [n.title]);

  return (
    <div className="nf-page">
      <Hud />

      {/* decoration: Ana's stars + the broken path (hidden from screen readers) */}
      <div className="nf-deco" aria-hidden>
        {STARS.map(([x, y, w, kind, delay], i) => (
          <img key={i} src={asset(`cs/${kind}.webp`)} alt="" className={`nf-star ${kind === "star" ? "is-gold" : ""}`}
            style={{ left: `${x}%`, top: `${y}%`, width: w, animationDelay: `${delay}s` }} decoding="async" />
        ))}
        <svg className="nf-path" viewBox="0 0 520 260" preserveAspectRatio="xMinYMax meet">
          <defs>
            <linearGradient id="nf-path-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#C52EFF" />
              <stop offset="1" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <path d="M -40 300 C 120 230 200 130 330 105 C 400 92 440 102 470 110" stroke="url(#nf-path-grad)" strokeOpacity="0.25" strokeWidth="60" fill="none" strokeLinecap="round" />
          <path d="M -40 300 C 120 230 200 130 330 105 C 400 92 440 102 470 110" stroke="url(#nf-path-grad)" strokeWidth="26" fill="none" strokeLinecap="round" />
          {/* the end of the path dissolves into little dots */}
          {[[492, 114, 7], [516, 120, 5.5], [536, 125, 4], [552, 130, 3]].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#E9D5FF" className="nf-dot" style={{ animationDelay: `${i * 0.25}s` }} />
          ))}
        </svg>
      </div>

      <main className="nf-main">
        {/* 4 · asteroid · 4 */}
        <div className="nf-hero" aria-hidden>
          <span className="nf-digit">4</span>
          <span className="nf-rock">
            <span className="nf-rock-halo" />
            <img src={asset("cs/asteroid.webp")} alt="" decoding="async" />
          </span>
          <span className="nf-digit">4</span>
          <img src={asset("cs/asteroid.webp")} alt="" className="nf-shard" decoding="async" />
          <div className="nf-pin">
            <span className="map-pin-label">{n.lost}</span>
            <span className="map-pin-disc"><img src={asset("map/ana-icon.webp")} alt="" /></span>
            <span className="map-pin-tip" />
          </div>
        </div>

        <section className="map-card nf-card" style={{ "--c": "#F369D5" } as CSSProperties}>
          <p className="level-chip !self-center">{n.badge}</p>
          <h1 className="map-h2 text-center">{n.t1}<span style={{ color: "#F369D5" }}>{n.t2}</span></h1>
          <p className="map-text text-center">{n.text}</p>
          <div className="nf-btns">
            <NeonButton color="#F369D5" to="/">{n.home}</NeonButton>
            <NeonButton color="#A855F7" outline to="/#level-3">{n.projects}</NeonButton>
          </div>
        </section>

        <p className="nf-foot">{t.map.footer}</p>
      </main>
    </div>
  );
}
