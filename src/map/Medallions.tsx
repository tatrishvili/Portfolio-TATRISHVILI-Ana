/**
 * Project medallions — Ana's round drawings on the path, one per project.
 * Three states (see Figma "v4.5 · Projets — repos / survol / clic"):
 *   1. rest   → floats gently (CSS animation, each one slightly out of sync)
 *   2. hover / keyboard focus → grows, halo + turning dotted orbit, name tag turns amber,
 *      a preview card slides in next to it (desktop only)
 *   3. click / tap → quick squash + golden sparkles, then the case study opens
 */
import type { CSSProperties, MouseEvent } from "react";
import { useNavigate } from "react-router";
import { PROJECTS, type Project } from "../data/projects";
import { useI18n } from "../i18n";
import { asset } from "../lib/asset";
import { MEDALLIONS } from "./world";

export const projectOf = (id: string) => PROJECTS.find((p) => p.id === id) as Project;
export const num = (i: number) => String(i + 1).padStart(2, "0");

/** Drawing for a project Ana hasn't drawn a medallion for yet, in the style of her
 *  drawings (light blue disc, black ink, halftone dots): made for Student Assistant,
 *  a phone with a chat bubble, an alarm clock and a little bus. */
export function PlaceholderArt() {
  const ink = "#1F1D24";
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      <defs>
        <pattern id="sa-dots" width="3" height="3" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.7" fill={ink} />
        </pattern>
        <clipPath id="sa-disc"><circle cx="50" cy="50" r="50" /></clipPath>
      </defs>
      <circle cx="50" cy="50" r="50" fill="#CFE9FB" />
      <g clipPath="url(#sa-disc)">
        {/* halftone shadow, like in Ana's drawings */}
        <path d="M58 88 Q80 84 92 64 L100 64 L100 100 L50 100 Z" fill="url(#sa-dots)" opacity="0.55" />
      </g>
      {/* motion lines */}
      <path d="M16 30 Q20 22 28 18" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M13 38 Q15 34 18 31" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M78 15 Q84 18 87 24" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      {/* phone */}
      <rect x="33" y="14" width="36" height="64" rx="7" fill="#FFFFFF" stroke={ink} strokeWidth="2.6" />
      <rect x="37" y="21" width="28" height="48" rx="3" fill="#EEF4FF" />
      <rect x="46" y="17" width="10" height="2" rx="1" fill={ink} />
      {/* chat bubbles on the screen */}
      <path d="M39 25 H58 Q61 25 61 28 V33 Q61 36 58 36 H44 L40 39 L41 36 Q39 36 39 33 Z" fill="#B69CFF" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="42" y="28.5" width="14" height="1.8" rx="0.9" fill="#FFFFFF" />
      <rect x="42" y="31.6" width="9" height="1.8" rx="0.9" fill="#FFFFFF" />
      <path d="M63 41 H46 Q43 41 43 44 V48 Q43 51 46 51 H58 L62 54 L61 51 Q63 51 63 48 Z" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="46" y="44.3" width="13" height="1.8" rx="0.9" fill="#9AA6C8" />
      {/* little heart */}
      <path d="M51 60 C48 57 45 59 47 62 L51 65.5 L55 62 C57 59 54 57 51 60 Z" fill="#F6A6C1" stroke={ink} strokeWidth="1.2" />
      {/* alarm clock */}
      <g transform="translate(25 66)">
        <path d="M-10 -9 L-6 -13" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M10 -9 L6 -13" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
        <circle r="12" fill="#FFD3E3" stroke={ink} strokeWidth="2.6" />
        <circle r="8" fill="#FFFFFF" />
        <path d="M0 -5.5 V0 L4 2.5" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-7 11 L-9 14 M7 11 L9 14" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M-17 -2 L-20 -4 M-17 4 L-20 6" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* bus */}
      <g transform="translate(62 66)">
        <rect x="0" y="0" width="26" height="15" rx="3.5" fill="#FFE08A" stroke={ink} strokeWidth="2.4" />
        <rect x="3.5" y="3" width="6" height="5" rx="1" fill="#CFE9FB" stroke={ink} strokeWidth="1.3" />
        <rect x="11.5" y="3" width="6" height="5" rx="1" fill="#CFE9FB" stroke={ink} strokeWidth="1.3" />
        <rect x="19.5" y="3" width="3.5" height="9" rx="1" fill="#CFE9FB" stroke={ink} strokeWidth="1.3" />
        <circle cx="7" cy="15.5" r="3" fill={ink} />
        <circle cx="19" cy="15.5" r="3" fill={ink} />
      </g>
    </svg>
  );
}

/** Opens a case study after the "click" animation has had time to play (instantly if motion is reduced). */
export function useOpenProject() {
  const navigate = useNavigate();
  return (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let "open in new tab" work
    e.preventDefault();
    const el = e.currentTarget;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.classList.remove("is-clicked");
    void el.offsetWidth; // restart the animation if clicked twice
    el.classList.add("is-clicked");
    window.setTimeout(() => navigate(`/projets/${id}`), reduce ? 0 : 420);
  };
}

/** The round medallion itself (disc + halo + orbit + sparkles). Used on desktop and mobile. */
export function MedallionDisc({ img, active }: { img: string | null; active?: boolean }) {
  return (
    <span className={`med ${active ? "is-active" : ""}`} aria-hidden>
      <span className="med-halo" />
      <svg className="med-orbit" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="48" fill="none" stroke="#42B8FF" strokeWidth="1.6" strokeDasharray="2.5 6" strokeLinecap="round" />
      </svg>
      <span className="med-disc">
        {img ? <img src={asset(`map/${img}.webp`)} alt="" draggable={false} loading="lazy" decoding="async" /> : <PlaceholderArt />}
      </span>
      {/* small glossy "open" button so it's obvious the medallion can be clicked */}
      <span className="med-go"><GoArrow /></span>
      <span className="med-sparks">
        {[0, 1, 2, 3, 4].map((k) => <i key={k} style={{ "--k": k } as CSSProperties} />)}
      </span>
    </span>
  );
}

/** Thin arrow (↗) drawn as a line icon. */
export function GoArrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 L17 7" /><path d="M9 7 H17 V15" />
    </svg>
  );
}

/** The hovered project, shown INSIDE the « Mes projets » card (desktop). */
export function ProjectPreview({ index }: { index: number }) {
  const { lang, t } = useI18n();
  const m = MEDALLIONS[index];
  const p = projectOf(m.id);
  const open = useOpenProject();
  return (
    <>
      <p className="level-chip">{num(index)} · {t.map.l3.badge}</p>
      <p className="map-h3">{p.title[lang]}</p>
      <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#FFB3EE]">{p.tag[lang]}</p>
      <p className="map-text text-sm">{p.desc[lang]}</p>
      <div className="flex flex-wrap gap-1.5">
        {p.tech.slice(0, 4).map((x) => <span key={x.label} className="glass-chip">{x.label}</span>)}
      </div>
      <a href={`${asset("")}projets/${p.id}`} onClick={(e) => open(e, p.id)} className="inline-flex items-center gap-2 font-extrabold text-sky underline-offset-4 hover:underline">
        {t.map.l3.open}
      </a>
    </>
  );
}
