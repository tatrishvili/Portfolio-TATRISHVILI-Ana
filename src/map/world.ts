/**
 * The level map, as data. Every number is a position in "world units" taken from Ana's
 * Figma frame "v4.7 · Cartes bulles en verre 3" (1440 × 4640). The page scales this world
 * to the screen width, so 1 world unit ≈ 1 px on a 1440 px wide screen.
 *
 * The drawings themselves are Ana's art, exported from Figma as WebP into /public/map.
 */
export const WORLD = { w: 1440, h: 4640 };

export type ZoneKey = "start" | "about" | "skills" | "projects" | "contact";

/** Level order = scroll order. */
export const LEVELS: ZoneKey[] = ["start", "about", "skills", "projects", "contact"];

/** Accent colour of each level (card glow, badge, title highlight, XP bar). */
export const ZONES: Record<ZoneKey, { c: string }> = {
  start: { c: "#F369D5" },
  about: { c: "#F369D5" },
  skills: { c: "#A855F7" },
  projects: { c: "#42B8FF" },
  contact: { c: "#C52EFF" },
};

type Pt = [number, number];

/** Smooth curve through points (Catmull-Rom converted to cubic Bézier) as an SVG path "d". */
export function curve(pts: Pt[]) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, pts.length - 1)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

/** Moves an absolute "M … C …" path by (dx, dy) — Figma gives each path relative to its own box. */
function shift(d: string, dx: number, dy: number) {
  let i = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (n) => ((i++ % 2 === 0 ? +n + dx : +n + dy)).toFixed(1));
}

/** The glowing path, in 3 pieces (copied from the Figma vectors). from/to = colour at top/bottom. */
export const PATHS: { d: string; from: string; to: string; y1: number; y2: number }[] = [
  {
    d: shift("M 336.96 0 C 310.26 26.7 231.96 103.3 176.96 160 C 121.96 216.7 28.66 270 6.96 340 C -14.74 410 18.66 510 46.96 580 C 75.26 650 155.26 730 176.96 760", 423, 800),
    from: "#00D4FF", to: "#00D4FF", y1: 800, y2: 1560,
  },
  {
    d: shift("M 0 0 C 43.3 23.3 183.3 83.3 260 140 C 336.7 196.7 430 263.3 460 340 C 490 416.7 453.3 513.3 440 600 C 426.7 686.7 390 816.7 380 860", 600, 1560),
    from: "#A855F7", to: "#A855F7", y1: 1560, y2: 2420,
  },
  {
    d: shift("M 567.66 0 C 520.96 30 380.96 120 287.66 180 C 194.36 240 37.66 300 7.66 360 C -22.34 420 40.96 493.3 107.66 540 C 174.36 586.7 314.36 596.7 407.66 640 C 500.96 683.3 654.36 740 667.66 800 C 680.96 860 560.96 943.3 487.66 1000 C 414.36 1056.7 260.96 1090 227.66 1140 C 194.36 1190 279.36 1240 287.66 1300 C 295.96 1360 274.36 1428.3 277.66 1500 C 280.96 1571.7 302.66 1691.7 307.66 1730", 412, 2380),
    from: "#42B8FF", to: "#A855F7", y1: 3310, y2: 3910,
  },
];

/** All pieces joined — Ana's pin walks along this line while you scroll. */
export const FULL_PATH = PATHS.map((p) => p.d).join(" ");
/** Where the path starts (Ana's starting tile) and ends (the contact tile). */
export const PATH_START: Pt = [760, 800];
/** Control point of Ana's drop out of the portal (one smooth curve, see Figma « Ana — chute »). */
export const DROP_CTRL: Pt = [880, 380];
export const PATH_END_Y = 4110;

/** One piece of Ana's art: file in /public/map, top-left corner and size in world units. */
export type Art = { src: string; x: number; y: number; w: number; h: number };
const art = (src: string, x: number, y: number, w: number, h: number): Art => ({ src, x, y, w, h });

export const ART = {
  // Ana's portal island with an EMPTY opening — her animated vortex (PortalVortex) plays inside it
  portalBase: art("portalBase", 700, 200, 601, 636),
  aboutIsland: art("aboutIsland", 49, 854, 584, 675),
  flower: art("flower", 1178, 1041, 129, 102),
  prop: art("prop", 576, 1357, 86, 110),
  grotto: art("grotto", 730, 2220, 560, 280),
  book: art("book", 659, 2068, 636, 476),
  contactIsland: art("contactIsland", 730, 3690, 650, 632),
  flag: art("flag", 616, 1468, 56, 64),
};

/** The portal: its box (same as portalBase), the eye of the swirl (Ana comes out of there at the
 *  start) and `open` = the box of the opening, where Ana's 12 vortex frames are drawn. */
export const PORTAL = { x: 700, y: 200, w: 601, h: 636, cx: 1052, cy: 446, open: { x: 954, y: 312, w: 197, h: 265 } };

/** Hexagon tiles where each level starts on the path. */
export const TILES: { level: number; a: Art }[] = [
  { level: 0, a: art("tile0", 680, 744, 160, 126) },
  { level: 1, a: art("tile1", 520, 1504, 160, 126) },
  { level: 2, a: art("tile2", 900, 2364, 160, 126) },
  { level: 4, a: art("tileC", 640, 4089, 160, 126) },
];

