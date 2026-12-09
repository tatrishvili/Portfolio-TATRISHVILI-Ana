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

/** Placeholder drawing for a project Ana hasn't drawn a medallion for yet
 *  (a chat bubble holding a little calendar, made for the Bot EDT). */
export function PlaceholderArt() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      <circle cx="50" cy="50" r="50" fill="#D9F4FF" />
      {/* chat bubble */}
      <path d="M22 30 Q22 22 30 22 H70 Q78 22 78 30 V60 Q78 68 70 68 H44 L32 78 L34 68 H30 Q22 68 22 60 Z" fill="#A855F7" />
      {/* calendar inside */}
      <rect x="33" y="31" width="34" height="29" rx="4" fill="#FFFFFF" />
      <rect x="33" y="31" width="34" height="8" rx="4" fill="#00D4FF" />
      <rect x="38" y="43" width="6" height="5" rx="1.2" fill="#1265C5" />
      <rect x="47" y="43" width="6" height="5" rx="1.2" fill="#1265C5" />
      <rect x="56" y="43" width="6" height="5" rx="1.2" fill="#F369D5" />
      <rect x="38" y="51" width="6" height="5" rx="1.2" fill="#1265C5" />
      <rect x="47" y="51" width="6" height="5" rx="1.2" fill="#1265C5" />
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
      <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#FFECA2]">{p.tag[lang]}</p>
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
