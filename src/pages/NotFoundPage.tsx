import { useEffect, type CSSProperties } from "react";
import Hud from "../components/Hud";
import { useI18n } from "../i18n";
import { asset } from "../lib/asset";
import { Eyes, Rock } from "../map/art";
import { NeonButton } from "../map/LevelCards";

/**
 * 404 — "Zone inconnue" (Figma: "v4.5 · 404 — desktop / mobile").
 * The path breaks off into the void, Ana's pin stands at the end of it, looking left and right.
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
      {/* decoration: glows, rocks, eyes and the broken path */}
      <svg className="nf-bg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <radialGradient id="nf-g1"><stop offset="0" stopColor="#A855F7" stopOpacity="0.3" /><stop offset="1" stopColor="#A855F7" stopOpacity="0" /></radialGradient>
          <radialGradient id="nf-g2"><stop offset="0" stopColor="#42B8FF" stopOpacity="0.22" /><stop offset="1" stopColor="#42B8FF" stopOpacity="0" /></radialGradient>
          <linearGradient id="nf-path" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#42B8FF" />
            <stop offset="0.75" stopColor="#A855F7" />
            <stop offset="1" stopColor="#A855F7" stopOpacity="0" />
          </linearGradient>
        </defs>
        <ellipse cx="720" cy="400" rx="620" ry="460" fill="url(#nf-g1)" />
        <ellipse cx="220" cy="700" rx="500" ry="380" fill="url(#nf-g2)" />
        <Rock x={1180} y={160} s={1.2} flip />
        <Rock x={80} y={140} s={1.4} flip={false} />
        <Eyes x={1250} y={640} delay={0.5} />
        <Eyes x={200} y={420} delay={2} />
      </svg>

      <main className="nf-main">
        <p className="nf-404" aria-hidden>404</p>
        <p className="level-chip !self-center" style={{ "--c": "#FFB52E" } as CSSProperties}>{n.badge}</p>
        <h1 className="map-h2 text-center">{n.title}</h1>
        <p className="map-text max-w-md text-center">{n.text}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <NeonButton color="#42B8FF" to="/">{n.home}</NeonButton>
          <NeonButton color="#A855F7" outline to="/#level-3">{n.projects}</NeonButton>
        </div>

        <div className="nf-end" aria-hidden>
          <svg viewBox="0 0 720 220" className="nf-path">
            <path d="M -40 200 C 160 180, 220 40, 420 50 S 600 110, 690 100" stroke="url(#nf-path)" strokeOpacity="0.25" strokeWidth="64" fill="none" strokeLinecap="round" />
            <path d="M -40 200 C 160 180, 220 40, 420 50 S 600 110, 690 100" stroke="url(#nf-path)" strokeWidth="30" fill="none" strokeLinecap="round" />
            <path d="M -40 200 C 160 180, 220 40, 420 50 S 600 110, 690 100" stroke="#F4F8FF" strokeOpacity="0.5" strokeWidth="4" strokeDasharray="2 20" fill="none" className="path-flow" />
          </svg>
          <div className="map-pin map-pin-static nf-pin">
            <span className="map-pin-label">{n.lost}</span>
            <span className="map-pin-disc"><img src={asset("map/ana-icon.webp")} alt="" className="nf-look" /></span>
            <span className="map-pin-tip" />
            <span className="nf-q">?</span>
          </div>
        </div>
      </main>
    </div>
  );
}
