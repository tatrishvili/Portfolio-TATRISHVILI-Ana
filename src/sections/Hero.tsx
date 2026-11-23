import { motion } from "framer-motion";
import { ArrowDown, Hand, Mail, Sparkles, Star } from "lucide-react";
import GirlCharacter from "../components/GirlCharacter";
import SpeechBubble from "../components/SpeechBubble";
import { useI18n } from "../i18n";

const line = (delay: number) => ({
  initial: { y: "115%" },
  animate: { y: "0%" },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
});

function CircularSticker({ text }: { text: string }) {
  return (
    <div className="relative h-28 w-28 rounded-full border-2 border-ink bg-butter shadow-sticker animate-spin-slower sm:h-32 sm:w-32">
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <defs>
          <path id="circ" d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" />
        </defs>
        <text className="fill-ink font-display" fontSize="11.5" fontWeight="800" letterSpacing="1.8">
          <textPath href="#circ">{text}</textPath>
        </text>
      </svg>
      <Hand className="absolute top-1/2 left-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-ink" />
    </div>
  );
}

export default function Hero({ boops, onBoop }: { boops: number; onBoop: () => void }) {
  const { t } = useI18n();
  return (
    <header className="relative overflow-hidden px-5 pt-28 pb-16 sm:px-8 lg:px-14 lg:pt-32">
      {/* backdrop deco */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-pink-soft opacity-60 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-32 h-80 w-80 rounded-full bg-butter-soft opacity-70 blur-3xl" />
      <Star className="pointer-events-none absolute top-28 left-[6%] h-7 w-7 animate-wiggle fill-butter text-ink" />
      <Sparkles className="pointer-events-none absolute right-[8%] bottom-16 h-8 w-8 animate-float-soft text-pink" />
      <Star className="pointer-events-none absolute bottom-40 left-[42%] hidden h-5 w-5 animate-float-soft fill-mint text-ink lg:block" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        {/* ------- copy ------- */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 text-xs font-bold tracking-[0.18em] uppercase shadow-sticker-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pink" />
            </span>
            {t.hero.badge}
          </motion.div>

          <h1 className="font-display leading-[0.92] font-extrabold tracking-tight text-ink">
            <span className="block overflow-hidden pb-1">
              <motion.span {...line(0.25)} className="block text-[clamp(2.6rem,6.5vw,5.4rem)]">
                {t.hero.line1}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span {...line(0.37)} className="block text-[clamp(2.6rem,6.5vw,5.4rem)]">
                <em className="squiggle-underline inline-block -rotate-2 font-hand not-italic text-pink">
                  {t.hero.line2}
                </em>
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span {...line(0.49)} className="block text-[clamp(2.6rem,6.5vw,5.4rem)]">
                <span className="text-outline">{t.hero.line3}</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft"
          >
            {t.hero.introA}
            <strong className="font-bold text-ink">{t.hero.introB}</strong>
            {t.hero.introC}{" "}
            <span className="font-hand text-2xl text-pink-deep">{t.hero.introHand}</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 rounded-2xl border-2 border-ink bg-ink px-6 py-3.5 font-display text-base font-bold text-cream shadow-sticker-pink transition-transform duration-200 hover:-translate-y-1 active:translate-y-0"
            >
              {t.hero.ctaWork}
              <ArrowDown className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-y-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-ink bg-white px-6 py-3.5 font-display text-base font-bold text-ink shadow-sticker transition-transform duration-200 hover:-translate-y-1 active:translate-y-0"
            >
              <Mail className="h-4.5 w-4.5" />
              {t.hero.ctaContact}
            </a>
            <span className="ml-1 hidden font-hand text-xl text-ink-soft sm:block">
              {t.hero.ctaHint}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm font-semibold text-ink-soft"
          >
            {t.hero.facts.map(([n, l]) => (
              <div key={l} className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-extrabold text-pink-deep">{n}</span>
                <span>{l}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ------- kiki stage ------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.35 }}
          className="relative mx-auto w-full max-w-105"
        >
          <div className="dot-grid relative rounded-[2.6rem] border-2 border-ink bg-cream-2 px-6 pt-8 pb-4 shadow-sticker-lg sm:px-10">
            <div className="absolute top-5 right-6 hidden items-center gap-1.5 font-hand text-xl text-ink-soft rotate-2 sm:flex">
              {t.hero.stageLabel}
              <Star className="h-4 w-4 fill-butter text-ink" />
            </div>

            <SpeechBubble
              className="absolute -top-7 -left-2 z-20 sm:-left-8"
              messages={t.hero.speech}
            />

            <GirlCharacter onBoop={onBoop} label="hi-five!" />

            <div className="pointer-events-none absolute -right-4 -bottom-4 -z-10 h-full w-full rounded-[2.6rem] border-2 border-ink bg-pink-soft" />
          </div>

          {/* rotating sticker */}
          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 13, delay: 1.6 }}
            className="absolute -bottom-10 -left-6 z-20 sm:-left-12"
          >
            <CircularSticker text={t.hero.sticker} />
          </motion.div>

          {/* hi-five counter */}
          <motion.div
            key={boops}
            initial={{ scale: boops ? 1.35 : 0, rotate: 8 }}
            animate={{ scale: 1, rotate: -3 }}
            transition={{ type: "spring", stiffness: 320, damping: 14 }}
            className="absolute -top-4 -right-3 z-20 flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-2 shadow-sticker-sm sm:-right-8"
          >
            <Hand className="h-4.5 w-4.5 text-pink" />
            <span className="text-sm font-bold whitespace-nowrap">
              hi-fives: <span className="font-display text-pink-deep">{boops}</span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
}
