# Ana Tatrishvili — Portfolio

**🌐 En ligne : [portfolio.mmi24g15.mmi-troyes.fr](https://portfolio.mmi24g15.mmi-troyes.fr)**

[![CI/CD portfolio](https://github.com/tatrishvili/character-waving-welcome-animation/actions/workflows/deploy.yml/badge.svg)](https://github.com/tatrishvili/character-waving-welcome-animation/actions/workflows/deploy.yml)

Mon portfolio de développeuse full-stack orientée DevOps (BUT MMI, IUT de Troyes), pensé comme
**une carte de jeu vidéo** : on descend un chemin lumineux, chaque île est un niveau (Départ, À propos,
Compétences, Projets, Contact) et mon avatar avance avec le scroll.

## Ce qu'il y a dedans

- **La carte** : 5 niveaux, un portail animé au départ, mon avatar qui suit le chemin pendant le scroll.
- **Les projets** : des médaillons ronds ; chacun ouvre une page projet en 5 étapes où l'avatar marche de case en case.
- **Le contact** : un formulaire (Formspree) et mon CV en PDF.
- **Français / anglais** : tout le texte existe dans les deux langues (bouton FR / EN).
- **Version mobile** et page 404.
- Toutes les illustrations sont les miennes (exportées de Figma en WebP, chargées seulement quand on en a besoin).

## Stack

| | |
|---|---|
| Front | React 19, TypeScript, Vite 7, React Router |
| Style | Tailwind CSS v4, CSS maison (`src/map/map.css`) |
| Animation | SVG + `requestAnimationFrame`, Lenis (scroll fluide) |
| Hébergement | Mon VPS Debian, Apache 2.4, HTTPS Let's Encrypt |
| CI/CD | GitHub Actions → `rsync` en SSH, une release GitHub par mise en ligne |

## Lancer le projet en local

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # site final dans dist/
npx tsc --noEmit   # vérification des types
```

## Organisation du code

```
src/
  pages/      MapPage (la carte), CaseStudyPage (pages projet), NotFoundPage (404)
  map/        la carte : positions (world.ts), dessins (art.tsx), styles (map.css)
  data/       textes FR/EN des projets (projects.ts, caseStudies.ts)
  i18n.tsx    tous les autres textes FR/EN
public/       images WebP, CV, règles Apache (.htaccess)
deploy/       installation du serveur + explications du déploiement
.github/      le pipeline CI/CD
```

## Mise en ligne (CI/CD)

À chaque `git push`, GitHub Actions vérifie les types et construit le site. Sur la branche `main`, il
continue tout seul :

1. envoie le site sur le VPS dans un nouveau dossier (`releases/<commit>`) ;
2. bascule le site sur cette version d'un seul coup (pas de coupure) ;
3. vérifie que la page d'accueil, une page projet et le CV répondent ;
4. crée une **release GitHub** (`v2026.12.08-12`…) avec la liste des changements et le site construit en `.zip`.

Les 5 dernières versions restent sur le serveur pour pouvoir revenir en arrière.
Détails et retour arrière : [deploy/README.md](deploy/README.md).

---

© Ana Tatrishvili — code et illustrations. Contact : via le [formulaire du site](https://portfolio.mmi24g15.mmi-troyes.fr/#level-4) ou [GitHub](https://github.com/tatrishvili).
