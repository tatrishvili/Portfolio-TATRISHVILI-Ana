import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BookOpen,
  Box,
  Brush,
  CalendarCheck,
  Clapperboard,
  Code,
  Database,
  FileJson,
  Gamepad2,
  GitBranch,
  LayoutTemplate,
  Layers,
  Leaf,
  Lock,
  Palette,
  PenTool,
  Server,
  Shapes,
  Terminal,
  Wand2,
} from "lucide-react";

import AccueilBubble from "../images/optimized/Accueil-bubble.webp";
import CatalogueBubble from "../images/optimized/Catalogue-bubble.webp";
import ContactBubble from "../images/optimized/Contact-bubble.webp";
import ReservationBubble from "../images/optimized/Reservation-bubble.webp";
import Dataviz303 from "../images/optimized/Dataviz303.webp";
import StickersArcade from "../images/optimized/Stickers-arcade.webp";
import Polaroids from "../images/optimized/polaroids.webp";
import CameraFx from "../images/optimized/camera.webp";
import Island from "../images/optimized/island.webp";
import UtopiaLogos from "../images/optimized/utopia-logos.webp";
import UtopiaCharte from "../images/optimized/utopia-charte-graphique.webp";
import UtopiaPicto from "../images/optimized/utopia-pictogrammes.webp";
import UtopiaMockups from "../images/optimized/utopia-mockups.webp";

export type Bi = { fr: string; en: string };

export type Tech = { label: string; icon: LucideIcon };

export type Shot = { src: string; alt: string; title: Bi; desc: Bi };

export type ProjectLink = {
  href: string;
  kind: "site" | "pdf" | "data";
  label?: Bi;
  external?: boolean;
};

export type Project = {
  id: string;
  icon: LucideIcon;
  bg: string;
  rotate: string;
  tag: Bi;
  title: Bi;
  desc: Bi;
  longDesc?: Bi;
  date?: string;
  shots: Shot[];
  tech: Tech[];
  links: ProjectLink[];
};

