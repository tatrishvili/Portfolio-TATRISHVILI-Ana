import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

type Heart = { id: number; dx: number; delay: number; rot: number };

type Props = {
  className?: string;
  autoGreet?: boolean;
  onBoop?: () => void;
  label?: string;
};

const SKIN = "#F7A398";
const HAIR = "#be9a5f";
const HAIR_DEEP = "#8F6838";
const PINK = "#F05AB4";
const PINK_DEEP = "#D83D9C";
const CHEEK = "#F27F78";
const DARK = "#181818";
const HAZEL_GREEN = "#586737";

/** One eye, drawn in local coords centered at (0,0) for clean blink scaling */
function Eye({
  clipId,
  mirrored,
  gx,
  gy,
}: {
  clipId: string;
  mirrored?: boolean;
  gx: MotionValue<number>;
  gy: MotionValue<number>;
}) {
  return (
    <>
      <ellipse cx="0" cy="0" rx="14.5" ry="16.5" fill="#fff" />
      <g clipPath={`url(#${clipId})`}>
        <motion.g style={{ x: gx, y: gy }}>
          <circle cx="0" cy="1" r="9" fill={HAZEL_GREEN} />
          <circle cx="0" cy="1" r="6.5" fill={DARK} />
          <circle cx="3" cy="-3" r="2.5" fill="#fff" />
          <circle cx="-3.5" cy="3.5" r="1.2" fill="#fff" opacity="0.8" />
        </motion.g>
      </g>
      <path
        d={
          mirrored
            ? "M -13.5 -2 C -9 -13 0 -17.5 10 -16.5 C 15 -16 18 -12 21 -10 C 18 -8 15 -4 13 -1 C 10 -12 0 -13.5 -13.5 -2 Z"
            : "M 13.5 -2 C 9 -13 0 -17.5 -10 -16.5 C -15 -16 -18 -12 -21 -10 C -18 -8 -15 -4 -13 -1 C -10 -12 0 -13.5 13.5 -2 Z"
        }
        fill={DARK}
      />
    </>
  );
}

