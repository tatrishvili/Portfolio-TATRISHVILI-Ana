# AGENTS.md — Portfolio Ana Tatrishvili (workflow & context)

> **⚠️ Redesign in progress (branch `forest-redesign`): read `CLAUDE.md` first.** It replaces the
> cream/pink sticker design described below. This file is kept as the history of the v2 site.


Read this first when starting a new chat about this project.

## 1. What this is

Personal single-page portfolio of **Ana Tatrishvili**, BUT MMI student at IUT Troyes,
targeting an **alternance / stage in web development** (France). Bilingual **FR (default) / EN**
with a toggle in the navbar. Tone: **professional but light** ("pro mais léger").

- Owner speaks FR/EN, adds her own photos later (no code changes needed for that).
- All template placeholder copy (persona "Hana/Kiki", fake stats "40+ projects", LinkedIn, dribbble…)
  was **removed** — never reintroduce invented info.
- Real contact: `anatatrishvili78@gmail.com`, GitHub `https://github.com/tatrishvili` (no LinkedIn),
  contact form via Formspree `https://formspree.io/f/mzzeogoe`.

## 2. Stack & commands

React 19 + TypeScript + Vite 7 + Tailwind **v4** (`@theme` in `src/index.css`), framer-motion,
lucide-react. Build uses **vite-plugin-singlefile** → everything inlines into one `dist/index.html`.

```bash
npm run dev        # dev server
npm run build      # production build (dist/)
npm run preview    # serve dist/ (port 4173)
npm run images     # convert images listed in scripts/optimize-images.mjs -> WebP
npx tsc --noEmit   # typecheck (there is NO lint script — always run this before finishing)
```

## 3. File map

| File | Role |
|---|---|
| `src/i18n.tsx` | **All UI copy**, FR + EN dictionaries + `LangProvider`/`useI18n()`. `en: typeof fr` forces both dicts to stay structurally identical. Persists in `localStorage["portfolio-lang"]`, sets `<html lang>`. |
| `src/data/projects.ts` | **All project data** (9 projects): title, `tag`, card `desc`, optional `longDesc` (shown in modal), optional `date`, `bg`/`rotate` (card styling), lucide `icon`, `tech[]`, `links[]`, `shots[]`. |
| `src/components/ProjectModal.tsx` | Project popup (framer-motion). Gallery + arrows + thumbnails (←/→ keys), tech chips, link buttons, ESC/overlay close, scroll-lock. `SmartImg` handles **drop-in photos**. |
| `src/sections/Work.tsx` | The 9 project cards (grid, 2 cols), click opens modal. |
| `src/sections/Hero.tsx` | Hero: headline, badge, facts, mascot stage, circular spinning sticker (`CircularSticker`), speech bubble. |
| `src/sections/About.tsx` | About: mascot polaroid + skills chips (2 groups: Development / Design). |
| `src/sections/Footer.tsx` | Contact band: Formspree form + mailto + GitHub (inline SVG — lucide has **no brand icons**). |
| `src/components/Nav.tsx` | Fixed pill nav + **FR/EN toggle** + CTA. |
| `src/components/Marquee.tsx` | Scrolling skills band (bilingual). |
| `src/components/GirlCharacter.tsx` | SVG mascot (boop / high-five easter egg, localStorage counter). |
| `scripts/optimize-images.mjs` | sharp → WebP ≤1600px q80 into `src/images/optimized/` (edit the `FILES` list to add images). |
| `public/photos/` | **Drop-in photo slots** (see §5) + `LISEZMOI.txt` (exact filenames for the owner). |
| `public/Gabarit_Bubble_and_Glow.pdf` | 37 MB mockup, served as external file (never import it in code). |

## 4. Design system (do not break)

Tokens in `src/index.css` (`@theme`): cream/ink/pink/butter/mint/lilac colors, fonts
**Bricolage Grotesque** (display) / **Space Grotesk** (body) / **Caveat** (handwriting).
Sticker look = `border-2 border-ink` + `shadow-sticker` (`6px 6px 0 ink`) + rounded cards
(`rounded-[2rem]`, `rounded-full` pills) + slight rotations (`md:-rotate-1`). Grain/dot-grid/
squiggle helpers live in `index.css`. Custom cursor component hides the native pointer.

## 5. Content recipes

**Change any UI text** → edit `src/i18n.tsx` in **both** `fr` and `en` (TS will error if a key
is missing in `en`).

**Add/edit a project** → `src/data/projects.ts`. Every user-facing string is `Bi = {fr, en}`.
Lucide icon must be imported explicitly (verify it exists in this lucide version — brand icons
like Github do NOT exist).

**Photos — two mechanisms:**
1. *Bundled shots* (existing projects): image imported from `src/images/optimized/*.webp`.
   Add a raw image to `src/images/`, list it in `scripts/optimize-images.mjs`, run `npm run images`,
   then import it in `projects.ts`.
2. *Drop-in shots* (zero code): `shots[].src` starts with `photos/` (e.g. `photos/h005/01`).
   Owner drops `public/photos/<project-id>/01.jpg` (or `.jpeg/.png/.webp` — `SmartImg` tries all
   extensions) and the photo appears automatically; until then the modal shows "photos à venir".
   Current drop-in projects: `eco-carbone` (01-03), `sugar-sphere` (01-03), `sae402` (01-03),
   `h005` (01-03), `bubble-glow` (01-02). Exact names documented in `public/photos/LISEZMOI.txt`.

## 6. Build gotchas

- **Single-file build**: every imported asset is inlined as base64 → never import big raw files.
  Keep `src/images/optimized` ~1–2 MB total (currently ~1.3 MB). Big files belong in `public/`.
- `tsconfig.json` has `"types": ["node", "vite/client"]` — needed for `.webp` imports. Don't remove.
- Folders/dirs: photos referenced as `photos/...` are **relative URLs**, so sub-path hosting works.
- Preview serves `dist/` — new `public/` files appear after a rebuild (dev server serves them live).
- `missing photo → img onError → next extension → placeholder` logic lives in `ProjectModal.tsx`
  (`candidates()`); don't "fix" it by importing photos again.
- Existing 9 projects (order in `Work.tsx` = array order): Eco Carbone, Réservation (SAE301),
  Sugar Sphere, BD 3D (SAE402), Salle H005 (WR405d), Dataviz SAE303, UTOPIA Cinema,
  Créations graphiques, Bubble & Glow. Cut on purpose: vidéo interview, packshot, twine,
  musique, site Événements, site Géorgie (files remain in `src/images/`, unused).

## 7. Definition of done (for any change)

1. `npx tsc --noEmit` passes.
2. `npm run build` passes; check `dist/index.html` size doesn't jump (assets inlined).
3. Both FR and EN strings updated and sensible.
4. Visual style stays consistent with the sticker design system (§4).
5. If photos/links/projects changed: update this file and/or `public/photos/LISEZMOI.txt`.

## 8. Open todos

- Owner still has to drop her photos into `public/photos/` (names listed in `LISEZMOI.txt`).
- `moodboard.png` (original source) is unused since Bubble & Glow moved to drop-in slots.
- Ask before adding projects/sections — the 9-project selection was an explicit editorial choice.