export const PROJECTS: Project[] = [
  {
    id: "eco-carbone",
    icon: Leaf,
    bg: "bg-mint",
    rotate: "md:-rotate-1",
    tag: { fr: "full-stack · vue + symfony", en: "full-stack · vue + symfony" },
    title: { fr: "Eco Carbone", en: "Eco Carbone" },
    date: "2026",
    desc: {
      fr: "Suivi d'empreinte carbone : wizard Vue.js, API Symfony/JWT et gamification XP & badges.",
      en: "Carbon footprint tracker: Vue.js wizard, Symfony/JWT API and XP/badges gamification.",
    },
    longDesc: {
      fr: "Application web développée dans le cadre de la SAÉ 401 pour suivre et comprendre son empreinte carbone à partir des activités quotidiennes. Côté backend, j'ai structuré la gestion des données utilisateurs et des activités, les échanges REST et l'intégration de l'API externe Impact CO₂ ; côté frontend, un formulaire wizard multi-étapes en Vue.js, l'état utilisateur sécurisé par JWT et des protections de navigation. Avec l'équipe, nous avons ajouté une gamification inspirée de Duolingo : objectifs quotidiens, XP et badges. Mon premier projet full-stack de bout en bout — de la base de données et du réglage des CORS jusqu'au déploiement sur mon VPS.",
      en: "A web app built for SAE 401 to track and understand your carbon footprint from everyday activities. On the backend I structured user and activity data, REST exchanges and the external Impact CO₂ API; on the frontend, a multi-step wizard form in Vue.js, JWT-secured user state and route guards. Together we added Duolingo-style gamification: daily quests, XP and badges. My first complete full-stack project — from the database and CORS setup to deployment on my own VPS.",
    },
    shots: [
      {
        src: "photos/eco-carbone/01",
        alt: "Formulaire wizard Eco Carbone",
        title: { fr: "Formulaire wizard & accueil", en: "Wizard form & home" },
        desc: {
          fr: "Le parcours en plusieurs étapes qui guide l'utilisateur dans la saisie de ses activités quotidiennes.",
          en: "The multi-step journey that guides users through entering their everyday activities.",
        },
      },
      {
        src: "photos/eco-carbone/02",
        alt: "Défis quotidiens et XP Eco Carbone",
        title: { fr: "Défis quotidiens & XP", en: "Daily quests & XP" },
        desc: {
          fr: "La route linéaire d'objectifs journaliers inspirée de Duolingo, avec points d'expérience à décrocher.",
          en: "The linear daily objectives route inspired by Duolingo, with XP points to earn.",
        },
      },
      {
        src: "photos/eco-carbone/03",
        alt: "Badges et suivi de l'empreinte carbone",
        title: { fr: "Badges & suivi", en: "Badges & tracking" },
        desc: {
          fr: "Collection de badges du profil et visualisation de l'empreinte carbone avec Chart.js.",
          en: "Profile badge collection and carbon footprint visualisation with Chart.js.",
        },
      },
    ],
    tech: [
      { label: "Vue.js 3", icon: Layers },
      { label: "Symfony", icon: Server },
      { label: "MariaDB", icon: Database },
      { label: "SASS / SCSS", icon: Brush },
      { label: "Chart.js", icon: BarChart3 },
      { label: "JWT", icon: Lock },
    ],
    links: [{ href: "https://sae401.mmi24g15.mmi-troyes.fr/", kind: "site", external: true }],
  },
  {
    id: "sae301",
    icon: CalendarCheck,
    bg: "bg-pink-soft",
    rotate: "md:rotate-1",
    tag: { fr: "développement web · symfony", en: "web development · symfony" },
    title: { fr: "Réservation de services", en: "Services booking" },
    desc: {
      fr: "Catalogue filtrable, réservation sécurisée et contact validé — une plateforme développée avec Symfony.",
      en: "A filterable catalogue, secure booking and a validated contact form — a platform built with Symfony.",
    },
    shots: [
      {
        src: AccueilBubble,
        alt: "Page d'accueil de la plateforme de réservation",
        title: { fr: "Accueil", en: "Home" },
        desc: {
          fr: "Page d'accueil avec navigation intuitive et mise en avant des services disponibles.",
          en: "A homepage with intuitive navigation and a spotlight on available services.",
        },
      },
      {
        src: CatalogueBubble,
        alt: "Catalogue de services",
        title: { fr: "Catalogue de services", en: "Services catalogue" },
        desc: {
          fr: "Catalogue complet : descriptions détaillées, prix, disponibilités et avis utilisateurs, présentés avec des images soignées pour guider la décision.",
          en: "A full catalogue: detailed descriptions, prices, availability and user reviews, presented with polished imagery to help people decide.",
        },
      },
      {
        src: ReservationBubble,
        alt: "Système de réservation",
        title: { fr: "Réservation", en: "Booking" },
        desc: {
          fr: "Réservation en trois temps — date, heure, options — avec validation côté serveur et client pour garantir l'intégrité des données, sans friction.",
          en: "Booking in three steps — date, time, options — validated on both server and client to keep data safe, with zero friction.",
        },
      },
      {
        src: ContactBubble,
        alt: "Page de contact",
        title: { fr: "Contact", en: "Contact" },
        desc: {
          fr: "Formulaire de contact avec validation JavaScript : email, sujet, message et catégorie de demande, envoyé en toute sécurité.",
          en: "A contact form with JavaScript validation: email, subject, message and request category, submitted securely.",
        },
      },
    ],
    tech: [
      { label: "Symfony", icon: Server },
      { label: "Twig / HTML", icon: Code },
      { label: "JavaScript", icon: Terminal },
      { label: "SCSS", icon: Brush },
      { label: "Doctrine / SQL", icon: Database },
      { label: "Git", icon: GitBranch },
    ],
    links: [
      { href: "https://sae301.mmi24g15.mmi-troyes.fr/", kind: "site", external: true },
    ],
  },
  {
    id: "sugar-sphere",
    icon: Gamepad2,
    bg: "bg-butter",
    rotate: "md:-rotate-1",
    tag: { fr: "game dev · unity", en: "game dev · unity" },
    title: { fr: "Sugar Sphere", en: "Sugar Sphere" },
    desc: {
      fr: "Premier jeu Unity : plateforme colorée, leaderboard en ligne et UI dessinée de A à Z.",
      en: "My first Unity game: a colourful platformer, online leaderboard and a hand-made UI.",
    },
    longDesc: {
      fr: "Premier jeu développé sur Unity, lancé pendant un cours de Game Development (thématique des sphères) puis prolongé pendant trois jours pour le Festival MMI, dans l'univers coloré et gourmand des Mondes de Ralph. J'y ai développé une API reliée à une base de données pour un leaderboard en ligne — le score est envoyé automatiquement en fin de partie —, entièrement conçu l'interface (maquettes Figma, icônes Illustrator, objets 3D Blender), adapté le jeu au mobile avec un joystick tactile et travaillé l'ambiance sonore des actions. Défi principal : réaligner manuellement les panneaux d'UI exportés depuis Figma, positions et zones de collision comprises. Si je devais le mettre à jour, je retravaillerais les ancres de l'UI de la version WebGL.",
      en: "My first Unity game, started during a Game Development course (spheres theme) then extended for three days for the Festival MMI, in the colourful, sweet world of Wreck-It Ralph. I built an API linked to a database for an online leaderboard — scores are sent automatically at the end of each game —, designed the entire UI (Figma mockups, Illustrator icons, 3D objects in Blender), adapted play to mobile with a touch joystick and shaped the action sounds. Main challenge: manually realigning UI panels exported from Figma, positions and hit zones included. If I ever update it, I'd rework the WebGL UI anchors.",
    },
    shots: [
      {
        src: "photos/sugar-sphere/01",
        alt: "Gameplay de Sugar Sphere",
        title: { fr: "Gameplay", en: "Gameplay" },
        desc: {
          fr: "Le cœur du jeu : diriger sa sphère à travers des niveaux colorés et gourmands.",
          en: "The core of the game: steering your sphere through colourful, sweet levels.",
        },
      },
      {
        src: "photos/sugar-sphere/02",
        alt: "Leaderboard en ligne de Sugar Sphere",
        title: { fr: "Leaderboard en ligne", en: "Online leaderboard" },
        desc: {
          fr: "Le classement alimenté par l'API : le score envoyé en fin de partie s'affiche pour tous les joueurs.",
          en: "The API-powered leaderboard: end-of-game scores shown to every player.",
        },
      },
      {
        src: "photos/sugar-sphere/03",
        alt: "UI et version mobile de Sugar Sphere",
        title: { fr: "UI & mobile", en: "UI & mobile" },
        desc: {
          fr: "Menus et écrans dessinés sur Figma, avec joystick tactile pour jouer sur smartphone.",
          en: "Menus and screens designed in Figma, with a touch joystick for smartphone play.",
        },
      },
    ],
    tech: [
      { label: "Unity", icon: Gamepad2 },
      { label: "C#", icon: Code },
      { label: "Blender", icon: Shapes },
      { label: "Figma", icon: LayoutTemplate },
      { label: "API / SQL", icon: Database },
    ],
    links: [
      { href: "https://mmi24g15.mmi-troyes.fr/sugar_sphere/", kind: "site", external: true },
    ],
  },
  {
    id: "sae402",
    icon: BookOpen,
    bg: "bg-lilac",
    rotate: "md:rotate-1",
    tag: { fr: "three.js · 3D web", en: "three.js · 3D web" },
    title: { fr: "Bande dessinée 3D", en: "3D comic" },
    desc: {
      fr: "BD interactive en 3D : un arbre au fil des quatre saisons à explorer en 360°.",
      en: "An interactive comic in 3D: a tree through the four seasons to explore in 360°.",
    },
    longDesc: {
      fr: "Pour la SAÉ 402, l'objectif était une bande dessinée interactive pour le web : nous avons osé un univers en 3D, avec un arbre traversant les quatre saisons que l'enfant explore en 360° pour cliquer sur des animaux et découvrir des pop-up BD. J'ai pris en charge la direction technique de la 3D et une partie de l'interface : sketchs d'intention, modélisation des décors en Blender et Vizcom, rigging semi-automatique des animaux via des outils IA en ligne, puis intégration Three.js — scènes, lumières, animation d'introduction et DracoLoader pour compresser les GLB sans perdre en qualité. Critiqué au départ parce que la 3D n'est pas le format attendu, le projet nous a permis de défendre notre vision jusqu'au bout et d'apprendre Three.js en autonomie.",
      en: "For SAE 402, the brief was an interactive web comic: we dared to go 3D, with a tree crossing the four seasons that children explore in 360°, clicking animals to open comic pop-ups. I led the 3D technical direction and part of the interface: concept sketches, environments modelled in Blender and Vizcom, semi-automatic animal rigging with online AI tools, then the Three.js integration — scenes, lights, intro animation and a DracoLoader compressing the GLB files without losing quality. Criticised at first because 3D isn't the expected format, the project let us defend our vision to the end and learn Three.js on our own.",
    },
    shots: [
      {
        src: "photos/sae402/01",
        alt: "Environnement 3D des quatre saisons",
        title: { fr: "Environnement 3D", en: "3D environment" },
        desc: {
          fr: "L'arbre à travers les quatre saisons, explorable en 360° par l'enfant.",
          en: "The tree through the four seasons, explorable in 360° by the child.",
        },
      },
      {
        src: "photos/sae402/02",
        alt: "Pop-up de bande dessinée sur un animal",
        title: { fr: "Pop-up BD", en: "Comic pop-up" },
        desc: {
          fr: "Un clic sur un animal ouvre sa petite bande dessinée sur la faune locale.",
          en: "Clicking an animal opens its little comic strip about local wildlife.",
        },
      },
      {
        src: "photos/sae402/03",
        alt: "Rigging et animation des animaux",
        title: { fr: "Animation & rigging", en: "Animation & rigging" },
        desc: {
          fr: "Animaux riggés semi-automatiquement et scène animée prête pour le web, compressée en Draco.",
          en: "Semi-automatically rigged animals and the animated scene ready for the web, Draco-compressed.",
        },
      },
    ],
    tech: [
      { label: "Three.js", icon: Box },
      { label: "JavaScript", icon: Code },
      { label: "Blender", icon: Shapes },
      { label: "Draco", icon: Wand2 },
      { label: "HTML / CSS", icon: Brush },
    ],
    links: [
      { href: "https://sae402.mmi24g15.mmi-troyes.fr/", kind: "site", external: true },
    ],
  },
  {
    id: "h005",
    icon: Box,
    bg: "bg-white",
    rotate: "md:-rotate-1",
    tag: { fr: "three.js · modélisation 3D", en: "three.js · 3D modelling" },
    title: { fr: "Salle H005", en: "Room H005" },
    date: "2026",
    desc: {
      fr: "Modélisation low-poly de la salle H005 et guide virtuel interactif en Three.js.",
      en: "Low-poly modelling of room H005 with an interactive 3D guide in Three.js.",
    },
    longDesc: {
      fr: "Projet individuel de fin de module (WR405d) : j'ai été tirée au sort pour modéliser et rendre interactive la salle H005 du bâtiment MMI. J'ai commencé par une capture 360° pour analyser lumière, textures et mobilier, puis modélisé la structure low-poly et l'ensemble du mobilier sur Blender — certaines textures générées avec Vizcom et projetées en UV mapping. Sous Three.js : écran de préchargement pour le chargement du GLB, lumières calées sur l'éclairage réel, contrôles orbitaux précis, et un avatar 3D qui me ressemble sert de guide virtuel — un clic ouvre une interface d'exploration interactive. Une chaîne complète, de la modélisation 3D au déploiement web.",
      en: "A solo end-of-module project (WR405d): I was drawn to model and make room H005 of the MMI building interactive. I started with a 360° capture to study the light, textures and furniture, then modelled the low-poly structure and furniture in Blender — some textures generated with Vizcom and UV-mapped. In Three.js: a preloading screen for the GLB, lights matched to the real room, precise orbit controls, and a 3D avatar of myself acting as a virtual guide — one click opens an interactive exploration panel. A complete pipeline, from 3D modelling to web deployment.",
    },
    shots: [
      {
        src: "photos/h005/01",
        alt: "Vue 3D de la salle H005",
        title: { fr: "Vue 3D de la salle", en: "3D view of the room" },
        desc: {
          fr: "La salle H005 modélisée en low-poly, lumière et mobilier calés sur la réalité.",
          en: "Room H005 modelled in low-poly, light and furniture matched to reality.",
        },
      },
      {
        src: "photos/h005/02",
        alt: "Avatar guide virtuel au centre de la salle",
        title: { fr: "Guide virtuel", en: "Virtual guide" },
        desc: {
          fr: "Mon avatar 3D au centre de la pièce : un clic ouvre l'interface d'exploration interactive.",
          en: "My 3D avatar at the heart of the room: one click opens the interactive exploration panel.",
        },
      },
      {
        src: "photos/h005/03",
        alt: "Textures et écran de préchargement",
        title: { fr: "Textures & préchargement", en: "Textures & preloading" },
        desc: {
          fr: "Textures générées avec Vizcom et écran de préchargement pendant le chargement du GLB.",
          en: "Textures generated with Vizcom and a preloading screen while the GLB loads.",
        },
      },
    ],
    tech: [
      { label: "Three.js", icon: Box },
      { label: "Blender", icon: Shapes },
      { label: "Vizcom", icon: Palette },
      { label: "GLB / GLTF", icon: Layers },
      { label: "JavaScript", icon: Code },
    ],
    links: [
      { href: "https://mmi24g15.mmi-troyes.fr/travaux/wr405d/", kind: "site", external: true },
    ],
  },
  {
    id: "dataviz",
    icon: BarChart3,
    bg: "bg-mint",
    rotate: "md:rotate-1",
    tag: { fr: "data · javascript", en: "data · javascript" },
    title: { fr: "Dataviz SAE 303", en: "Dataviz SAE 303" },
    desc: {
      fr: "Sprint de 3 jours pour transformer des données Open Data en récit visuel sur la place des femmes dans les médias.",
      en: "A 3-day sprint turning Open Data into a visual story about women's representation in the media.",
    },
    shots: [
      {
        src: Dataviz303,
        alt: "Visualisation de données sur la représentation des femmes",
        title: { fr: "Représentation des femmes", en: "Representation of women" },
        desc: {
          fr: "Collecte, nettoyage et analyse de jeux Open Data pour visualiser l'évolution de la représentation des femmes dans les médias audiovisuels français — des données brutes devenus récits visuels clairs et comparables.",
          en: "Collecting, cleaning and analysing Open Data to visualise how women are represented in French audiovisual media — raw data turned into clear, comparable visual stories.",
        },
      },
    ],
    tech: [
      { label: "JavaScript", icon: Code },
      { label: "JSON", icon: FileJson },
      { label: "Apache", icon: Server },
      { label: "GitHub", icon: GitBranch },
      { label: "Data viz", icon: BarChart3 },
    ],
    links: [
      { href: "https://sae303.mmi24g15.mmi-troyes.fr/", kind: "site", external: true },
      {
        href: "https://www.data.gouv.fr/reuses/representation-des-femmes-dans-les-medias-francais",
        kind: "data",
        label: { fr: "Voir sur DataGouv", en: "See on DataGouv" },
        external: true,
      },
    ],
  },
  {
    id: "utopia",
    icon: Clapperboard,
    bg: "bg-butter",
    rotate: "md:-rotate-1",
    tag: { fr: "design · identité visuelle", en: "design · brand identity" },
    title: { fr: "UTOPIA Cinema", en: "UTOPIA Cinema" },
    desc: {
      fr: "Identité visuelle complète pour un cinéma : logo, charte, pictogrammes et mockups.",
      en: "A complete visual identity for a cinema: logo, brand guide, pictograms and mockups.",
    },
    shots: [
      {
        src: UtopiaLogos,
        alt: "Logo du cinéma UTOPIA",
        title: { fr: "Logo & animation", en: "Logo & animation" },
        desc: {
          fr: "Logo minimaliste dessiné dans Illustrator autour du coquelicot, symbole de liberté d'expression. Typographie Demo Melody Groove Regular, pellicule de film pour lier tradition et modernité, et animation SVG avec un zoom fluide.",
          en: "A minimalist Illustrator logo built around the poppy, a symbol of freedom of expression. Demo Melody Grotesque Regular typeface, a film strip bridging tradition and modernity, and a smooth-zooming SVG animation.",
        },
      },
      {
        src: UtopiaCharte,
        alt: "Charte graphique et moodboard UTOPIA",
        title: { fr: "Charte graphique & moodboard", en: "Brand guide & moodboard" },
        desc: {
          fr: "Analyse sectorielle du cinéma UTOPIA, puis moodboard (2272 × 1278 px) mêlant couleurs écologiques (vert, jaune) et vintage (rouge, jaune) : une fusion réussie entre tradition et modernité.",
          en: "A sector analysis of UTOPIA cinema, then a moodboard (2272 × 1278 px) mixing ecological colours (green, yellow) and vintage ones (red, yellow): tradition and modernity fused together.",
        },
      },
      {
        src: UtopiaPicto,
        alt: "Pictogrammes UTOPIA",
        title: { fr: "Pictogrammes & design system", en: "Pictograms & design system" },
        desc: {
          fr: "Pictogrammes vectorisés construits dans une grille pour la symétrie, respectant ergonomie et accessibilité. Un système de design cohérent, optimisé pour toutes les tailles d'affichage.",
          en: "Vector pictograms built on a grid for symmetry, respecting ergonomics and accessibility. A coherent design system, optimised for every display size.",
        },
      },
      {
        src: UtopiaMockups,
        alt: "Mockups marketing UTOPIA",
        title: { fr: "Applications marketing", en: "Marketing applications" },
        desc: {
          fr: "Mockups de supports marketing (chapeaux, sacs en tissu) ciblant un public jeune, avec zones de sécurité et règles d'utilisation de l'identité visuelle.",
          en: "Marketing mockups (hats, tote bags) aimed at a young audience, with clear zones of protection and usage rules for the identity.",
        },
      },
    ],
    tech: [
      { label: "Illustrator", icon: PenTool },
      { label: "Photoshop", icon: Palette },
      { label: "Animation SVG", icon: Layers },
    ],
    links: [],
  },
  {
    id: "graphics",
    icon: Palette,
    bg: "bg-lilac",
    rotate: "md:rotate-1",
    tag: { fr: "design graphique · photoshop", en: "graphic design · photoshop" },
    title: { fr: "Créations graphiques", en: "Graphic design work" },
    desc: {
      fr: "Stickers de borne d'arcade, script Photoshop, dégradés expérimentaux et carte isométrique.",
      en: "Arcade cabinet stickers, a Photoshop action, gradient experiments and an isometric map.",
    },
    shots: [
      {
        src: StickersArcade,
        alt: "Stickers pour borne arcade MMI",
        title: { fr: "Stickers pour borne arcade", en: "Arcade cabinet stickers" },
        desc: {
          fr: "Identité visuelle complète d'une borne d'arcade en esthétique Synthwave rétro-futuriste : palette de violets profonds et accents néon, modélisation 3D sur Blender pour visualiser le rendu, respect strict des gabarits techniques pour l'impression grand format.",
          en: "A full identity for an arcade cabinet in retro-futurist Synthwave style: deep purples with neon accents, a 3D Blender model to preview the result, and strict compliance with the large-format print templates.",
        },
      },
      {
        src: Polaroids,
        alt: "Polaroids générés par un script d'action",
        title: { fr: "Script d'action Photoshop", en: "Photoshop action script" },
        desc: {
          fr: "Script générant automatiquement des polaroids personnalisés à partir d'images RAW : redimensionnement, filtres colorés, équilibrage de lumière, effets vintage et export automatique.",
          en: "An action that automatically generates custom polaroids from RAW files: resizing, colour filters, light balancing, vintage effects and automatic export.",
        },
      },
      {
        src: CameraFx,
        alt: "Effet maquillage digital sur une forme de caméra",
        title: { fr: "Effet « make-up digital »", en: "\u201CMake-up digital\u201D effect" },
        desc: {
          fr: "À partir d'une simple forme de caméra : dégradés incrustés, lumières internes, textures, motifs et ombres portées — calques de réglage, modes de fusion et lumière combinés.",
          en: "Starting from a plain camera shape: embedded gradients, inner light, textures, patterns and drop shadows — adjustment layers, blending modes and light combined.",
        },
      },
      {
        src: Island,
        alt: "Carte isométrique de personnalité",
        title: { fr: "Carte isométrique", en: "Isometric map" },
        desc: {
          fr: "Carte isométrique au format A1 construite sur une grille géométrique : un îlot pour mon univers créatif autour du multimédia, deux autres pour mes passions, chacun avec ses symboles et sa palette.",
          en: "An A1 isometric map built on a geometric grid: one island for my creative, multimedia world, two more for my passions — each with its own symbols and palette.",
        },
      },
    ],
    tech: [
      { label: "Photoshop", icon: Palette },
      { label: "Illustrator", icon: PenTool },
      { label: "Blender", icon: Shapes },
    ],
    links: [],
  },
  {
    id: "bubble-glow",
    icon: LayoutTemplate,
    bg: "bg-pink-soft",
    rotate: "md:-rotate-1",
    tag: { fr: "maquette · UI", en: "mockup · UI" },
    title: { fr: "Bubble & Glow", en: "Bubble & Glow" },
    desc: {
      fr: "Gabarit de la page d'accueil, pensé pour la navigation, la hiérarchie visuelle et l'accessibilité.",
      en: "A homepage mockup built around navigation, visual hierarchy and accessibility.",
    },
    shots: [
      {
        src: "photos/bubble-glow/01",
        alt: "Maquette de la page d'accueil Bubble & Glow",
        title: { fr: "Page d'accueil", en: "Homepage" },
        desc: {
          fr: "La maquette de la page d'accueil Bubble & Glow, pensée pour la navigation et la lisibilité.",
          en: "The Bubble & Glow homepage mockup, built around navigation and readability.",
        },
      },
      {
        src: "photos/bubble-glow/02",
        alt: "Moodboard Bubble & Glow",
        title: { fr: "Moodboard", en: "Moodboard" },
        desc: {
          fr: "Recherche d'ambiance : palette et univers visuel posés avant la maquette.",
          en: "Mood research: palette and visual world set before the mockup.",
        },
      },
    ],
    tech: [
      { label: "UI / UX", icon: LayoutTemplate },
      { label: "a11y", icon: Shapes },
    ],
    links: [
      {
        href: "Gabarit_Bubble_and_Glow.pdf",
        kind: "pdf",
        external: true,
      },
    ],
  },
];
