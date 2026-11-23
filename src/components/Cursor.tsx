import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);
  const [hoveringLink, setHoveringLink] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 260, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.body.classList.add("custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement;
      const labelled = t.closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(labelled?.dataset.cursor ?? null);
      setHoveringLink(!!t.closest?.("a, button, [role='button']"));
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      document.body.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* trailing ring / label chip */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full font-hand text-lg font-bold"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: label ? 66 : hoveringLink ? 44 : 36,
          height: label ? 66 : hoveringLink ? 44 : 36,
          scale: pressed ? 0.8 : 1,
          backgroundColor: label ? "#f05a93" : "rgba(240,90,147,0)",
          borderColor: label ? "#3c2314" : "#f05a93",
        }}
        transition={{ type: "spring", stiffness: 380, damping: 22 }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{ border: label ? "2px solid #3c2314" : "2px solid #f05a93" }}
        />
        {label && <span className="relative z-10 text-white">{label}</span>}
      </motion.div>
      {/* dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[101] h-2 w-2 rounded-full bg-pink"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: pressed ? 2.4 : label ? 0 : 1 }}
      />
    </>
  );
}
