import { motion } from "framer-motion";
import { Heart, Pin } from "lucide-react";
import GirlCharacter from "../components/GirlCharacter";
import { useI18n } from "../i18n";

export default function About({ onBoop }: { onBoop: () => void }) {
  const { t } = useI18n();

  return (
    <section id="about" className="relative px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        {/* polaroid */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: -4 }}
          whileInView={{ opacity: 1, y: 0, rotate: -3 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 90, damping: 14 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="rounded-3xl border-2 border-ink bg-white p-4 pb-6 shadow-sticker-lg">
            <div className="absolute -top-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full border-2 border-ink bg-pink px-4 py-1 font-hand text-lg font-bold text-white rotate-2">
              <Pin className="h-4 w-4" /> {t.about.pinLabel}
            </div>
            <div className="dot-grid overflow-hidden rounded-2xl border-2 border-ink bg-cream-2 pt-4">
              <GirlCharacter autoGreet={false} onBoop={onBoop} label="boop" />
            </div>
            <p className="mt-4 text-center font-hand text-2xl leading-none text-ink-soft">
              {t.about.polaroidCaption}
            </p>
          </div>
          <Heart className="absolute -right-3 top-6 h-8 w-8 animate-wiggle fill-pink text-ink" />
        </motion.div>

        {/* copy */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <p className="mb-2 font-hand text-2xl text-pink-deep -rotate-1">{t.about.hand}</p>
          <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.02] font-extrabold tracking-tight">
            {t.about.h2a}
            <em className="squiggle-underline font-hand not-italic text-pink">{t.about.h2em}</em>
            {t.about.h2b}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{t.about.p}</p>

          <div className="mt-8 space-y-7">
            {t.about.groups.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-sm font-bold tracking-[0.16em] uppercase">
                  {group.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {group.items.map((item, i) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.2 + i * 0.04,
                        type: "spring",
                        stiffness: 240,
                        damping: 15,
                      }}
                      className={`rounded-full border-2 border-ink px-4 py-1.5 text-sm font-bold shadow-sticker-sm transition-transform hover:-translate-y-0.5 ${
                        i % 3 === 0 ? "bg-butter" : i % 3 === 1 ? "bg-white" : "bg-pink-soft"
                      }`}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
