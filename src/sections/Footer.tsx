import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import GirlCharacter from "../components/GirlCharacter";
import { useI18n } from "../i18n";

const EMAIL = "anatatrishvili78@gmail.com";
const GITHUB = "https://github.com/tatrishvili";
const FORMSPREE = "https://formspree.io/f/mzzeogoe";

function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.1-.75.4-1.27.73-1.56-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.12 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.67.41.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export default function Footer({ onBoop }: { onBoop: () => void }) {
  const { t } = useI18n();

  return (
    <footer id="contact" className="relative px-5 pt-32 pb-10 sm:px-8 lg:px-14">
      <div className="relative mx-auto max-w-7xl">
        {/* mascot peeking over the band */}
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ type: "spring", stiffness: 80, damping: 14 }}
          className="absolute -top-32 right-4 z-20 w-36 sm:-top-40 sm:right-14 sm:w-48"
        >
          <GirlCharacter autoGreet={false} onBoop={onBoop} label="bye!" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-visible rounded-[2.8rem] border-2 border-ink bg-ink px-6 py-16 text-cream shadow-sticker-pink sm:px-12 sm:py-20"
        >
          <div className="pointer-events-none absolute -top-10 -left-10 h-40 w-40 rounded-full bg-pink opacity-20 blur-2xl" />

          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="font-hand text-2xl text-butter rotate-1">{t.contact.waveLine}</p>
              <h2 className="mt-3 max-w-2xl font-display text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] font-extrabold tracking-tight">
                {t.contact.titleA}
                <span className="text-pink">{t.contact.titleEm}</span>
                {t.contact.titleB}
              </h2>
              <p className="mt-5 max-w-md text-lg text-cream/70">{t.contact.p}</p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-cream bg-pink px-7 py-4 font-display text-lg font-bold text-white shadow-[5px_5px_0_0_#fdf3e3] transition-transform duration-200 hover:-translate-y-1 active:translate-y-0"
                >
                  <Mail className="h-5 w-5" />
                  {EMAIL}
                </a>
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full border-2 border-cream/40 px-4 py-2.5 text-sm font-bold text-cream/80 transition-all duration-200 hover:-translate-y-1 hover:border-cream hover:text-cream"
                >
                  <GithubMark className="h-4 w-4" />
                  {t.contact.github}
                  <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform duration-300 group-hover:rotate-45" />
                </a>
              </div>
            </div>

            <form
              action={FORMSPREE}
              method="POST"
              className="rounded-[2rem] border-2 border-cream/30 bg-cream p-5 text-ink shadow-sticker sm:p-7"
            >
              <div className="grid gap-3.5">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder={t.contact.name}
                  className="rounded-xl border-2 border-ink bg-white px-4 py-3 font-semibold placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-pink"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder={t.contact.email}
                  className="rounded-xl border-2 border-ink bg-white px-4 py-3 font-semibold placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-pink"
                />
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder={t.contact.subject}
                  className="rounded-xl border-2 border-ink bg-white px-4 py-3 font-semibold placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-pink"
                />
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder={t.contact.message}
                  className="resize-none rounded-xl border-2 border-ink bg-white px-4 py-3 font-semibold placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-pink"
                />
                <button
                  type="submit"
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-ink px-7 py-3.5 font-display text-base font-bold text-cream shadow-sticker-pink transition-transform duration-200 hover:-translate-y-1 active:translate-y-0"
                >
                  <Mail className="h-4.5 w-4.5" />
                  {t.contact.send}
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold text-ink-soft">
          <p>
            © {new Date().getFullYear()} Ana Tatrishvili — {t.contact.rights}{" "}
            <span className="font-hand text-lg text-pink-deep">{t.contact.madeBy}</span>
          </p>
          <p className="font-hand text-xl">{t.contact.mascotLine}</p>
        </div>
      </div>
    </footer>
  );
}
