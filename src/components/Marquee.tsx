import { Sparkle } from "lucide-react";
import { useI18n } from "../i18n";

export default function Marquee() {
  const { t } = useI18n();
  const row = [...t.marquee, ...t.marquee];
  return (
    <section aria-hidden className="relative z-10 -my-3 rotate-[-1.2deg] scale-[1.02]">
      <div className="overflow-hidden border-y-2 border-ink bg-pink py-3.5">
        <div className="animate-marquee flex w-max items-center gap-8 pr-8">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center gap-8">
              {row.map((item, i) => (
                <span
                  key={`${half}-${i}`}
                  className="flex items-center gap-8 font-display text-xl font-bold tracking-wide whitespace-nowrap text-cream uppercase"
                >
                  {item}
                  <Sparkle className="h-5 w-5 fill-butter text-butter" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
