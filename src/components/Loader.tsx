import { useProgress } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useI18n } from "../i18n";

/**
 * "La forêt se réveille… XX %" — real progress of the 3D files (drei useProgress).
 * After ~4 s we also offer Mode rapide, for slow connections.
 */
export default function Loader() {
  const { t } = useI18n();
  const { progress, active } = useProgress();
  const [slow, setSlow] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setSlow(true), 4000);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!active && progress >= 100) {
      const id = window.setTimeout(() => setDone(true), 400);
      return () => window.clearTimeout(id);
    }
  }, [active, progress]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-midnight"
          role="status"
          aria-live="polite"
        >
          <p className="font-display text-2xl text-arctic">
            {t.forest.loading} <span className="text-amber">{Math.round(progress)} %</span>
          </p>
          <div className="h-1.5 w-56 overflow-hidden rounded-full bg-ocean">
            <div className="h-full rounded-full bg-sky transition-[width] duration-300" style={{ width: `${progress}%` }} />
          </div>
          {slow && (
            <p className="text-sm">
              {t.forest.slow}{" "}
              <Link to="/rapide" className="font-bold text-sky underline underline-offset-4">
                {t.forest.slowCta}
              </Link>
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
