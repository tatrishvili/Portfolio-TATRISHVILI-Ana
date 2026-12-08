import type { CSSProperties } from "react";
import { Link } from "react-router";
import { useI18n } from "../i18n";
import { asset } from "../lib/asset";
import { LEVELS, ZONES } from "../map/world";

/** The 5 steps of a case study, shown instead of the map levels (« Étape 2 / 5 » + coloured bars). */
export type StepTrack = { label: string; word: string; names: string[]; colors: string[]; current: number; onJump: (i: number) => void };

/**
 * Always-visible top bar: Ana's avatar + logo (left), the XP bar = level mini-map (middle),
 * FR/EN (right). On pages without levels, leave out `level`.
 * On a case study, `track` shows the project's steps instead (on phones they go on a 2nd line).
 */
export default function Hud({ level, visited = -1, onJump, track }: { level?: number; visited?: number; onJump?: (level: number) => void; track?: StepTrack }) {
  const { lang, setLang, t } = useI18n();
  return (
    <header className={`hud ${track ? "hud-track" : ""}`}>
      <Link to="/" aria-label={t.hud.home} className="flex items-center gap-2">
        <img src={asset("map/ana-icon.webp")} alt="" className="h-10 w-auto sm:h-11" />
        <span className="font-display text-2xl font-extrabold text-arctic sm:text-3xl">
          Ana<span className="text-amber">.</span>
        </span>
      </Link>

      {level !== undefined && !track && (
        <nav aria-label={t.map.jumpTo} className="flex items-center gap-3">
          <span className="hidden text-xs font-extrabold uppercase tracking-[0.12em] text-amber lg:inline" aria-live="polite">
            {t.map.level} {level} / {LEVELS.length - 1}
          </span>
          <ol className="flex gap-1 md:gap-1.5">
            {LEVELS.map((z, i) => (
              <li key={z}>
                <button
                  type="button"
                  onClick={() => onJump?.(i)}
                  aria-label={`${t.map.jumpTo} ${i} — ${t.map.levels[i]}`}
                  aria-current={i === level ? "step" : undefined}
                  className={`xp-seg ${i <= visited ? "xp-on" : ""} ${i === level ? "xp-now" : ""}`}
                  style={{ "--c": ZONES[z].c } as CSSProperties}
                />
              </li>
            ))}
          </ol>
        </nav>
      )}

      {track && (
        <nav aria-label={track.label} className="hud-steps">
          <span className="hud-steps-label" aria-live="polite">
            {track.word} {track.current + 1} / {track.colors.length}
          </span>
          <ol className="flex gap-2.5">
            {track.colors.map((c, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => track.onJump(i)}
                  aria-label={`${track.word} ${i + 1} — ${track.names[i]}`}
                  aria-current={i === track.current ? "step" : undefined}
                  className={`step-seg ${i < track.current ? "is-done" : ""} ${i === track.current ? "is-now" : ""}`}
                  style={{ "--c": c } as CSSProperties}
                />
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setLang(lang === "fr" ? "en" : "fr")}
          aria-label={t.hud.switchLang}
          className="rounded-full border border-royal bg-midnight/60 px-2.5 py-1.5 text-sm font-extrabold text-arctic sm:px-3"
        >
          <span className={lang === "fr" ? "text-sky" : "text-ice/60"}>FR</span>
          <span className="mx-1 text-ice/40">/</span>
          <span className={lang === "en" ? "text-sky" : "text-ice/60"}>EN</span>
        </button>
      </div>
    </header>
  );
}
