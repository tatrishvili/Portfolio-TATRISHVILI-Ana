import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BookOpen,
  Bot,
  Box,
  Brush,
  CalendarCheck,
  CalendarClock,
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
    id: "student-assistant",
    icon: Bot,
    bg: "bg-lilac",
    rotate: "md:rotate-1",
    tag: { fr: "projet perso · linux · automatisation", en: "personal project · linux · automation" },
    title: { fr: "Student Assistant", en: "Student Assistant" },
    desc: {
      fr: "Un assistant personnel qui tourne 24 h/24 sur mon propre VPS et à qui je parle sur Discord. Il connaît mon emploi du temps, m'indique quel bus prendre avec les retards en direct et règle un vrai réveil sur mon iPhone avant mon premier cours.",
      en: "A personal assistant running 24/7 on my own VPS that I talk to on Discord. It knows my timetable, tells me which bus to take with live delays, and sets a real alarm on my iPhone before my first class.",
    },
    shots: [],
    tech: [
      { label: "Linux (Debian)", icon: Terminal },
      { label: "systemd", icon: CalendarClock },
      { label: "Python", icon: Code },
      { label: "MCP", icon: Layers },
      { label: "GTFS / GTFS-RT", icon: MapPin },
      { label: "Discord API", icon: Bot },
      { label: "iOS Shortcuts", icon: Wand2 },
      { label: "Apache", icon: Server },
      { label: "OpenRouter", icon: Globe },
      { label: "Secrets · .env", icon: ShieldCheck },
    ],
    links: [
      {
        href: "https://github.com/tatrishvili/student-assistant",
        kind: "data",
        label: { fr: "Le code sur GitHub", en: "The code on GitHub" },
        external: true,
      },
    ],
  },
  {
    id: "eco-carbone",
    icon: Leaf,
    bg: "bg-mint",
    rotate: "md:-rotate-1",
    tag: { fr: "full-stack · vue + symfony", en: "full-stack · vue + symfony" },
    title: { fr: "Eco Carbone", en: "Eco Carbone" },
    desc: {
      fr: "Application full-stack pour mesurer son empreinte carbone au quotidien, avec défis, XP et badges pour rester motivé.",
      en: "A full-stack app for tracking your daily carbon footprint, with challenges, XP and badges to keep you motivated.",
    },
    shots: [],
    tech: [
      { label: "Vue.js 3", icon: Layers },
      { label: "Symfony", icon: Server },
      { label: "MariaDB", icon: Database },
      { label: "API REST · JWT", icon: Lock },
      { label: "ApexCharts", icon: BarChart3 },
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
      fr: "Site d'un institut de beauté à domicile : on découvre les prestations et on réserve en quelques clics. Côté administration, une carte affiche les adresses des clients.",
      en: "A website for an at-home beauty service: browse the treatments and book in a few clicks. In the admin area, a map shows client addresses.",
    },
    shots: [
      {
        src: AccueilBubble,
        alt: "Page d'accueil Bubble & Glow",
        title: { fr: "Accueil", en: "Home" },
        desc: { fr: "La page d'accueil, pensée pour comprendre l'offre d'un coup d'œil.", en: "The homepage, designed so the offer is clear at a glance." },
      },
      {
        src: CatalogueBubble,
        alt: "Catalogue de services Bubble & Glow",
        title: { fr: "Catalogue de services", en: "Services catalogue" },
        desc: { fr: "Les prestations présentées clairement pour aider à choisir.", en: "The treatments laid out clearly to help visitors choose." },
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
      fr: "Jeu 3D multiplateforme sous Unity : un univers gourmand, un classement en ligne via ma propre API, et des commandes tactiles sur mobile.",
      en: "A cross-platform 3D game made in Unity, set in a candy world, with an online leaderboard running on my own API and touch controls on mobile.",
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
      en: "An interactive 3D comic for children: a tree through the four seasons, to explore in 360° and discover local wildlife.",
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
      fr: "Une vraie salle de cours recréée en 3D et explorable dans le navigateur, avec un guide virtuel à mon image.",
      en: "A real classroom rebuilt in 3D and explorable in the browser, with a virtual guide modelled on me.",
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
      fr: "Datavisualisation Open Data sur la place des femmes dans les médias audiovisuels français, conçue et mise en ligne en 3 jours, puis référencée sur data.gouv.fr.",
      en: "An Open Data visualisation of women's representation in French broadcast media, designed and launched in 3 days, then listed on data.gouv.fr.",
    },
    shots: [
      {
        src: Dataviz303,
        alt: "Visualisation de la représentation des femmes dans les médias",
        title: { fr: "Le site de datavisualisation", en: "The data visualisation site" },
        desc: {
          fr: "Les données Open Data nettoyées et mises en graphiques pour lire tendances et comparaisons.",
          en: "Cleaned Open Data turned into charts that make trends and comparisons easy to read.",
        },
      },
    ],
    tech: [
      { label: "JavaScript", icon: Code },
      { label: "Chart.js", icon: BarChart3 },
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
      en: "A complete visual identity for a cinema: logo, brand guidelines, pictograms and mockups.",
    },
    shots: [
      {
        src: UtopiaLogos,
        alt: "Logo du cinéma UTOPIA",
        title: { fr: "Logo & animation", en: "Logo & animation" },
        desc: {
          fr: "Logo minimaliste dessiné sur Illustrator autour du coquelicot, symbole de la liberté d'expression. Typographie Demo Melody Groove Regular, pellicule de film pour relier tradition et modernité, et animation SVG avec un zoom fluide.",
          en: "A minimalist logo drawn in Illustrator around the poppy, a symbol of freedom of expression. Demo Melody Groove Regular typeface, a film strip linking tradition and modernity, and an SVG animation with a smooth zoom.",
        },
      },
      {
        src: UtopiaCharte,
        alt: "Charte graphique et moodboard UTOPIA",
        title: { fr: "Charte graphique & moodboard", en: "Brand guide & moodboard" },
        desc: {
          fr: "Analyse sectorielle du cinéma UTOPIA, puis un moodboard (2272 × 1278 px) qui mêle couleurs écologiques (vert, jaune) et vintage (rouge, jaune) pour associer tradition et modernité.",
          en: "A sector analysis for UTOPIA cinema, then a moodboard (2272 × 1278 px) that mixes eco colours (green, yellow) with vintage ones (red, yellow) to bring tradition and modernity together.",
        },
      },
      {
        src: UtopiaPicto,
        alt: "Pictogrammes UTOPIA",
        title: { fr: "Pictogrammes & design system", en: "Pictograms & design system" },
        desc: {
          fr: "Pictogrammes vectoriels construits sur une grille pour garantir la symétrie, dans le respect de l'ergonomie et de l'accessibilité. Un système cohérent, lisible à toutes les tailles d'affichage.",
          en: "Vector pictograms built on a grid for symmetry, with ergonomics and accessibility in mind. A consistent system that stays readable at every display size.",
        },
      },
      {
        src: UtopiaMockups,
        alt: "Mockups marketing UTOPIA",
        title: { fr: "Applications marketing", en: "Marketing applications" },
        desc: {
          fr: "Mockups de supports marketing (chapeaux, sacs en tissu) destinés à un public jeune, avec zones de protection et règles d'utilisation de l'identité visuelle.",
          en: "Marketing mockups (hats, tote bags) aimed at a young audience, with clear-space rules and usage guidelines for the identity.",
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
      fr: "Stickers pour une borne d'arcade, script d'action Photoshop, dégradés expérimentaux et carte isométrique.",
      en: "Arcade cabinet stickers, a Photoshop action script, gradient experiments and an isometric map.",
    },
    shots: [
      {
        src: StickersArcade,
        alt: "Stickers pour borne arcade MMI",
        title: { fr: "Stickers pour borne arcade", en: "Arcade cabinet stickers" },
        desc: {
          fr: "Identité visuelle complète d'une borne d'arcade, dans une esthétique synthwave rétro-futuriste : violets profonds et touches de néon, modélisation 3D sur Blender pour prévisualiser le rendu, et respect strict des gabarits d'impression grand format.",
          en: "A full visual identity for an arcade cabinet in a retro-futuristic synthwave style: deep purples with neon accents, a 3D Blender model to preview the result, and strict adherence to the large-format print templates.",
        },
      },
      {
        src: Polaroids,
        alt: "Polaroids générés par un script d'action",
        title: { fr: "Script d'action Photoshop", en: "Photoshop action script" },
        desc: {
          fr: "Script qui génère automatiquement des polaroids personnalisés à partir de fichiers RAW : redimensionnement, filtres colorés, équilibrage de la lumière, effets vintage et export.",
          en: "A Photoshop action that turns RAW files into custom polaroids automatically: resizing, colour filters, light balancing, vintage effects and export.",
        },
      },
      {
        src: CameraFx,
        alt: "Effet maquillage digital sur une forme de caméra",
        title: { fr: "Effet « make-up digital »", en: "Digital make-up effect" },
        desc: {
          fr: "À partir d'une simple forme de caméra : dégradés incrustés, lumières internes, textures, motifs et ombres portées, obtenus en combinant calques de réglage, modes de fusion et effets de lumière.",
          en: "Starting from a plain camera shape: inlaid gradients, inner glow, textures, patterns and drop shadows, built by combining adjustment layers, blending modes and lighting effects.",
        },
      },
      {
        src: Island,
        alt: "Carte isométrique de personnalité",
        title: { fr: "Carte isométrique", en: "Isometric map" },
        desc: {
          fr: "Carte isométrique au format A1, construite sur une grille géométrique : un îlot pour mon univers créatif autour du multimédia et deux autres pour mes passions, chacun avec ses symboles et sa palette.",
          en: "An A1 isometric map built on a geometric grid: one island for my creative, multimedia world and two more for my passions, each with its own symbols and palette.",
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
      fr: "Maquette de la page d'accueil, pensée pour la navigation, la hiérarchie visuelle et l'accessibilité.",
      en: "A homepage mockup designed around navigation, visual hierarchy and accessibility.",
    },
    shots: [
      {
        src: "photos/bubble-glow/01",
        alt: "Maquette de la page d'accueil Bubble & Glow",
        title: { fr: "Page d'accueil", en: "Homepage" },
        desc: {
          fr: "La maquette de la page d'accueil de Bubble & Glow, pensée pour la navigation et la lisibilité.",
          en: "The Bubble & Glow homepage mockup, designed for easy navigation and readability.",
        },
      },
      {
        src: "photos/bubble-glow/02",
        alt: "Moodboard Bubble & Glow",
        title: { fr: "Moodboard", en: "Moodboard" },
        desc: {
          fr: "Recherche d'ambiance : palette et univers visuel définis avant la maquette.",
          en: "Mood research: the palette and visual world, defined before the mockup.",
        },
      },
    ],
    tech: [
      { label: "UI / UX", icon: LayoutTemplate },
      { label: "a11y", icon: Shapes },
    ],
    // To show screenshots: export 2–3 images as WebP and add them to `shots`.
    links: [],
  },
];
