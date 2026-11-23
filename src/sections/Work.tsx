import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useI18n } from "../i18n";
import { PROJECTS, type Project } from "../data/projects";
import ProjectModal from "../components/ProjectModal";

export default function Work() {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="work" className="relative px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <p className="mb-2 font-hand text-2xl text-pink-deep rotate-1">{t.work.hand}</p>
            <h2 className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-none font-extrabold tracking-tight">
              {t.work.titleA}
              <span className="inline-block -rotate-1 rounded-xl bg-ink px-3 text-cream">
                {t.work.titleB}
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-ink-soft">{t.work.intro}</p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <motion.button
              key={p.id}
              type="button"
              onClick={() => setOpen(p)}
              data-cursor="view"
              aria-label={`${t.work.open} — ${p.title[lang]}`}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: (i % 2) * 0.12 }}
              whileHover="hover"
              className={`group relative block rounded-[2rem] border-2 border-ink ${p.bg} p-7 text-left shadow-sticker transition-transform duration-300 hover:-translate-y-1.5 sm:p-9 ${p.rotate}`}
            >
              <div className="flex items-start justify-between gap-4">
                <motion.div
                  variants={{ hover: { rotate: [-3, 3, -3, 0], scale: 1.06 } }}
                  transition={{ duration: 0.5 }}
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-ink bg-white shadow-sticker-sm"
                >
                  <p.icon className="h-8 w-8" />
                </motion.div>
                <div className="flex items-center gap-3">
                  <span className="font-hand text-xl text-ink-soft">{p.tag[lang]}</span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-white transition-colors duration-200 group-hover:bg-ink">
                    <ArrowUpRight className="h-5 w-5 transition-all duration-300 group-hover:rotate-45 group-hover:text-cream" />
                  </div>
                </div>
              </div>

              <h3 className="mt-7 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                {p.title[lang]}
              </h3>
              <p className="mt-3 max-w-sm leading-relaxed text-ink-soft">{p.desc[lang]}</p>

              <div className="pointer-events-none absolute right-7 bottom-5 font-display text-7xl font-extrabold text-ink opacity-10 select-none sm:text-8xl">
                0{i + 1}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
