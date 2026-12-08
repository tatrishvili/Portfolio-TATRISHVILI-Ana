import { useCallback, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import CvViewer from "../components/CvViewer";
import { Link } from "react-router";
import { useI18n } from "../i18n";
import { asset } from "../lib/asset";
import { GoArrow } from "./Medallions";
import { LEVELS, ZONES } from "./world";

/* Glass-bubble cards (Figma "v4.7 · Cartes bulles en verre 3"). */

const zoneColor = (level: number) => ZONES[LEVELS[level]].c;

/** Glossy pill button. `href` = external/file link, `to` = page inside the site, otherwise a <button>. */
export function NeonButton({ children, color, outline, href, to, onClick, type, disabled, download }: {
  children: ReactNode; color: string; outline?: boolean; href?: string; to?: string;
  onClick?: () => void; type?: "button" | "submit"; disabled?: boolean; download?: boolean;
}) {
  const style = { "--c": color } as CSSProperties;
  const cls = `neon-btn ${outline ? "neon-btn-outline" : ""}`;
  if (href) return <a className={cls} style={style} href={href} {...(download ? { download: true } : { target: "_blank", rel: "noreferrer" })}>{children}</a>;
  if (to) return <Link className={cls} style={style} to={to}>{children}</Link>;
  return <button className={cls} style={style} onClick={onClick} type={type ?? "button"} disabled={disabled}>{children}</button>;
}

function Badge({ children }: { children: ReactNode }) {
  return <p className="level-chip">{children}</p>;
}

function Title({ id, t1, t2, color, size = "map-h2" }: { id: string; t1: string; t2: string; color: string; size?: string }) {
  return (
    <h2 id={id} className={size} style={{ whiteSpace: "pre-line" }}>
      {t1}
      <span style={{ color }}>{t2}</span>
    </h2>
  );
}

/** The glass card around each level. `id="level-N"` lets the HUD scroll to it. */
export function LevelCard({ level, children, style }: { level: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <section id={`level-${level}`} data-level={level} className="map-card" style={{ "--c": zoneColor(level), ...style } as CSSProperties} aria-labelledby={`level-${level}-title`}>
      {children}
    </section>
  );
}


/* ---------- skills: Ana's round logos; "used in" comes from the real project data ---------- */
type Skill = { label: string; file: string; match?: string };
const SKILL_GROUPS: { color: string; items: Skill[] }[] = [
  { color: "#FFECA2", items: [
    { label: "Symfony", file: "symfony.webp" }, { label: "PHP", file: "php.webp" }, { label: "Node.js", file: "nodejs.webp" },
    { label: "MariaDB", file: "mariadb.webp" }, { label: "Docker", file: "docker.webp" }, { label: "Linux", file: "linux.svg" },
    { label: "Apache", file: "apache.svg" }, { label: "Git", file: "git.webp" }, { label: "GitHub", file: "github.webp" },
  ] },
  { color: "#F7C8D9", items: [
    { label: "JavaScript", file: "javascript.webp" }, { label: "Angular", file: "angular.svg" }, { label: "Vue.js", file: "vue.webp", match: "vue" },
    { label: "React", file: "react.webp" }, { label: "Sass", file: "sass.webp" }, { label: "WordPress", file: "wordpress.webp" },
  ] },
  { color: "#FA98B8", items: [
    { label: "Three.js", file: "threejs.webp", match: "three" }, { label: "Blender", file: "blender.svg" }, { label: "Unity", file: "unity.webp" },
    { label: "Figma", file: "figma.webp" }, { label: "Photoshop", file: "photoshop.webp" }, { label: "Illustrator", file: "illustrator.svg" },
    { label: "After Effects", file: "aftereffects.svg" }, { label: "Premiere Pro", file: "premiere.svg" },
  ] },
];

/** One of Ana's round logos; hovering (or focusing) shows just the tool's name. */
function SkillSlot({ s, color }: { s: Skill; color: string }) {
  return (
    <li className="skill-slot" style={{ "--c": color } as CSSProperties} tabIndex={0} aria-label={s.label}>
      <img src={asset(`skills/${s.file}`)} alt="" loading="lazy" decoding="async" />
      <span role="tooltip" className="map-tip">{s.label}</span>
    </li>
  );
}

/* ---------- contact form (Formspree) ---------- */

function ContactForm() {
  const { t } = useI18n();
  const l4 = t.map.l4;
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("https://formspree.io/f/mzzeogoe", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.currentTarget),
      });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") return <p className="map-text font-bold text-arctic" role="status">{l4.sent}</p>;
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3">
      <label className="sr-only" htmlFor="cf-name">{l4.name}</label>
      <input id="cf-name" name="name" required placeholder={l4.name} className="map-field" autoComplete="name" />
      <label className="sr-only" htmlFor="cf-email">{l4.email}</label>
      <input id="cf-email" name="email" type="email" required placeholder={l4.email} className="map-field" autoComplete="email" />
      <label className="sr-only" htmlFor="cf-msg">{l4.message}</label>
      <textarea id="cf-msg" name="message" required rows={4} placeholder={l4.message} className="map-field map-field-area resize-y" />
      <div className="flex flex-wrap items-center gap-3">
        <NeonButton color="#A855F7" type="submit" disabled={state === "sending"}>{state === "sending" ? l4.sending : l4.send}</NeonButton>
        {state === "error" && <p role="alert" className="text-sm text-arctic">{l4.error}</p>}
      </div>
    </form>
  );
}

