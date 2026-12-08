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
  Globe,
  LayoutTemplate,
  Layers,
  Leaf,
  Lock,
  MapPin,
  Palette,
  PenTool,
  Server,
  Shapes,
  ShieldCheck,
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
    desc: {
      fr: "Application full-stack pour mesurer son empreinte carbone au quotidien, avec défis, XP et badges pour rester motivé.",
      en: "A full-stack app to measure your everyday carbon footprint, with daily quests, XP and badges to keep you going.",
    },
    shots: [],
    tech: [
      { label: "Vue.js 3", icon: Layers },
      { label: "Symfony", icon: Server },
      { label: "MariaDB", icon: Database },
      { label: "API REST · JWT", icon: Lock },
      { label: "Chart.js", icon: BarChart3 },
      { label: "SASS / SCSS", icon: Brush },
      { label: "Vue-i18n", icon: Code },
    ],
    links: [{ href: "https://sae401.mmi24g15.mmi-troyes.fr/", kind: "site", external: true }],
  },
  {
    id: "sae301",
    icon: CalendarCheck,
    bg: "bg-pink-soft",
    rotate: "md:rotate-1",
    tag: { fr: "site web · symfony", en: "website · symfony" },
    title: { fr: "Bubble & Glow", en: "Bubble & Glow" },
    desc: {
      fr: "Site de services à domicile : on découvre les prestations et on réserve en quelques clics. Côté admin, une carte montre les adresses des clients.",
      en: "A home-services website: browse the services and book in a few clicks. In the admin area, a map shows the clients' addresses.",
    },
    shots: [
      {
        src: AccueilBubble,
        alt: "Page d'accueil Bubble & Glow",
        title: { fr: "Accueil", en: "Home" },
        desc: { fr: "La page d'accueil, pensée pour comprendre l'offre d'un coup d'œil.", en: "The home page, designed to understand the offer at a glance." },
      },
      {
        src: CatalogueBubble,
        alt: "Catalogue de services Bubble & Glow",
        title: { fr: "Catalogue de services", en: "Services catalogue" },
        desc: { fr: "Les prestations présentées clairement pour aider à choisir.", en: "Services presented clearly to help people choose." },
      },
      {
        src: ReservationBubble,
        alt: "Réservation Bubble & Glow",
        title: { fr: "Réservation", en: "Booking" },
        desc: { fr: "Un parcours de réservation court et guidé.", en: "A short, guided booking flow." },
      },
      {
        src: ContactBubble,
        alt: "Formulaire de contact Bubble & Glow",
        title: { fr: "Contact", en: "Contact" },
        desc: { fr: "Le formulaire de contact personnalisé.", en: "The custom contact form." },
      },
    ],
    tech: [
      { label: "Symfony", icon: Server },
      { label: "Twig", icon: Code },
      { label: "Leaflet.js", icon: MapPin },
      { label: "JavaScript", icon: Terminal },
      { label: "SCSS", icon: Brush },
      { label: "Figma", icon: LayoutTemplate },
      { label: "VPS · PHP 8.2", icon: Server },
      { label: "Git", icon: GitBranch },
    ],
    links: [{ href: "https://sae301.mmi24g15.mmi-troyes.fr/", kind: "site", external: true }],
  },
  {
    id: "sugar-sphere",
    icon: Gamepad2,
    bg: "bg-butter",
    rotate: "md:-rotate-1",
    tag: { fr: "jeu vidéo · unity", en: "video game · unity" },
    title: { fr: "Sugar Sphere", en: "Sugar Sphere" },
    desc: {
      fr: "Jeu 3D multiplateforme sur Unity : univers gourmand, classement en ligne via ma propre API, jouable au doigt sur mobile.",
      en: "A cross-platform 3D game in Unity: a candy world, an online leaderboard through my own API, playable by touch on mobile.",
    },
    shots: [],
    tech: [
      { label: "Unity", icon: Gamepad2 },
      { label: "C#", icon: Code },
      { label: "WebGL", icon: Globe },
      { label: "API / SQL", icon: Database },
      { label: "Figma", icon: LayoutTemplate },
      { label: "Illustrator", icon: PenTool },
      { label: "Blender", icon: Shapes },
    ],
    links: [{ href: "https://mmi24g15.mmi-troyes.fr/sugar_sphere/", kind: "site", external: true }],
  },
  {
    id: "sae402",
    icon: BookOpen,
    bg: "bg-lilac",
    rotate: "md:rotate-1",
    tag: { fr: "BD interactive · three.js", en: "interactive comic · three.js" },
    title: { fr: "L'arbre magique", en: "The Magic Tree" },
    desc: {
      fr: "Bande dessinée interactive en 3D pour les enfants : un arbre au fil des quatre saisons, à explorer à 360° pour découvrir la faune locale.",
      en: "An interactive 3D comic for children: a tree through the four seasons, explored in 360° to discover local wildlife.",
    },
    shots: [],
    tech: [
      { label: "Three.js", icon: Box },
      { label: "JavaScript", icon: Code },
      { label: "Blender", icon: Shapes },
      { label: "Vizcom", icon: Palette },
      { label: "Draco", icon: Wand2 },
      { label: "HTML / CSS", icon: Brush },
    ],
    links: [{ href: "https://sae402.mmi24g15.mmi-troyes.fr/", kind: "site", external: true }],
  },
  {
    id: "h005",
    icon: Box,
    bg: "bg-white",
    rotate: "md:-rotate-1",
    tag: { fr: "three.js · modélisation 3D", en: "three.js · 3D modelling" },
    title: { fr: "Salle H005", en: "Room H005" },
    desc: {
      fr: "Une vraie salle de cours recréée en 3D, explorable dans le navigateur, avec un guide virtuel à mon image.",
      en: "A real classroom rebuilt in 3D, explorable in the browser, with a virtual guide modelled on me.",
    },
    shots: [],
    tech: [
      { label: "Three.js", icon: Box },
      { label: "Blender", icon: Shapes },
      { label: "Vizcom", icon: Palette },
      { label: "GLB / glTF", icon: Layers },
      { label: "JavaScript", icon: Code },
    ],
    links: [{ href: "https://mmi24g15.mmi-troyes.fr/travaux/wr405d/", kind: "site", external: true }],
  },
  {
    id: "dataviz",
    icon: BarChart3,
    bg: "bg-mint",
    rotate: "md:rotate-1",
    tag: { fr: "datavisualisation · open data", en: "data visualisation · open data" },
    title: { fr: "Femmes & médias", en: "Women in the Media" },
    desc: {
      fr: "Datavisualisation Open Data sur la place des femmes dans les médias audiovisuels français, conçue et mise en ligne en 3 jours, publiée sur data.gouv.fr.",
      en: "An Open Data visualisation of women's representation in French audiovisual media, built and launched in 3 days, published on data.gouv.fr.",
    },
    shots: [
      {
        src: Dataviz303,
        alt: "Visualisation de la représentation des femmes dans les médias",
        title: { fr: "Le site de datavisualisation", en: "The data visualisation site" },
        desc: {
          fr: "Les données Open Data nettoyées et mises en graphiques pour lire tendances et comparaisons.",
          en: "Cleaned Open Data turned into charts that make trends and comparisons readable.",
        },
      },
    ],
    tech: [
      { label: "JavaScript", icon: Code },
      { label: "JSON", icon: FileJson },
      { label: "Apache", icon: Server },
      { label: "HTTPS", icon: ShieldCheck },
      { label: "GitHub", icon: GitBranch },
      { label: "data.gouv.fr", icon: Database },
    ],
    links: [
      { href: "https://sae303.mmi24g15.mmi-troyes.fr/", kind: "site", external: true },
      {
        href: "https://www.data.gouv.fr/reuses/representation-des-femmes-dans-les-medias-francais",
        kind: "data",
        label: { fr: "Voir sur data.gouv.fr", en: "See on data.gouv.fr" },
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
    // The 37 MB PDF was moved to assets-hors-site/ (too heavy for the website).
    // To show this project: export 2–3 pages as WebP images and add them to `shots`.
    links: [],
  },
];
