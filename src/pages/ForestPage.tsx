import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { lazy, Suspense } from "react";
import { Link } from "react-router";
import Hud from "../components/Hud";
import Loader from "../components/Loader";
import WebGLBoundary from "../components/WebGLBoundary";
import { useI18n } from "../i18n";

// The 3D code (three.js, R3F…) is downloaded only for this page, after the HTML is on screen.
const Scene = lazy(() => import("../three/Scene"));

/**
 * Build step 2 — character test page.
 * Ana's girl waves in a small glowing clearing. Step 3 replaces this clearing with the forest + scroll path.
 */
export default function ForestPage() {
  const { t } = useI18n();
  const l0 = t.forest.level0;

  return (
    <div className="relative h-full w-full overflow-hidden bg-midnight">
      <div className="absolute inset-0">
        <WebGLBoundary
          fallback={
            <div className="flex h-full items-center justify-center p-8 text-center">
              <Link to="/rapide" className="btn btn-primary">
                {t.forest.slowCta}
              </Link>
            </div>
          }
        >
          <Suspense fallback={null}>
            <Scene label={t.forest.canvasLabel} />
          </Suspense>
        </WebGLBoundary>
      </div>

      <Hud />

      {/* Level 00 card — real HTML, so screen readers and search engines can read it */}
      <main className="pointer-events-none relative z-10 flex h-full items-end p-4 sm:items-center sm:p-10">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="glass pointer-events-auto w-full max-w-md p-6 sm:p-8"
          aria-labelledby="level0-title"
        >
          <p className="level-badge">{l0.badge}</p>
          <h1 id="level0-title" className="mt-2 text-[clamp(2.6rem,6vw,4.5rem)] font-extrabold">
            Ana Tatrishvili
          </h1>
          <p className="mt-1 font-display text-xl font-semibold text-sky">{l0.role}</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-royal px-3 py-1 text-sm font-bold text-arctic">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald shadow-[0_0_10px_var(--color-emerald)]" aria-hidden />
            {l0.status}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/rapide" className="btn btn-primary">
              {l0.ctaWork} <ArrowRight size={18} aria-hidden />
            </Link>
            <a href="mailto:anatatrishvili78@gmail.com" className="btn btn-secondary">
              <Mail size={18} aria-hidden /> {l0.ctaContact}
            </a>
          </div>
          <p className="mt-5 text-sm">{l0.hint}</p>
        </motion.section>
      </main>

      <Loader />
    </div>
  );
}
