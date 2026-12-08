# Blender build scripts

These Python scripts rebuild the two 3D assets in `public/models/` from scratch.
They talk to Blender through the "MCP for Blender" add-on (socket on `localhost:9876`):
`bl.py` sends one or more script files to Blender and prints the result.

Run them from **Windows** (where Blender runs), e.g. `python bl.py cc_common.py c1_body.py`.

## character/ → `girl.glb`
`cc_common.py` (shared helpers, palette, skeleton) is prepended to every stage:

| Stage | What it does |
|---|---|
| `c0_newfile.py` | starts `PortfolioAna_character.blend` |
| `c1_body.py` | body from a skin-modifier skeleton (set `KRAD = 1.12` first) |
| `c2_face.py` | head, lids, liner, brows, nose, lips + shape keys Blink/Smile/MouthOpen/Surprised |
| `c3_eyes_tablet.py`, `c3b_hair.py` | eyes, tablet, hair |
| `c4_rig.py`, `c4b_hair_skin.py` | Mixamo-named rig + skin weights |
| `c5_anim.py` | actions Idle, Wave, Walk, Sit, Jump, LookAround |
| `c6_render.py`, `c9_sheets.py`, `c10_compare.py` | preview renders (use `shots_final.py` for the SHOTS list) |
| `c7_export.py` | exports `Girl.glb` (Draco) and saves the .blend |

## forest/ → `forest.glb`
`common.py` + `s0_setup.py` … `s5_export.py` (setup, painted atlases, assets, layout, render, export).
