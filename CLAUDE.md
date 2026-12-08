# Ana Tatrishvili — Portfolio v3 « La forêt enchantée »

> **Direction update (v4, chosen by Ana):** the 3D night forest + 3D girl were replaced by a **2D neon
> game map** (level-select style): a glowing path down the page, one floating island per level, her
> own avatar (`public/images/ana-avatar.svg`) as the player pin, star trails from her isometric map
> « L'Âme Flottante ». Design: Figma file "Waving girl", page **"v4 — Carte de jeu (level map)"**.
> Code: `src/pages/MapPage.tsx`, `src/map/*` (data in `world.ts`, drawings in `art.tsx`). The 3D code
> in `src/three/` is no longer used by any page; its `.glb` models + Draco decoder and the 37 MB
> Bubble & Glow PDF were moved to **`assets-hors-site/`** (not deployed — see its README).
> **Keep the site light:** first visit ≈ 350 KB; new images go through WebP (quality ~78), lazy-loaded.
> Sections below that describe the 3D forest are outdated where they conflict with this.
>
> **v4.4 / v4.5 (current):** **5 levels** — Départ, À propos, Compétences, Projets, Contact (no "3D & jeux").
> Desktop map = Ana's Figma frame **"v4.4 · Contact — niveau verrouillé"** (page "v4 — Carte de jeu"):
> her art is exported as WebP in `public/map/` (positions in `src/map/world.ts`, same world units as Figma,
> 1440 × 4640). Projects = round **medallions** (her drawings, `MEDALLIONS` in `world.ts`) with rest / hover /
> click states (`src/map/Medallions.tsx`). Contact = purple **locked cave**: the padlock opens when the
> Formspree form is sent (`ana:unlocked` event). Page **"v4.5 — Mobile · Projets · 404"** holds the mobile
> wireframe (coded in `MobileMap.tsx`), the medallion states, the **case-study layout (coded in
> `src/pages/CaseStudyPage.tsx`, glass style; texts = `story` in `src/data/projects.ts`; screenshots missing for 4 projects)** and the 404 page (coded in `src/pages/NotFoundPage.tsx`).
> To re-export art from Figma: render each piece in the plugin (`exportAsync` PNG) into an image fill, then
> download the *raw images* (server-side frame exports lose transparency and miss "vectorized" art).
>
> **v4.7 (current, coded):** design = Figma page "v4.6 — Cartes dessinées", frame **"v4.7 · Cartes bulles en
> verre 3 — nouvelle carte Départ"**. Blue portal island + « Île des correspondances » (contact) replace the
> old portal and the locked cave. Cards = **transparent glass bubbles** (no ink outlines, no emojis).
> Content comes from **Ana's CV** (stage 16 semaines dès avril 2027, full-stack / DevOps — NOT "alternance 2026").
> Skills = Ana's round CV logos in `public/skills/` (+ round SVGs for Linux, Apache, Angular, Blender, Ai, Ae, Pr).
> CV PDF for « Mon CV »: `public/cv/CV-Ana-Tatrishvili.pdf`. Intro: the portal vortex = Ana’s 12 frames « Portail v2 — 01…12 »
> (`public/map/portalFrames.webp`, played by `PortalVortex` in `src/map/art.tsx`) spins and drops Ana on her tile (`src/map/intro.ts`). **Mode rapide was removed** (Ana's
> decision): no `/rapide` route, no HUD button — ignore the Mode rapide parts of §2, §6 and §11 below.
>
> **v4.9 (current, coded):** case study = Figma page "v4.8 — Étude de cas · wireframes", frames **"Final2"** (desktop) and
> **"Final2 · mobile (390)"** (Ana's validated design). Coded in `src/pages/CaseStudyPage.tsx` (path + 5 checkpoints =
> the map's hexagon tiles; Ana walks from tile to tile on desktop; HUD shows « Étape x / 5 »). Texts (5 steps, FR/EN) in
> `src/data/caseStudies.ts`, styles = `csx-*` in `src/map/map.css`, Ana's decorations exported to `public/cs/`.
>
> **Read this file first in every new session.** It is the single source of truth for the redesign.
> It replaces the old cream / pink "sticker" design described in `AGENTS.md`. Update `AGENTS.md`
> to point here once the redesign starts.

---

## 1. Who & why

- **Owner:** Ana Tatrishvili. BUT MMI student at the IUT de Troyes, originally from Georgia.
  Web developer + 3D + UI designer. Plays solo guitar.
- **Goal:** get an **alternance (work-study) for 2026** and freelance clients.
- **Audience:**
  1. Recruiters and tech leads who skim in about 30 seconds and want projects, stack and contact info fast.
  2. Clients who want to be impressed and remember her.
- **Message:** *"I design AND code immersive interfaces — and this site is the proof."*
  The portfolio itself must show her Three.js, Blender and game-dev skills.
- **Languages:** French by default, English through a toggle. Every visible string exists in both.
- **Real contact info only. Never invent facts, stats or links.**
  - Email: `anatatrishvili78@gmail.com`
  - GitHub: `https://github.com/tatrishvili`
  - Contact form: Formspree `https://formspree.io/f/mzzeogoe`
  - LinkedIn: ask Ana before adding one.

---

## 2. The concept

A **game-like, interactive 3D night forest**. Scrolling moves the camera along a glowing path. Ana's
3D character walks ahead of the visitor. Each clearing on the path is a **level**, and each level is
one section of the portfolio.

| # | Level | 3D centrepiece | Content shown (HTML card over the 3D) |
|---|---|---|---|
| 0 | **Départ** | Girl waves; fireflies wake up | Name, role, "Disponible · alternance 2026", 2 CTAs, scroll hint |
| 1 | **À propos** | Cabin in a hollow tree; its window lights up on arrival | Short bio, real photo (polaroid), "Télécharger mon CV" |
| 2 | **Compétences** | Glowing mushrooms, one per skill, coloured by family | Hover a mushroom → it glows, bounces and shows "used in: project X, Y" |
| 3 | **Projets** | Lantern portals, one per project, with a screenshot inside | Hover → preview card. Click → camera flies in → case-study page |
| 4 | **3D & jeux** | Floating island (Sugar Sphere ball, BD tree, mini Salle H005) | Text + "Jouer à Sugar Sphere" button (WebGL build loads only on click) |
| 5 | **Contact (final)** | Campfire, girl sitting and waving goodbye, mailbox | Form (name, email, message) + email/GitHub. Sending → mailbox flag rises, girl jumps |

Always visible (HUD):
- Logo "Ana." on the left
- **Mini-map** of the 6 levels in the middle: the current level glows, and you click to jump to a level
- On the right: sound toggle (off by default), FR/EN switch, **⚡ Mode rapide**

**⚡ Mode rapide** is a plain, fast HTML page with no WebGL. It shows the same content as a
classic list: intro, projects (cover + title + stack), skills, contact, CV. It is the default when
`prefers-reduced-motion` is on, on low-power or very small devices, and when WebGL fails. The
choice is remembered in localStorage. **A recruiter must reach the projects and the CV in one click.**

---

## 3. Visual style

**Mood:** a painterly storybook forest at night. Deep blues and violets, magical glowing elements,
soft mist, fireflies. Playful like a video-game level map, but clean and professional in the UI.

**Inspirations (Ana's references):**
1. An illustrated night forest: big twisted trees with carved wood-grain lines, drippy canopy
   hanging from the top, a glowing milky-blue pond with lily pads, pastel gumdrop-shaped stones
   (pink, lilac, ice blue), cattail reeds, fireflies, a starry sky with a crescent moon, and
   teal/green light beams through the trees.
2. A "magic plants" set of glowing, saturated fantasy mushrooms and flowers.
3. A game-dev portfolio where the page is a path of levels, with "LEVEL 01" signs, glowing caves,
   an adventure map of the process, and a backpack and lantern in the contact section.

**Rules**
- 3D look: stylised low-poly with hand-painted or gradient textures. Not photoreal.
- Glow comes from **emissive materials + bloom**, not from many real lights.
- UI floats on top of the 3D as **dark glass cards**: semi-transparent Deep Ocean Blue,
  `backdrop-filter: blur`, 1px Royal Blue border, rounded 20–28px.
- Generous spacing, short texts. Never put text directly over a busy 3D area without a card behind it.

---

## 4. Colour palette (exact values — use these, nothing else)

Define them as Tailwind v4 `@theme` tokens in `src/index.css`.

### Core

| Token | Name | Hex | Use |
|---|---|---|---|
| `--color-midnight` | Midnight Navy | `#020D29` | Main website background, sky, darkest 3D shadows |
| `--color-ocean` | Deep Ocean Blue | `#061D52` | Cards, sections, glass panels |
| `--color-royal` | Royal Blue | `#0F3075` | Buttons, interactive elements, card borders |
| `--color-electric` | Electric Blue | `#1265C5` | Primary accent (main buttons, active states, links) |
| `--color-sky` | Neon Sky Blue | `#42B8FF` | Headings accents, icons, glow effects, focus rings |
| `--color-ice` | Ice Blue | `#AFC3E0` | Paragraphs and secondary text |
| `--color-arctic` | Arctic White | `#F4F8FF` | Main headings and important text |

### Secondary accents (make sections and categories stand out)

| Token | Name | Hex | Suggested use |
|---|---|---|---|
| `--color-purple` | Mystic Purple | `#A855F7` | Level 1 (À propos), magic and mist, canopy |
| `--color-amber` | Golden Amber | `#FFB52E` | Fireflies, lanterns, "LEVEL 0X" badges, cabin window |
| `--color-emerald` | Emerald Green | `#35D978` | "Disponible" status dot, 3D & games skills, Level 4 |
| `--color-torch` | Torch Orange | `#FF7043` | Campfire, warm highlights, Contact level |
| `--color-pink` | Neon Pink | `#EC4899` | Design & video skills, gumdrop stones |
| `--color-cyan` | Cyan | `#00D4FF` | Dev skills, Projects level portals, pond glow |

**Skill families (mushrooms + tags):** Dev = Cyan · 3D & jeux = Emerald · Design & vidéo = Neon Pink.

**Accessibility:** body text is Ice Blue on Midnight/Ocean, headings Arctic White. Every text and
background pair must reach WCAG AA contrast (4.5:1). Never use an accent colour for long text.

---

## 5. Typography

To be confirmed by Ana. Proposed:
- **Display / titles:** a chunky, friendly, game-like font, e.g. **Baloo 2** or **Fredoka** (700–800).
- **Body / UI:** a clean, readable sans, e.g. **Nunito** or **Inter** (400–600).
- Self-host the fonts (`@fontsource/*`) instead of loading Google Fonts, for speed and GDPR.
- Scale: H1 `clamp(3rem, 7vw, 6rem)`, H2 `clamp(2rem, 4vw, 3.5rem)`, body 16–18px, line-height 1.55.
- Small labels such as "LEVEL 01": uppercase, letter-spacing about 0.12em, Golden Amber.

---

## 6. UI components to build

- **HUD / top bar**: logo, mini-map (6 stops linked by a path line, done stops in amber, the
  current one glowing), sound, FR/EN, Mode rapide.
- **Level card**: amber "LEVEL 0X" badge, title, 1–3 lines of text, optional button. It slides
  and fades in when the camera reaches the level.
- **Buttons**: primary (Electric Blue fill, Arctic text, Neon Sky glow on hover), secondary
  (transparent, Royal Blue border), all rounded-full. Every button needs a visible
  keyboard focus ring in Neon Sky.
- **Project preview card** (hover over a portal): cover image, title, stack tags, "Ouvrir l'étude de cas →".
- **Skill tooltip** (hover over a mushroom): skill name + "Utilisé dans : …".
- **Tags/chips**, **form fields** (Ocean background, Royal border, Neon Sky focus).
- **Loader**: "La forêt se réveille… XX %" with the real progress from drei `useProgress`,
  and an offer to switch to Mode rapide if loading takes more than about 4 s.
- **Case-study page** (`/projets/:slug`, real URL, shareable): hero cover, meta (rôle, durée,
  équipe, liens), then *Problème → Démarche → Résultat → Ce que j'ai appris*, a gallery and
  "Projet suivant →". Same dark style, simple 3D or none.

---

## 7. Projects (keep this exact selection and order unless Ana says otherwise)

| Slug | Title | Type | Stack | Live link |
|---|---|---|---|---|
| `eco-carbone` | Eco Carbone | Full-stack web app (carbon tracking, gamified XP & badges) | Vue.js 3, Symfony, MariaDB, SCSS, Chart.js, JWT | https://sae401.mmi24g15.mmi-troyes.fr/ |
| `sae301` | Réservation de services | Web platform (catalogue, booking, contact) | Symfony, Twig, JavaScript, SCSS, Doctrine/SQL, Git | https://sae301.mmi24g15.mmi-troyes.fr/ |
| `sugar-sphere` | Sugar Sphere | Unity game (platformer + online leaderboard) | Unity, C#, Blender, Figma, API/SQL | https://mmi24g15.mmi-troyes.fr/sugar_sphere/ |
| `sae402` | Bande dessinée 3D | Interactive 3D comic (a tree through 4 seasons) | Three.js, JavaScript, Blender, Draco | https://sae402.mmi24g15.mmi-troyes.fr/ |
| `h005` | Salle H005 | Low-poly 3D room + virtual guide | Three.js, Blender, Vizcom, GLB | https://mmi24g15.mmi-troyes.fr/travaux/wr405d/ |
| `dataviz` | Dataviz SAE 303 | Open-data visualisation (women in French media), published on data.gouv.fr | JavaScript, JSON, Apache, GitHub | https://sae303.mmi24g15.mmi-troyes.fr/ · https://www.data.gouv.fr/reuses/representation-des-femmes-dans-les-medias-francais |
| `utopia` | UTOPIA Cinema | Visual identity (logo, charte, pictos, mockups, SVG animation) | Illustrator, Photoshop | — |
| `graphics` | Créations graphiques | Graphic design pieces (arcade stickers, Photoshop action, isometric map) | Photoshop, Illustrator, Blender | — |
| `bubble-glow` | Bubble & Glow | UI mockup (home page) | Figma, UI/UX, a11y | — |

Existing data lives in `src/data/projects.ts` (bilingual). Reuse it; don't rewrite the texts
without asking.

**Media per project:** 1 cover image + 2–3 screenshots, WebP, about 1600px wide, under 200 KB each.
Short videos (MP4/WebM, under 10 s, muted, looped) **only** for projects where motion is the point
(Sugar Sphere, maybe BD 3D or H005). Videos and the WebGL game load **only on hover or click**.
The 37 MB Bubble & Glow PDF must be exported as images and never loaded by default.

---

## 8. 3D assets

| Asset | Source | Notes |
|---|---|---|
| **Girl (main character)** | `C:\Users\etudiant\Documents\PortfolioAna_character.blend` → WSL path `/mnt/c/Users/etudiant/Documents/PortfolioAna_character.blend` | Ana's own model, based on her 2D drawing: long dark indigo hair, blunt bangs, big eyes with purple iris and winged lids, yellow top. Export to `public/models/girl.glb` |
| **Earlier 3D animation scene** | `/mnt/c/Users/etudiant/Documents/PortfolioAna.blend` | Ana's animation work; check what is reusable |
| **Forest environment** | in progress (made from Ana's reference image) | Layered: sky/backdrop → far trees → mid trees → pond & stones → foreground. Must contain camera-path points |
| Level props | to make | Cabin, mushrooms (9), portals (1 model ×9), floating island, campfire, mailbox |

**Character animations needed** (names exactly like this so the code can find them):
`Idle`, `Wave`, `Walk`, `Sit`, `Jump`. Nice to have: `LookAround`. Ask Ana if any are missing
before working around them.

**Export rules (Blender → glTF 2.0 .glb):** Y-up, apply transforms, include animations,
**Draco compression on**, textures as WebP/KTX2 at max 2048px (1024 for props),
emissive materials for everything that glows. Put files in `public/models/`, never import them into the JS bundle.

---

## 9. Tech stack & architecture

Start from the existing repo: `github.com/tatrishvili/character-waving-welcome-animation`.

- **Keep:** React 19, TypeScript, Vite 7, Tailwind CSS v4 (`@theme`), framer-motion,
  lucide-react, the i18n system (`src/i18n.tsx`, FR + EN, `en: typeof fr`), Formspree form.
- **Remove:** `vite-plugin-singlefile`. Assets must load as separate, cacheable files.
  Also remove the old cream/pink theme, the custom cursor and the sticker styles.
- **Add:** `three`, `@react-three/fiber`, `@react-three/drei` (`useGLTF`, `useAnimations`,
  `ScrollControls`, `useScroll`, `useProgress`, `Html`, `Sparkles`), `@react-three/postprocessing`
  (Bloom, Vignette), and `react-router` for `/` (forest), `/rapide` (Mode rapide) and `/projets/:slug`.
- **Camera:** a `CatmullRomCurve3` built from the camera-path points in the environment .glb.
  Scroll progress (0→1) maps to a position on the curve, and the camera looks slightly ahead.
  Each level = a scroll range. The HUD mini-map reads the current range.
- **Character:** follows the same curve a little ahead of the camera. `Walk` while scrolling,
  `Idle` when stopped, `Wave` on arrival at Départ and Contact, `Jump` after sending the form,
  head turns slightly toward the pointer, click = hi-five + sparkles.

### Performance budget (must hold on a mid-range laptop and a recent phone)
- First load of the 3D scene: **under 8 MB total**, with all models under 5 MB after Draco.
- About 60 fps desktop, 30+ fps mobile. Draw calls under about 150 (use instancing for trees,
  stones, mushrooms, fireflies).
- `dpr={[1, 1.75]}`; lower the quality automatically (drei `PerformanceMonitor`) when fps drops.
- Lazy-load the 3D canvas; show the HTML intro and loader first. Lighthouse target for Mode rapide: 90+.

### Accessibility & SEO
- All level content also exists as real HTML text (cards), so it is readable by screen readers and search engines.
- Keyboard: Tab through HUD, levels, projects and skills. Arrow keys move between levels.
- `prefers-reduced-motion` → Mode rapide, or the 3D without camera fly-throughs.
- Meta title/description in FR + EN, Open Graph image (forest + girl), favicon (girl head),
  `lang` attribute updated by the toggle.

---

## 10. Working rules for Claude

- **Work on a branch** (`forest-redesign`). **Never commit or push without Ana's OK.** She tests
  everything locally first with `npm run dev` (http://localhost:5173 in her Windows browser).
- Project lives in WSL: `~/character-waving-welcome-animation`. Windows files are under `/mnt/c/Users/etudiant/`.
- Before saying a task is done: `npx tsc --noEmit` passes, `npm run build` passes, and you've checked
  FR and EN, and that it runs in the browser.
- Ask before adding or removing projects, sections or features, or before inventing any text about Ana.
- Explain choices simply. Ana is a student and wants to understand and learn from the code.

---

## 11. Build order

1. ✅ **Setup:** branch, remove singlefile and the old theme, add the palette tokens and fonts, add R3F + drei + postprocessing + router.
2. ✅ **Character test page:** load `girl.glb`, play `Idle` and `Wave`, set up lighting and bloom. ✅ when she waves in the browser.
   Done in `src/three/Girl.tsx` (toon materials, Wave → Idle, blink, head/eyes follow the pointer, click = hi-five)
   and `src/three/Scene.tsx` (lights, glow ring, `Fireflies.tsx`, bloom + vignette). Old v2 sections in
   `src/sections/` are no longer routed; reuse their data for Mode rapide, then delete them (step 5).
   Blender rebuild scripts for both models: `tools/blender/`.
3. **Environment + scroll camera:** load the forest, build the camera curve, add the HUD mini-map.
4. **Levels 0 → 5** one at a time: the 3D props + level cards + interactions.
5. **Mode rapide** and the **case-study pages**.
6. **Polish:** sounds, loader, mobile, performance pass, accessibility pass, SEO/OG image.
7. **Deploy:** Vercel or Netlify, with a preview URL first, then Ana decides.

## 12. Still needed from Ana
- ✅ `public/models/girl.glb` (0.51 MB, Draco). Animations: `Idle`, `Wave`, `Walk`, `Sit`, `Jump`, `LookAround`.
  Morph targets on `Girl_Body`: `Blink`, `Smile`, `MouthOpen`, `Surprised`. Eye bones `LeftEye`/`RightEye`,
  tablet prop `Girl_Tablet` on `LeftHand`. Notes: `/mnt/c/Users/etudiant/Documents/PortfolioAna_character/README_character.md`.
- ✅ `public/models/forest.glb` (1.16 MB, Draco + WebP, first version). Root groups `Foreground`, `Midground`,
  `Background`, `Sky`, `FX`, `CameraPath`; camera points `CameraPath_00`…`CameraPath_13` at eye height;
  path starts at the origin and runs toward −Z. Notes: `/mnt/c/Users/etudiant/Documents/PortfolioAna_forest/README_forest.md`.
- FR/EN texts: draft in `docs/textes-fr-en.md`, waiting for Ana's review.
- For each project: a cover and 2–3 screenshots (plus an optional clip for Sugar Sphere).
- Her photo, her CV PDF, and the final FR/EN texts (tagline, bio, case-study lines).
- Font choice (see §5).