/** Project medallions (Ana's round drawings), newest first: 01 → 07 along the path.
 *  The 7 spots are spread evenly along the projects path (every ~278 world units of path,
 *  measured on the curve), so no medallion is squeezed against another one or the contact island.
 *  Each spot = the medallion's CENTRE + the side of its name tag (the free side, away from the
 *  neighbours and the « Mes projets » card).
 *  01 (Student Assistant) is Ana's Edna drawing, exported from the Figma frame "example-EDT-final". */
export const MEDALLION_SIZE = 144;
const SPOTS: { cx: number; cy: number; side: "left" | "right" }[] = [
  { cx: 569, cy: 2632, side: "right" },
  { cx: 428, cy: 2826, side: "left" },
  { cx: 656, cy: 2970, side: "left" },
  { cx: 918, cy: 3064, side: "right" },
  { cx: 1054, cy: 3247, side: "right" },
  { cx: 836, cy: 3417, side: "right" },
  { cx: 639, cy: 3572, side: "left" },
];
const TAG_GAP = 16;
export const MEDALLIONS: { id: string; img: string | null; x: number; y: number; label: Pt; labelSide: "left" | "right" }[] = [
  { id: "student-assistant", img: "med7" },
  { id: "eco-carbone", img: "med1" },
  { id: "sae301", img: "med2" },
  { id: "sugar-sphere", img: "med3" },
  { id: "sae402", img: "med4" },
  { id: "h005", img: "med5" },
  { id: "dataviz", img: "med6" },
].map((m, i) => {
  const { cx, cy, side } = SPOTS[i];
  const r = MEDALLION_SIZE / 2;
  // label = the point where the tag touches the medallion side, vertically centred (see .tag-left / .tag-right)
  return { ...m, x: cx - r, y: cy - r, label: [side === "left" ? cx - r - TAG_GAP : cx + r + TAG_GAP, cy] as Pt, labelSide: side };
});

/** Where each level's glass card sits (top-left corner + width). */
export const CARDS: Record<number, { x: number; y: number; w: number }> = {
  0: { x: 98, y: 229, w: 600 },
  1: { x: 780, y: 1150, w: 600 },
  2: { x: 69, y: 1869, w: 611 },
  3: { x: 988, y: 2560, w: 380 },
  4: { x: 67, y: 3739, w: 540 },
};

/** Speech bubble next to the portal (top-left corner). */
export const BUBBLE: Pt = [744, 149];

/** Soft coloured light behind each zone: centre, radius, colour, strength. */
export const GLOWS: { cx: number; cy: number; r: number; c: string; o: number }[] = [
  { cx: 960, cy: 420, r: 480, c: "#00D4FF", o: 0.3 },
  { cx: 330, cy: 1380, r: 480, c: "#A855F7", o: 0.3 },
  { cx: 1000, cy: 2180, r: 480, c: "#35D978", o: 0.24 },
  { cx: 720, cy: 3000, r: 560, c: "#42B8FF", o: 0.18 },
  { cx: 1020, cy: 3864, r: 480, c: "#A855F7", o: 0.32 },
];

/** Ana's hand-drawn asteroids (public/cs/asteroid.webp) on the edges of the map:
 *  centre x, y, width (world units), tilt in degrees, mirrored. */
export const ASTEROIDS: [number, number, number, number, boolean][] = [
  // only in the empty spaces between the cards and islands (so none hides behind a card)
  [1385, 520, 150, 18, true], [1250, 1820, 190, -8, false], [170, 3260, 210, 6, false], [1180, 4450, 170, -6, false],
];
/** Ana's purple stars: centre x, y, width (world units), which drawing (sparkle = flat, crystal = shiny). */
export const PURPLE_STARS: [number, number, number, "sparkle" | "crystal"][] = [
  [560, 120, 30, "crystal"], [1340, 880, 28, "sparkle"], [1400, 1700, 26, "crystal"], [1060, 1720, 24, "sparkle"],
  [300, 2520, 24, "crystal"], [1410, 2560, 30, "sparkle"], [1300, 3260, 28, "crystal"], [330, 3480, 30, "sparkle"],
  [60, 3600, 24, "crystal"], [1010, 4420, 26, "sparkle"], [560, 4470, 22, "crystal"],
];
/** Glowing eyes in the dark (x, y). */
export const EYES: Pt[] = [[1330, 300], [120, 980], [1250, 1560], [90, 2400], [1360, 3120], [200, 3500], [80, 4200], [700, 1880]];
/** Ana's sparkle stars (from « L'Âme Flottante »): centre x, y, scale (incl. the little ones on the cards). */
export const STARS: [number, number, number][] = [
  [530, 1080, 0.93], [948, 1848, 0.84], [636, 2716, 0.73], [966, 4126, 0.73], [194, 104, 0.64], [1336, 716, 0.73], [72, 1272, 0.52], [1394, 2004, 0.64], [54, 3164, 0.64], [351, 4386, 0.64], [1342, 4502, 0.52],
  [684, 198, 0.66], [78, 781, 0.48], [1376, 1148, 0.66], [770, 1504, 0.48], [646, 1928, 0.66], [80, 2415, 0.48], [1377, 2598, 0.66], [979, 2903, 0.48], [636, 3758, 0.66], [60, 4417, 0.48],
];

/** A position in world units → a CSS percentage of the world box. */
export const px = (x: number) => `${((x / WORLD.w) * 100).toFixed(4)}%`;
export const py = (y: number) => `${((y / WORLD.h) * 100).toFixed(4)}%`;
