# Assets hors site

Files kept in the project but **not deployed**. Only `public/` goes online; this folder never does.

| File | Why it is here |
|---|---|
| `Gabarit_Bubble_and_Glow.pdf` (37 MB) | Far too heavy for the website. Export 2–3 pages as WebP images (about 1600 px wide, under 200 KB each) and add them to the Bubble & Glow `shots` in `src/data/projects.ts`. |
| `3d/models/girl.glb`, `3d/models/forest.glb` | The v3 3D character and forest. No page uses them since the 2D game map (v4). |
| `3d/draco/` | Draco decoder needed to load those compressed `.glb` files. |

To bring the 3D back (e.g. for a 3D extra page), move `3d/models` and `3d/draco` back into `public/`;
the code in `src/three/` loads them from `models/…` and `draco/`.
