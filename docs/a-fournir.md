# Ce qu'Ana doit fournir — checklist

Mets tout dans `C:\Users\etudiant\Documents\portfolio-assets\` (un sous-dossier par catégorie, comme ci-dessous).
Formats « bruts » acceptés (PNG, JPG, PDF, SVG, MP4) : Claude convertit en WebP, compresse et intègre.

## 1. Indispensable (le site n'est pas fini sans)
- [ ] **CV** → `cv/` : PDF, idéalement FR **et** EN (`CV-FR.pdf`, `CV-EN.pdf`). Active le bouton « Télécharger mon CV ».
- [ ] **Captures des 9 projets** → `projets/<slug>/` : 1 `cover` + 2–3 captures (`01`, `02`, `03`), au moins 1600 px de large.
  Slugs : `eco-carbone`, `sae301`, `sugar-sphere`, `sae402`, `h005`, `dataviz`, `utopia`, `graphics`, `bubble-glow`.
  (Bubble & Glow : exporte 2–3 pages du PDF en PNG.)
- [ ] **Valider les textes** de `docs/textes-fr-en.md` : tagline, bio courte, une ligne par projet.

## 2. Pour les pages « étude de cas » (`/projets/<slug>`)
Pour chaque projet, en FR (Claude traduit en EN, tu valides) :
- [ ] Rôle (ex. « dev full-stack + UI »)
- [ ] Durée (ex. « 6 semaines »)
- [ ] Équipe (seule / nombre de personnes)
- [ ] Résultat (manquant pour : Réservation, Créations graphiques, Bubble & Glow)
- [ ] « Ce que j'ai appris » : 1–3 phrases honnêtes
- [ ] Liens en plus (GitHub du projet ?) — seulement s'ils existent

## 3. Pour rendre la carte vraiment « à toi » (optionnel mais conseillé)
Fichiers **SVG** depuis Illustrator/Figma, fond transparent, couleurs de la palette :
- [ ] **Ton personnage en entier** (version 2D de ton dessin) → `illustrations/ana/` : calques séparés
      pour le **bras qui salue**, les **yeux** (ouverts + fermés) et la **bouche** (normale + sourire), pour l'animer.
- [ ] **Les 5 îles redessinées** dans ton style → `illustrations/iles/` (portail, château violet, grotte,
      caverne ambre, château rose) — environ 360 × 320 px chacune. Sinon on garde les miennes.
- [ ] Autres petits objets à toi (comme la guitare, la borne) → `illustrations/objets/`.

## 4. Optionnel
- [ ] **Ta photo** (portrait, bonne lumière) → `photo/` — pour le Mode rapide / À propos.
- [ ] **Clip Sugar Sphere** (MP4 < 10 s, sans son) → `projets/sugar-sphere/clip.mp4`.
- [ ] **Image de partage** (1200 × 630) pour LinkedIn / Discord → `partage/` — sinon Claude en génère une depuis la carte.

## 5. Décisions (une réponse suffit)
- [ ] LinkedIn : on l'ajoute ? (si oui, l'URL)
- [ ] Polices Baloo 2 (titres) + Nunito (texte) : OK ?
- [ ] Une couleur par zone (cyan, violet, vert, bleu, ambre, rose) : OK ?
- [ ] Hébergement : Vercel ou Netlify ? Nom de domaine ?