export default function GirlCharacter({
  className = "",
  autoGreet = true,
  onBoop,
  label = "boop",
}: Props) {
  const uid = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const armRef = useRef<SVGGElement>(null);

  const [sparkling, setSparkling] = useState(false);
  const [waveKey, setWaveKey] = useState(0);
  const [blink, setBlink] = useState(false);
  const [laughing, setLaughing] = useState(false);
  const [hearts, setHearts] = useState<Heart[]>([]);

  /* ---------- gaze / body physics ---------- */
  const gazeX = useMotionValue(0);
  const gazeY = useMotionValue(0);
  const springCfg = { stiffness: 160, damping: 16, mass: 0.6 };
  const gx = useSpring(gazeX, springCfg);
  const gy = useSpring(gazeY, springCfg);
  const headRot = useTransform(gx, (v) => v * 0.85);
  const bodyShiftX = useTransform(gx, (v) => v * 0.4);
  const bodyShiftY = useTransform(gy, (v) => v * 0.35);
  const tracking = useRef(!autoGreet);

  /* pupils translate */
  const pupilX = gx;
  const pupilY = useTransform(gy, (v) => v * 0.8);

  /* head rotation around neck */
  useMotionValueEvent(headRot, "change", (v) => {
    headRef.current?.setAttribute("transform", `rotate(${v} 150 208)`);
  });

  /* arm rotation & scale */
  const armRot = useMotionValue(0);
  const armScale = useMotionValue(autoGreet ? 0.01 : 1);
  const setArmTransform = useCallback(() => {
    armRef.current?.setAttribute(
      "transform",
      `rotate(${armRot.get()}) scale(${armScale.get()})`
    );
  }, [armRot, armScale]);
  useMotionValueEvent(armRot, "change", setArmTransform);
  useMotionValueEvent(armScale, "change", setArmTransform);
  useEffect(() => {
    setArmTransform();
  }, [setArmTransform]);

  /* ---------- pointer tracking ---------- */
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!tracking.current || !svgRef.current) return;
      const r = svgRef.current.getBoundingClientRect();
      const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const ny = (e.clientY - (r.top + r.height * 0.4)) / (r.height / 2);
      gazeX.set(Math.max(-1, Math.min(1, nx)) * 6);
      gazeY.set(Math.max(-1, Math.min(1, ny)) * 4.5);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [gazeX, gazeY]);

  /* ---------- intro sequence ---------- */
  const triggerWave = useCallback(() => setWaveKey((k) => k + 1), []);

  useEffect(() => {
    if (!autoGreet) return;
    gazeX.set(5.5);
    gazeY.set(4.5);
    const t1 = setTimeout(() => setSparkling(true), 1000);
    const t2 = setTimeout(() => {
      animate(armScale, 1, { type: "spring", stiffness: 340, damping: 15 });
      gazeX.set(-2);
      gazeY.set(-2);
      tracking.current = true;
    }, 1250);
    const t3 = setTimeout(() => setSparkling(false), 1900);
    const t4 = setTimeout(() => triggerWave(), 1600);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, [autoGreet, gazeX, gazeY, armScale, triggerWave]);

  /* Waving motion */
  useEffect(() => {
    if (waveKey === 0) return;
    const controls = animate(armRot, [0, 17, -11, 15, -9, 11, 0], {
      duration: 1.7,
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [waveKey, armRot]);

  /* Idle waves */
  useEffect(() => {
    let alive = true;
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      t = setTimeout(() => {
        if (alive && !document.hidden) triggerWave();
        if (alive) loop();
      }, 9500 + Math.random() * 5000);
    };
    const first = setTimeout(loop, 7000);
    return () => {
      alive = false;
      clearTimeout(first);
      clearTimeout(t);
    };
  }, [triggerWave]);

  /* Blinking */
  useEffect(() => {
    let alive = true;
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      t = setTimeout(() => {
        if (!alive) return;
        setBlink(true);
        setTimeout(() => alive && setBlink(false), 150);
        loop();
      }, 2400 + Math.random() * 2600);
    };
    loop();
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, []);

  /* Boop event */
  const boop = useCallback(() => {
    setLaughing(true);
    triggerWave();
    const batch: Heart[] = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      dx: (i - 2) * 26 + (Math.random() * 14 - 7),
      delay: i * 0.07,
      rot: Math.random() * 40 - 20,
    }));
    setHearts((h) => [...h, ...batch]);
    setTimeout(() => setHearts((h) => h.filter((x) => !batch.includes(x))), 1500);
    setTimeout(() => setLaughing(false), 1150);
    if (navigator.vibrate) navigator.vibrate(12);
    onBoop?.();
  }, [onBoop, triggerWave]);

  const eyeScale = blink ? 0.07 : laughing ? 0.75 : 1;

  return (
    <div
      className={`relative select-none ${className}`}
      role="button"
      tabIndex={0}
      aria-label="Welcome mascot — click for a high-five"
      data-cursor={label}
      onClick={boop}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && boop()}
    >
      <div className="animate-bob will-change-transform">
        <motion.div
          initial={autoGreet ? { opacity: 0, y: 90, scale: 0.9 } : false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 130, damping: 15 }}
        >
          <svg
            ref={svgRef}
            viewBox="0 0 300 300"
            className="h-auto w-full overflow-visible"
            role="img"
          >
            <defs>
              <clipPath id={`tee-${uid}`}>
                <path d="M150 192 C106 192 80 210 77 246 L76 298 L224 298 L223 246 C220 210 194 192 150 192 Z" />
              </clipPath>
              <clipPath id={`eyeL-${uid}`}>
                <ellipse cx="0" cy="0" rx="14.5" ry="16.5" />
              </clipPath>
              <clipPath id={`eyeR-${uid}`}>
                <ellipse cx="0" cy="0" rx="14.5" ry="16.5" />
              </clipPath>
            </defs>

            <motion.g style={{ x: bodyShiftX, y: bodyShiftY }}>
              {/* ============ BACK HAIR ============ */}
              <path
                d="M78 220 C68 180 66 130 76 92 C86 38 112 18 150 18 C188 18 216 38 224 92 C234 130 232 180 222 220 C206 226 194 222 180 224 C162 226 150 223 138 226 C124 223 110 226 94 222 Z"
                fill={HAIR}
              />

              {/* ============ LEFT RESTING ARM (Rendered behind body) ============ */}
              <g>
                <path
                  d="M 88 220 L 76 265"
                  stroke={SKIN}
                  strokeWidth="15"
                  strokeLinecap="round"
                />
                <circle cx="75" cy="272" r="9" fill={SKIN} />
              </g>

              {/* ============ BODY / TORSO ============ */}
              <g>
                <rect x="138" y="158" width="24" height="76" rx="10" fill={SKIN} />

                {/* Pink Tee */}
                <path
                  d="M150 192 C106 192 80 210 77 246 L76 298 L224 298 L223 246 C220 210 194 192 150 192 Z"
                  fill={PINK}
                />
                <g clipPath={`url(#tee-${uid})`}>
                  <rect x="70" y="266" width="160" height="7" fill={PINK_DEEP} opacity="0.85" />
                  <rect x="70" y="280" width="160" height="7" fill={PINK_DEEP} opacity="0.85" />
                </g>
                <path
                  d="M127 197 Q150 212 173 197"
                  stroke={PINK_DEEP}
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M84 200 Q102 194 108 208 L102 228 Q86 224 81 211 Z"
                  fill={PINK}
                />
              </g>

              {/* ============ WAVING ARM ============ */}
              <g transform="translate(206 240)">
                <g ref={armRef} transform="scale(0.01)">
                  <path d="M0 0 L13 -21" stroke={PINK} strokeWidth="27" strokeLinecap="round" />
                  <path
                    d="M10 -18 Q22 -36 30 -54"
                    stroke={SKIN}
                    strokeWidth="19"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle cx="35" cy="-64" r="13.5" fill={SKIN} />
                  <circle cx="25" cy="-74" r="5.5" fill={SKIN} />
                  <circle cx="34" cy="-79" r="5.5" fill={SKIN} />
                  <circle cx="43" cy="-76" r="5.5" fill={SKIN} />
                  <ellipse cx="21" cy="-60" rx="5.5" ry="8.5" fill={SKIN} transform="rotate(-25 21 -60)" />
                </g>
              </g>

              {/* ============ HEAD & FRONT HAIR ============ */}
              <g ref={headRef}>
                <ellipse cx="93" cy="126" rx="7" ry="10" fill={SKIN} />
                <ellipse cx="207" cy="126" rx="7" ry="10" fill={SKIN} />
                <ellipse cx="150" cy="112" rx="58" ry="54" fill={SKIN} />

                {/* Soft Cheeks */}
                <motion.circle
                  cx="118" cy="150" r="10" fill={CHEEK} opacity="0.45"
                  style={{ originX: 0.5, originY: 0.5 }}
                  animate={{ scale: laughing ? 1.35 : 1 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.circle
                  cx="182" cy="150" r="10" fill={CHEEK} opacity="0.45"
                  style={{ originX: 0.5, originY: 0.5 }}
                  animate={{ scale: laughing ? 1.35 : 1 }}
                  transition={{ duration: 0.2 }}
                />

                {/* Eyes */}
                {[
                  { tx: 122, clip: `eyeL-${uid}`, mirrored: false },
                  { tx: 178, clip: `eyeR-${uid}`, mirrored: true },
                ].map(({ tx, clip, mirrored }) => (
                  <g key={tx} transform={`translate(${tx} 120)`}>
                    <motion.g
                      animate={{ scaleY: eyeScale }}
                      transition={{ duration: 0.13, ease: "easeInOut" }}
                      style={{ originX: 0.5, originY: 0.5 }}
                    >
                      <Eye clipId={clip} mirrored={mirrored} gx={pupilX} gy={pupilY} />
                    </motion.g>
                  </g>
                ))}

                {/* Eyebrows */}
                <path d="M107 92 Q122 87 137 93" stroke={HAIR_DEEP} strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M163 93 Q178 87 193 92" stroke={HAIR_DEEP} strokeWidth="3" strokeLinecap="round" fill="none" />
                <circle cx="150" cy="141" r="2.4" fill={SKIN} />

                {/* Mouth */}
                <motion.path
                  d="M138 158 Q150 166 162 158"
                  stroke="#DE677D"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                  animate={{ opacity: laughing ? 0 : 1 }}
                />
                <motion.g
                  style={{ originX: 0.5, originY: 0.3 }}
                  animate={{ opacity: laughing ? 1 : 0, scale: laughing ? 1 : 0.5 }}
                  transition={{ duration: 0.18 }}
                >
                  <path d="M136 156 Q150 188 164 156 Q150 168 136 156 Z" fill="#6A101C" />
                  <ellipse cx="150" cy="171" rx="6.5" ry="4" fill="#EB6373" />
                </motion.g>

                {/* Front Hair Strands */}
                <path
                  d="M96 102 C82 120 78 175 79 235 L114 235 C111 185 112 130 116 100 Z"
                  fill={HAIR}
                />
                <path
                  d="M204 102 C216 118 220 165 219 220 L188 220 C189 175 188 128 184 100 Z"
                  fill={HAIR}
                />

                {/* Straight Cut Bangs */}
                <path
                  d="M 94 106 C 92 54 112 30 150 30 C 188 30 208 54 206 106 L 180 106 L 178 95 L 176 106 L 158 106 L 156 94 L 154 106 L 138 106 L 136 94 L 134 106 L 118 106 L 116 95 L 114 106 Z"
                  fill={HAIR}
                />
              </g>

              {/* ============ SPARKLES ============ */}
              <AnimatePresence>
                {sparkling && (
                  <g>
                    {[0, 60, 120, 180, 240, 300].map((a, i) => {
                      const rad = (a * Math.PI) / 180;
                      const x = 240 + Math.cos(rad) * 26;
                      const y = 168 + Math.sin(rad) * 26;
                      return (
                        <motion.path
                          key={a}
                          d="M0 -9 L2.5 -2.5 L9 0 L2.5 2.5 L0 9 L-2.5 2.5 L-9 0 L-2.5 -2.5 Z"
                          fill={i % 2 ? PINK : "#FFC63F"}
                          initial={{ x: 240, y: 168, scale: 0, opacity: 1 }}
                          animate={{ x, y, scale: [0, 1.15, 0.2], opacity: [1, 1, 0], rotate: 90 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.7, delay: 0.1 + i * 0.05 }}
                        />
                      );
                    })}
                  </g>
                )}
              </AnimatePresence>

              {/* ============ HEARTS ============ */}
              {hearts.map((h) => (
                <motion.g
                  key={h.id}
                  initial={{ x: 238, y: 148, scale: 0, opacity: 0 }}
                  animate={{
                    x: 238 + h.dx,
                    y: [148, 92, 46],
                    scale: [0, 1.1, 0.7],
                    opacity: [0, 1, 0],
                    rotate: h.rot,
                  }}
                  transition={{ duration: 1.15, delay: h.delay, ease: "easeOut" }}
                >
                  <path
                    d="M0 3 C0 1 -2 -2.6 -4.8 -2.6 C-7.4 -2.6 -8.6 -0.4 -8.6 1.4 C-8.6 4 -4 7.4 0 10 C4 7.4 8.6 4 8.6 1.4 C8.6 -0.4 7.4 -2.6 4.8 -2.6 C2 -2.6 0 1 0 3 Z"
                    fill={h.id % 2 ? PINK : "#FF7AAE"}
                    stroke={DARK}
                    strokeWidth="1.4"
                  />
                </motion.g>
              ))}
            </motion.g>
          </svg>
        </motion.div>
      </div>
    </div>
  );
}