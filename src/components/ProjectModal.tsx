import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, FileText, Globe, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n";
import type { Project } from "../data/projects";

const EXTS = [".jpg", ".jpeg", ".png", ".webp"];

/** Drop-in shots start with "photos/" ("photos/project/01") — we try each
 *  extension until one loads, so a photo can be added without touching code. */
function candidates(src: string): string[] {
  if (!src.startsWith("photos/")) return [src];
  return EXTS.map((e) => src + e);
}

function SmartImg({
  shot,
  className,
  onExhausted,
}: {
  shot: { src: string; alt: string };
  className?: string;
  onExhausted?: () => void;
}) {
  const [i, setI] = useState(0);
  const cands = candidates(shot.src);

  useEffect(() => {
    if (i >= cands.length) onExhausted?.();
  }, [i, cands.length, onExhausted]);

  if (i >= cands.length) return null;
  return (
    <img
      src={cands[i]}
      alt={shot.alt}
      className={className}
      onError={() => setI((n) => n + 1)}
    />
  );
}

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const { lang, t } = useI18n();
  const [index, setIndex] = useState(0);
  const [mainFailed, setMainFailed] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    setIndex(0);
    setMainFailed(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, [project]);

  useEffect(() => {
    setMainFailed(false);
  }, [index]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (project.shots.length < 2) return;
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % project.shots.length);
      if (e.key === "ArrowLeft")
        setIndex((i) => (i - 1 + project.shots.length) % project.shots.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  const idx = project && project.shots.length > 0 ? Math.min(index, project.shots.length - 1) : -1;
  const shot = project && idx >= 0 ? project.shots[idx] : undefined;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink/60 p-4 py-10 backdrop-blur-sm sm:p-8"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label={project.title[lang]}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            className="relative w-full max-w-3xl rounded-[2rem] border-2 border-ink bg-cream p-5 shadow-sticker-lg outline-none sm:p-8"
          >
            <button
              onClick={onClose}
              aria-label={t.modal.close}
              className="absolute -top-4 -right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white shadow-sticker-sm transition-transform duration-200 hover:rotate-90 hover:bg-pink hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-white shadow-sticker-sm">
                  <project.icon className="h-7 w-7" />
                </div>
                <div>
                  <span className="font-hand text-xl text-ink-soft">
                    {project.tag[lang]}
                    {project.date ? ` · ${project.date}` : ""}
                  </span>
                  <h3 className="font-display text-3xl leading-none font-extrabold tracking-tight sm:text-4xl">
                    {project.title[lang]}
                  </h3>
                </div>
              </div>
            </div>

            <div className="dot-grid relative mt-6 overflow-hidden rounded-2xl border-2 border-ink bg-white p-3">
              {shot && !mainFailed ? (
                <SmartImg
                  key={shot.src}
                  shot={shot}
                  onExhausted={() => setMainFailed(true)}
                  className="mx-auto max-h-[52vh] min-h-56 w-auto max-w-full rounded-xl object-contain"
                />
              ) : (
                <div className="flex min-h-56 flex-col items-center justify-center gap-3 p-6 text-center">
                  <project.icon className="h-10 w-10 text-ink-soft" />
                  <p className="font-hand text-2xl text-ink-soft">{t.modal.photosSoon}</p>
                </div>
              )}

              {project.shots.length > 1 && (
                <>
                  <button
                    aria-label={t.modal.prev}
                    onClick={() =>
                      setIndex((i) => (i - 1 + project.shots.length) % project.shots.length)
                    }
                    className="absolute top-1/2 left-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-white shadow-sticker-sm transition-transform hover:-translate-x-0.5"
                  >
                    ←
                  </button>
                  <button
                    aria-label={t.modal.next}
                    onClick={() => setIndex((i) => (i + 1) % project.shots.length)}
                    className="absolute top-1/2 right-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-white shadow-sticker-sm transition-transform hover:translate-x-0.5"
                  >
                    →
                  </button>
                </>
              )}
            </div>

            {shot && !mainFailed && (
              <div className="mt-4">
                <h4 className="font-display text-xl font-extrabold">{shot.title[lang]}</h4>
                <p className="mt-1.5 leading-relaxed text-ink-soft">{shot.desc[lang]}</p>
              </div>
            )}

            {project.shots.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-2.5">
                {project.shots.map((s, i) => (
                  <button
                    key={s.src}
                    onClick={() => setIndex(i)}
                    aria-label={s.alt}
                    className={`h-16 w-20 overflow-hidden rounded-xl border-2 border-ink bg-cream-2 transition-transform ${
                      i === idx
                        ? "-translate-y-1 shadow-sticker-sm"
                        : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <SmartImg shot={s} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <p className="mt-6 max-w-2xl leading-relaxed text-ink-soft">
              {(project.longDesc ?? project.desc)[lang]}
            </p>

            <div className="mt-6">
              <h5 className="font-display text-sm font-bold tracking-[0.16em] uppercase">
                {t.modal.tech}
              </h5>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech.label}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 text-sm font-bold shadow-sticker-sm"
                  >
                    <tech.icon className="h-4 w-4" />
                    {tech.label}
                  </span>
                ))}
              </div>
            </div>

            {project.links.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.links.map((link) => {
                  const Icon =
                    link.kind === "pdf" ? FileText : link.kind === "site" ? Globe : ExternalLink;
                  const label =
                    link.label?.[lang] ??
                    (link.kind === "pdf" ? t.modal.pdf : t.modal.visit);
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer" : undefined}
                      className="group inline-flex items-center gap-2.5 rounded-2xl border-2 border-ink bg-ink px-6 py-3.5 font-display text-base font-bold text-cream shadow-sticker-pink transition-transform duration-200 hover:-translate-y-1"
                    >
                      <Icon className="h-4.5 w-4.5" />
                      {label}
                    </a>
                  );
                })}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