/* ---------- the five levels ---------- */

export function LevelContent({ level, onJump }: { level: number; onJump: (level: number) => void }) {
  const { t } = useI18n();
  const m = t.map;
  const c = zoneColor(level);
  const [cvOpen, setCvOpen] = useState(false);
  const closeCv = useCallback(() => setCvOpen(false), []);

  switch (level) {
    case 0:
      return (
        <>
          <Badge>{m.l0.badge}</Badge>
          <p className="map-hello">{m.l0.hello}</p>
          <h1 id="level-0-title" className="map-h1">
            Ana
            <br />
            <span style={{ color: c }}>Tatrishvili</span>
          </h1>
          <p className="map-role">{m.l0.role}</p>
          <ul className="glass-panel flex flex-col gap-2">
            {m.l0.stats.map(([k, v]) => (
              <li key={k} className="flex gap-2.5">
                <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full" style={{ background: "#F762D7", boxShadow: "0 0 8px #F762D7" }} aria-hidden />
                <span className="map-text"><b className="text-[#FFB52E]">{k} :</b> {v}</span>
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-2 font-bold text-arctic">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald shadow-[0_0_10px_var(--color-emerald)]" aria-hidden />
            {m.l0.status}
          </p>
          <div className="flex flex-wrap gap-3">
            <NeonButton color={c} onClick={() => onJump(1)}>{m.l0.start}</NeonButton>
            <NeonButton color="#42B8FF" outline onClick={() => onJump(3)}>{m.l0.work}</NeonButton>
          </div>
        </>
      );
    case 1:
      return (
        <>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Badge>{m.l1.badge}</Badge>
            <Title id="level-1-title" t1={m.l1.t1} t2={m.l1.t2} color={c} size="map-h3x" />
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex shrink-0 flex-col items-center gap-4">
              <figure className="polaroid">
                <img src={asset("images/ana-photo.webp")} alt={m.l1.photoAlt} width={124} height={124} loading="lazy" />
                <figcaption>{m.l1.photo}</figcaption>
              </figure>
              <NeonButton color={c} onClick={() => setCvOpen(true)}>{m.l1.cv}</NeonButton>
              <CvViewer open={cvOpen} onClose={closeCv} />
            </div>
            <div className="flex flex-col gap-2">
              <p className="map-text">{m.l1.bio}</p>
              <p className="map-section" style={{ color: "#FFC8DE" }}>{m.l1.questsTitle}</p>
              <ul className="flex flex-col gap-1.5">
                {m.l1.quests.map(([b, rest]) => (
                  <li key={b} className="flex gap-2 text-sm leading-snug text-ice">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: c, boxShadow: `0 0 8px ${c}` }} aria-hidden />
                    <span><b className="text-arctic">{b}</b>{rest}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm font-semibold text-arctic">{m.l1.langs}</p>
            </div>
          </div>
        </>
      );
    case 2:
      return (
        <>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Badge>{m.l2.badge}</Badge>
            <Title id="level-2-title" t1={m.l2.t1} t2={m.l2.t2} color={c} size="map-h3x" />
          </div>
          <p className="map-text">{m.l2.text}</p>
          {SKILL_GROUPS.map((g, i) => (
            <div key={i} className="flex flex-col gap-2">
              <p className="map-section" style={{ color: g.color }}>{m.l2.families[i]}</p>
              <ul className="flex flex-wrap gap-2">{g.items.map((s) => <SkillSlot key={s.label} s={s} color={g.color} />)}</ul>
            </div>
          ))}
          <p className="text-sm text-arctic"><b className="text-[#FFECA2]">{m.l2.soft} :</b> {m.l2.softList}</p>
        </>
      );
    case 3:
      return (
        <>
          <Badge>{m.l3.badge}</Badge>
          <Title id="level-3-title" t1={m.l3.t1} t2={m.l3.t2} color={c} />
          <p className="map-text">{m.l3.text}</p>
          <p className="flex items-center gap-2 text-sm font-bold text-arctic">
            <span className="med-go-inline" aria-hidden><GoArrow /></span>
            {m.l3.legend}
          </p>
        </>
      );
    default:
      return (
        <>
          <Badge>{m.l4.badge}</Badge>
          <Title id="level-4-title" t1={m.l4.t1} t2={m.l4.t2} color={c} size="map-h2s" />
          <p className="flex gap-2 text-sm leading-snug text-ice">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: c, boxShadow: `0 0 8px ${c}` }} aria-hidden />
            <span><b className="text-arctic">{m.l4.lookingLabel}</b>{m.l4.looking}</span>
          </p>
          <ContactForm />
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold text-arctic">
            <a className="inline-block py-0.5 underline-offset-4 hover:underline" href="mailto:anatatrishvili78@gmail.com">anatatrishvili78@gmail.com</a>
            <a className="inline-block py-0.5 underline-offset-4 hover:underline" href="https://github.com/tatrishvili" target="_blank" rel="noreferrer">GitHub</a>
          </p>
        </>
      );
  }
}
