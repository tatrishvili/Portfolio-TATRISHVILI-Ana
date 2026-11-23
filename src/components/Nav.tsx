import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useI18n } from "../i18n";

export default function Nav() {
  const { lang, setLang, t } = useI18n();

  const LINKS = [
    [t.nav.work, "#work"],
    [t.nav.about, "#about"],
    [t.nav.contact, "#contact"],
  ] as const;

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.1 }}
      className="fixed inset-x-0 top-4 z-50 px-5"
    >
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-full border-2 border-ink bg-cream/85 py-2.5 pr-2.5 pl-5 shadow-sticker-sm backdrop-blur-md">
        <a href="#top" className="font-display text-xl font-extrabold tracking-tight">
          Ana<span className="text-pink">.</span>
          <span className="font-hand text-lg font-semibold text-ink-soft"> Tatrishvili</span>
        </a>
        <div className="hidden items-center gap-1 sm:flex">
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-2 text-sm font-bold text-ink-soft transition-colors hover:bg-pink-faint hover:text-ink"
            >
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            aria-label={t.nav.langLabel}
            className="rounded-full border-2 border-ink bg-white px-3 py-2 text-xs font-bold tracking-wider uppercase transition-transform duration-200 hover:-translate-y-0.5"
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-pink px-5 py-2 text-sm font-bold text-white transition-transform duration-200 hover:-translate-y-0.5"
          >
            <Sparkles className="h-4 w-4" />
            {t.nav.cta}
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
