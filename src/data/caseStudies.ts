/**
 * Case-study texts (page /projets/:slug), Figma « Final2 » (desktop) and « Final2 · mobile (390) ».
 * Each project is a little level of 5 steps along a glowing path:
 *   1 La mission → 2 Le défi → 3 La démarche → 4 Le résultat → 5 Ce que j'ai gagné.
 * Everything here comes from Ana's own project notes (only shortened and reworded).
 *
 * In titles, the part between *stars* is drawn in the step's highlight colour,
 * e.g. "De la maquette au *back-office*".
 */
import type { Bi } from "./projects";

/** A skill = its round CV logo (file in /public/skills) or, when there is no logo, a letter disc. */
export type SkillKey = keyof typeof SKILLS;
export const SKILLS = {
  figma: { label: "Figma", file: "figma.webp" },
  symfony: { label: "Symfony", file: "symfony.webp" },
  php: { label: "PHP", file: "php.webp" },
  js: { label: "JavaScript", file: "javascript.webp" },
  sass: { label: "Sass", file: "sass.webp" },
  git: { label: "Git", file: "git.webp" },
  github: { label: "GitHub", file: "github.webp" },
  linux: { label: "Linux", file: "linux.svg" },
  apache: { label: "Apache", file: "apache.svg" },
  vue: { label: "Vue.js 3", file: "vue.webp" },
  mariadb: { label: "MariaDB", file: "mariadb.webp" },
  three: { label: "Three.js", file: "threejs.webp" },
  blender: { label: "Blender", file: "blender.svg" },
  unity: { label: "Unity", file: "unity.webp" },
  illustrator: { label: "Illustrator", file: "illustrator.svg" },
  leaflet: { label: "Leaflet.js", file: "leaflet.svg" },
  jwt: { label: "JWT", file: "jwt.svg" },
  co2: { label: "API Impact CO₂", file: "co2.svg" },
  chart: { label: "Chart.js", file: "chartjs.svg" },
  apex: { label: "ApexCharts", file: "apex.svg" },
  csharp: { label: "C#", file: "csharp.svg" },
  webgl: { label: "WebGL", file: "webgl.svg" },
  sql: { label: "API / SQL", file: "sql.svg" },
  vizcom: { label: "Vizcom", file: "vizcom.svg" },
  draco: { label: "Draco", file: "draco.svg" },
  glb: { label: "GLB / glTF", file: "gltf.svg" },
  json: { label: "JSON", file: "json.svg" },
  https: { label: "HTTPS", file: "https.svg" },
  discord: { label: "Discord API", file: "discord.svg" },
  hermes: { label: "Hermes Agent", file: "hermes.svg" },
  mcp: { label: "MCP", file: "mcp.svg" },
  systemd: { label: "systemd", file: "systemd.svg" },
  python: { label: "Python", file: "python.svg" },
  gtfs: { label: "GTFS / GTFS-RT", file: "gtfs.svg" },
  shortcuts: { label: "iOS Shortcuts", file: "shortcuts.svg" },
  openrouter: { label: "OpenRouter", file: "openrouter.svg" },
} satisfies Record<string, { label: string; file?: string; letter?: string }>;

/** A skill used in a step, with an optional short note ("Git · fusion à la main"). */
export type UsedSkill = SkillKey | { k: SkillKey; note: Bi };

export type CaseStudy = {
  kind: Bi; // badge of the hero card, e.g. "UI/UX · Web"
  title: Bi; // with *highlight*
  logos: SkillKey[]; // the round "objects" of the hero card (max 4)
  /** what Ana says on checkpoint 2 */
  bubble: Bi;
  /** what Ana says on the other checkpoints (index = step: 0, 2, 3, 4); missing ones use the common lines from i18n */
  lines?: Partial<Record<0 | 2 | 3 | 4, Bi>>;
  mission: { title: Bi; text: Bi; role: Bi; team: Bi; context: Bi; duration?: Bi; skills: UsedSkill[] };
  challenge: { title: Bi; text: Bi; skills: UsedSkill[] };
  approach: { title: Bi; quests: Bi[]; skills: UsedSkill[] };
  result: { title: Bi; url?: string; wins: Bi[]; skills: UsedSkill[] };
  gained: { tech: SkillKey[]; soft: { name: Bi; text: Bi } };
};

/*
 * Writing rule: each step says something new. The bubble, the title, the text and the
 * "what I learned" line of a project never repeat the same idea, and titles vary in shape
 * from one project to the next.
 */
export const CASE_STUDIES: Record<string, CaseStudy> = {
  /* ------------------------------------------------------------------ */
  "eco-carbone": {
    kind: { fr: "Full-stack · Web", en: "Full-stack · Web" },
    title: { fr: "Eco *Carbone*", en: "Eco *Carbone*" },
    logos: ["vue", "symfony", "mariadb", "sass"],
    bubble: {
      fr: "Un vrai casse-tête d'unités et de facteurs d'émission !",
      en: "A real puzzle of units and emission factors!",
    },
    lines: {
      0: { fr: "Mon premier projet full-stack, c'est parti !", en: "My first full-stack project, let's go!" },
      2: { fr: "Les briques que j'ai codées :", en: "The pieces I built:" },
      3: { fr: "Vous pouvez l'essayer en ligne !", en: "You can try it online!" },
      4: { fr: "Ce que je retiens de ce projet :", en: "What I took away from this one:" },
    },
    mission: {
      title: { fr: "Rendre l'empreinte carbone *concrète*", en: "Making a carbon footprint *tangible*" },
      text: {
        fr: "Une application pour noter ses trajets et ses repas, et voir le CO₂ qu'ils représentent. Le but : donner envie d'y revenir chaque jour.",
        en: "An app for logging your trips and meals and seeing how much CO₂ they produce. The aim was to make people want to come back every day.",
      },
      role: { fr: "développeuse full-stack", en: "full-stack developer" },
      team: { fr: "projet en équipe", en: "team project" },
      context: { fr: "projet universitaire (BUT MMI)", en: "university project (BUT MMI)" },
      skills: ["vue", "symfony"],
    },
    challenge: {
      title: { fr: "Rapide à remplir, *des chiffres justes*", en: "Quick to log, *accurate numbers*" },
      text: {
        fr: "Enregistrer une activité devait prendre quelques secondes, et le calcul derrière devait rester fiable, quel que soit le mode de transport ou l'aliment.",
        en: "Recording an activity had to take seconds, and the calculation behind it had to stay reliable, whatever the means of transport or the food.",
      },
      skills: [{ k: "co2", note: { fr: "données ADEME", en: "ADEME data" } }],
    },
    approach: {
      title: { fr: "Le back, le front *et la sécurité*", en: "Back end, front end *and security*" },
      quests: [
        { fr: "La base de données et l'API avec Symfony et MariaDB (utilisateurs, activités)", en: "The database and API with Symfony and MariaDB (users, activities)" },
        { fr: "Les facteurs d'émission récupérés depuis l'API publique Impact CO₂ de l'ADEME", en: "Emission factors fetched from ADEME's public Impact CO₂ API" },
        { fr: "Un formulaire en plusieurs étapes, développé avec Vue.js 3", en: "A multi-step form built with Vue.js 3" },
        { fr: "Une connexion sécurisée (jetons JWT) et des pages réservées aux membres", en: "Secure login with JWT tokens and members-only pages" },
      ],
      skills: ["symfony", "mariadb", "co2", "vue", "jwt"],
    },
    result: {
      title: { fr: "En ligne, sur *mon propre serveur*", en: "Live, on *my own server*" },
      url: "https://sae401.mmi24g15.mmi-troyes.fr/",
      wins: [
        { fr: "Un tableau de bord avec graphiques jour, semaine, mois et année", en: "A dashboard with daily, weekly, monthly and yearly charts" },
        { fr: "Des objectifs quotidiens, à la manière de Duolingo", en: "Daily goals, Duolingo-style" },
        { fr: "De l'XP et des badges sur le profil", en: "XP and badges on your profile" },
      ],
      skills: [{ k: "linux", note: { fr: "VPS", en: "VPS" } }, "apex"],
    },
    gained: {
      tech: ["vue", "symfony", "mariadb", "co2", "jwt", "apex", "sass", "linux"],
      soft: {
        name: { fr: "Vision d'ensemble", en: "Big-picture thinking" },
        text: { fr: "comprendre comment chaque partie d'une application dépend des autres", en: "understanding how each part of an app depends on the others" },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  sae301: {
    kind: { fr: "Site web · Symfony", en: "Website · Symfony" },
    title: { fr: "Bubble *& Glow*", en: "Bubble *& Glow*" },
    logos: ["figma", "symfony", "js", "sass"],
    bubble: {
      fr: "Ici, gros conflit Git : j'ai fusionné à la main le code de toute l'équipe !",
      en: "A big Git conflict on this one: I merged the whole team's code by hand!",
    },
    lines: {
      0: { fr: "Direction l'institut de beauté !", en: "Off to the beauty salon!" },
      2: { fr: "Les pages dont je me suis occupée :", en: "The pages I took care of:" },
      3: { fr: "Le site est en ligne, allez y faire un tour !", en: "The site is live, take a look around!" },
      4: { fr: "Et ce que j'en garde :", en: "And what I keep from it:" },
    },
    mission: {
      title: { fr: "Un institut de beauté *qui se déplace*", en: "A beauty salon *that comes to you*" },
      text: {
        fr: "Un site pour découvrir les prestations d'une esthéticienne à domicile, puis réserver en quelques clics.",
        en: "A website where visitors browse an at-home beautician's treatments, then book in a few clicks.",
      },
      role: { fr: "développeuse Symfony, wireframe de l'accueil", en: "Symfony developer, homepage wireframe" },
      team: { fr: "projet en équipe", en: "team project" },
      context: { fr: "projet universitaire (BUT MMI)", en: "university project (BUT MMI)" },
      skills: [{ k: "figma", note: { fr: "wireframe", en: "wireframe" } }, "symfony"],
    },
    challenge: {
      title: { fr: "Un parcours simple, *un code partagé*", en: "A simple journey, *a shared codebase*" },
      text: {
        fr: "Le parcours devait rester simple pour le visiteur, alors que chacun développait ses pages de son côté.",
        en: "The journey had to stay simple for visitors, while each of us was building our own pages separately.",
      },
      skills: [{ k: "git", note: { fr: "travail à plusieurs", en: "teamwork" } }],
    },
    approach: {
      title: { fr: "Ma part *du site*", en: "My part *of the site*" },
      quests: [
        { fr: "Le wireframe de la page d'accueil, sur Figma", en: "The homepage wireframe in Figma" },
        { fr: "Les pages Accueil, Contact et « Zone de déplacement », développées avec Symfony", en: "The Home, Contact and Service Area pages, built with Symfony" },
        { fr: "Dans l'espace d'administration, une carte Leaflet qui affiche les adresses des clients", en: "In the admin area, a Leaflet map of client addresses" },
      ],
      skills: ["figma", "symfony", "php", "js", "leaflet", "sass"],
    },
    result: {
      title: { fr: "Un site *en production*", en: "A site *in production*" },
      url: "https://sae301.mmi24g15.mmi-troyes.fr/",
      wins: [
        { fr: "Déployé sur mon VPS Linux", en: "Deployed on my Linux VPS" },
        { fr: "Le passage à PHP 8.2", en: "Upgraded to PHP 8.2" },
        { fr: "Les erreurs serveur corrigées", en: "Server errors fixed" },
      ],
      skills: [{ k: "linux", note: { fr: "VPS", en: "VPS" } }, { k: "php", note: { fr: "8.2", en: "8.2" } }],
    },
    gained: {
      tech: ["figma", "symfony", "php", "js", "leaflet", "sass", "git", "linux"],
      soft: {
        name: { fr: "Esprit d'équipe", en: "Teamwork" },
        text: { fr: "trouver une solution quand le code des uns casse celui des autres", en: "finding a fix when one person's code breaks someone else's" },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  "sugar-sphere": {
    kind: { fr: "Jeu vidéo · Unity", en: "Video game · Unity" },
    title: { fr: "Sugar *Sphere*", en: "Sugar *Sphere*" },
    logos: ["unity", "blender", "figma", "illustrator"],
    bubble: {
      fr: "Une vraie course contre la montre… Défi relevé !",
      en: "A real race against the clock… Challenge accepted!",
    },
    lines: {
      0: { fr: "Prêts à jouer ? La mission d'abord !", en: "Ready to play? Mission first!" },
      2: { fr: "Le travail en coulisses :", en: "Behind the scenes:" },
      3: { fr: "Essayez de battre le classement !", en: "Try to top the leaderboard!" },
      4: { fr: "Beaucoup appris en route !", en: "Lots learned along the way!" },
    },
    mission: {
      title: { fr: "Mon premier jeu *Unity*", en: "My first *Unity* game" },
      text: {
        fr: "Tout est parti d'un cours de création de jeux sur le thème de la sphère. Je l'ai ensuite poursuivi pour le Festival MMI, qui réunit les étudiants MMI de toute la France. Le jeu se déroule dans un univers de bonbons inspiré des Mondes de Ralph.",
        en: "It started in a game design class on the theme of spheres. I then kept working on it for Festival MMI, which brings together MMI students from all over France. The game is set in a candy world inspired by Wreck-It Ralph.",
      },
      role: { fr: "développement Unity, interface, API et sons", en: "Unity development, UI, API and sound" },
      team: { fr: "projet de cours, poursuivi en solo", en: "class project, then continued solo" },
      context: { fr: "Festival MMI (festival national des étudiants MMI)", en: "Festival MMI (a national festival for MMI students)" },
      duration: { fr: "3 jours en plus du cours", en: "3 extra days after the class" },
      skills: ["unity", "csharp"],
    },
    challenge: {
      title: { fr: "Un exercice *à transformer en vrai jeu*", en: "An exercise *to turn into a real game*" },
      text: {
        fr: "Le jeu devait être présentable au public et accessible aussi bien sur ordinateur que sur téléphone.",
        en: "The game had to be ready for the public and work on desktop as well as on mobile.",
      },
      skills: [{ k: "webgl", note: { fr: "navigateur", en: "browser" } }],
    },
    approach: {
      title: { fr: "Du code, des maquettes *et des sons*", en: "Code, mockups *and sound*" },
      quests: [
        { fr: "Une API et une base de données : le score est envoyé automatiquement au classement", en: "An API and a database that send each score to the leaderboard automatically" },
        { fr: "L'interface : maquettes sur Figma, icônes de bonus sur Illustrator, objets 3D sur Blender", en: "The interface: mockups in Figma, power-up icons in Illustrator and 3D objects in Blender" },
        { fr: "Les écrans du jeu et les effets sonores (pièces, bonus)", en: "The game screens and sound effects (coins, power-ups)" },
      ],
      skills: ["unity", "csharp", "sql", "figma", "illustrator", "blender"],
    },
    result: {
      title: { fr: "Jouable dans le *navigateur*", en: "Playable in the *browser*" },
      url: "https://mmi24g15.mmi-troyes.fr/sugar_sphere/",
      wins: [
        { fr: "Terminé dans les délais", en: "Finished on schedule" },
        { fr: "Des commandes tactiles avec un joystick à l'écran", en: "Touch controls with an on-screen joystick" },
        { fr: "Un classement en ligne commun à tous les joueurs", en: "An online leaderboard shared by all players" },
      ],
      skills: ["webgl", "sql"],
    },
    gained: {
      tech: ["unity", "csharp", "webgl", "sql", "figma", "illustrator", "blender"],
      soft: {
        name: { fr: "Minutie", en: "Attention to detail" },
        text: { fr: "replacer à la main chaque bouton dessiné sur Figma", en: "placing every button designed in Figma by hand" },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  sae402: {
    kind: { fr: "BD interactive · 3D web", en: "Interactive comic · 3D web" },
    title: { fr: "L'arbre *magique*", en: "The Magic *Tree*" },
    logos: ["three", "blender", "js", "vizcom"],
    bubble: {
      fr: "Au début, le choix de la 3D a été critiqué. Nous l'avons défendu jusqu'au bout !",
      en: "Going 3D was criticised at first. We stuck with it to the end!",
    },
    lines: {
      0: { fr: "Bienvenue dans la forêt !", en: "Welcome to the forest!" },
      2: { fr: "Comment le décor a pris vie :", en: "How the set came to life:" },
      3: { fr: "À vous d'explorer !", en: "Your turn to explore!" },
      4: { fr: "Ce que j'en retiens :", en: "What I learned from it:" },
    },
    mission: {
      title: { fr: "Les saisons, *à hauteur d'enfant*", en: "The seasons, *through a child's eyes*" },
      text: {
        fr: "Un arbre traverse les quatre saisons. L'enfant fait tourner la scène et clique sur les animaux pour découvrir la faune locale à travers de courtes BD.",
        en: "A tree goes through the four seasons. Children rotate the scene and tap the animals to meet local wildlife through short comic strips.",
      },
      role: { fr: "responsable 3D et interface", en: "3D and interface lead" },
      team: { fr: "projet en équipe", en: "team project" },
      context: { fr: "projet universitaire (BUT MMI)", en: "university project (BUT MMI)" },
      skills: ["three"],
    },
    challenge: {
      title: { fr: "Oser la 3D, *sans longue attente*", en: "Going 3D, *without long loading times*" },
      text: {
        fr: "Une BD en 3D sortait du format attendu, et les scènes animées devaient malgré tout se charger rapidement sur le web.",
        en: "A 3D comic wasn't the expected format, and the animated scenes still had to load quickly on the web.",
      },
      skills: [{ k: "draco", note: { fr: "compression", en: "compression" } }],
    },
    approach: {
      title: { fr: "Un décor *construit pas à pas*", en: "A set *built step by step*" },
      quests: [
        { fr: "Des croquis pour poser la composition", en: "Sketches to set up the composition" },
        { fr: "Les décors sur Blender et Vizcom, et un squelette pour animer les animaux, comme le renard", en: "The sets in Blender and Vizcom, plus a rig to animate animals such as the fox" },
        { fr: "Les scènes, les lumières et l'introduction animée avec Three.js", en: "The scenes, lighting and animated intro in Three.js" },
      ],
      skills: ["blender", "vizcom", "three", "js", "draco"],
    },
    result: {
      title: { fr: "Une 3D *légère* pour le web", en: "*Lightweight* 3D for the web" },
      url: "https://sae402.mmi24g15.mmi-troyes.fr/",
      wins: [
        { fr: "Des modèles compressés avec Draco, sans perte visible", en: "Models compressed with Draco, with no visible loss" },
        { fr: "Une exploration à 360°", en: "360° exploration" },
        { fr: "Un arbre qui pousse sous vos yeux, de la graine à la floraison", en: "A tree that grows before your eyes, from seed to full bloom" },
      ],
      skills: ["draco", "three"],
    },
    gained: {
      tech: ["three", "js", "blender", "vizcom", "draco"],
      soft: {
        name: { fr: "Audace", en: "Boldness" },
        text: { fr: "proposer une idée différente et la mener à bien", en: "pitching a different idea and seeing it through" },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  h005: {
    kind: { fr: "3D web · Three.js", en: "3D web · Three.js" },
    title: { fr: "Salle *H005*", en: "Room *H005*" },
    logos: ["three", "blender", "js", "vizcom"],
    bubble: {
      fr: "Une salle tirée au sort, à recréer en 3D, toute seule !",
      en: "A room drawn at random, to rebuild in 3D on my own!",
    },
    lines: {
      0: { fr: "La salle H005 vous attend !", en: "Room H005 is waiting for you!" },
      2: { fr: "Les étapes de la construction :", en: "How I built it:" },
      3: { fr: "Entrez, c'est ouvert !", en: "Come in, it's open!" },
      4: { fr: "Ce que ce projet m'a appris :", en: "What this project taught me:" },
    },
    mission: {
      title: { fr: "Une salle de cours, *visitable en ligne*", en: "A classroom, *open to visit online*" },
      text: {
        fr: "Modéliser la salle H005 de mon IUT et en faire une visite interactive, directement dans le navigateur.",
        en: "Model room H005 at my university and turn it into an interactive tour that runs in the browser.",
      },
      role: { fr: "modélisation 3D et développement Three.js", en: "3D modelling and Three.js development" },
      team: { fr: "projet individuel", en: "solo project" },
      context: { fr: "projet de cours (BUT MMI)", en: "coursework (BUT MMI)" },
      skills: ["blender", "three"],
    },
    challenge: {
      title: { fr: "Ressemblant, *sans être trop lourd*", en: "Realistic, *without the weight*" },
      text: {
        fr: "Il fallait reproduire la lumière, les textures et le mobilier d'une vraie salle, sans que la scène devienne trop longue à charger.",
        en: "I had to recreate the lighting, textures and furniture of a real room without making the scene too slow to load.",
      },
      skills: [{ k: "glb", note: { fr: "modèle léger", en: "lightweight model" } }],
    },
    approach: {
      title: { fr: "Une photo 360° *comme point de départ*", en: "A 360° photo *as the starting point*" },
      quests: [
        { fr: "Une photo à 360° de la salle comme référence", en: "A 360° photo of the room as a reference" },
        { fr: "La salle et le mobilier sur Blender, en formes simples, avec des textures créées sur Vizcom", en: "The room and furniture in Blender, kept to simple shapes, with textures made in Vizcom" },
        { fr: "La lumière des fenêtres et une caméra que l'on fait pivoter à la souris ou au doigt", en: "Daylight from the windows and a camera you rotate with the mouse or a finger" },
      ],
      skills: ["blender", "vizcom", "three", "js"],
    },
    result: {
      title: { fr: "Ana, *votre guide virtuelle*", en: "Ana, *your virtual guide*" },
      url: "https://mmi24g15.mmi-troyes.fr/travaux/wr405d/",
      wins: [
        { fr: "Un écran de chargement pendant l'arrivée des modèles", en: "A loading screen while the models load" },
        { fr: "Un avatar 3D à mon image", en: "A 3D avatar of me" },
        { fr: "Trois fiches d'information, ouvertes d'un clic sur l'avatar", en: "Three info panels, opened with a click on the avatar" },
      ],
      skills: ["three", "glb"],
    },
    gained: {
      tech: ["blender", "vizcom", "three", "js", "glb"],
      soft: {
        name: { fr: "Autonomie", en: "Independence" },
        text: { fr: "organiser mon temps sans personne pour me relancer", en: "managing my time with no one to keep me on track" },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  dataviz: {
    kind: { fr: "Données · Open Data", en: "Data · Open Data" },
    title: { fr: "Femmes *& médias*", en: "Women *in the Media*" },
    logos: ["js", "apache", "github", "json"],
    bubble: {
      fr: "Pas une minute à perdre : nous nous sommes organisés dès la première heure !",
      en: "No time to lose: we got organised from the very first hour!",
    },
    lines: {
      0: { fr: "Place aux données !", en: "Over to the data!" },
      2: { fr: "Ma part du travail :", en: "My share of the work:" },
      3: { fr: "Le site est à voir en ligne.", en: "The site is live, have a look." },
      4: { fr: "Ce que ce sprint m'a appris :", en: "What this sprint taught me:" },
    },
    mission: {
      title: { fr: "La parité à l'écran, *en chiffres*", en: "On-screen parity, *in numbers*" },
      text: {
        fr: "Un défi de l'Open Data University : montrer sur un site l'évolution de la place des femmes dans les médias audiovisuels français.",
        en: "An Open Data University challenge: build a website showing how women's representation in French broadcast media has changed.",
      },
      role: { fr: "serveur, données et intégration web", en: "server, data and front-end integration" },
      team: { fr: "projet en équipe", en: "team project" },
      context: { fr: "projet universitaire (BUT MMI)", en: "university project (BUT MMI)" },
      duration: { fr: "3 jours", en: "3 days" },
      skills: ["js"],
    },
    challenge: {
      title: { fr: "Des données brutes, *à trier d'abord*", en: "Raw data, *to sort out first*" },
      text: {
        fr: "Les données n'étaient pas exploitables telles quelles : il fallait les nettoyer avant de pouvoir tracer le moindre graphique.",
        en: "The data couldn't be used as it was: it had to be cleaned before we could draw a single chart.",
      },
      skills: [{ k: "json", note: { fr: "nettoyage", en: "cleaning" } }],
    },
    approach: {
      title: { fr: "Tout installer *en 72 heures*", en: "Everything set up *in 72 hours*" },
      quests: [
        { fr: "Le dépôt GitHub, le serveur Apache, le HTTPS et le nom de domaine", en: "The GitHub repository, the Apache server, HTTPS and the domain name" },
        { fr: "Le nettoyage et la vérification des données", en: "Cleaning and checking the data" },
        { fr: "Des graphiques en JavaScript (Chart.js), générés à partir des fichiers JSON", en: "Charts built in JavaScript (Chart.js) from the JSON files" },
      ],
      skills: ["github", "apache", "https", "json", "js", "chart"],
    },
    result: {
      title: { fr: "Une réutilisation *officielle*", en: "An *official* reuse" },
      url: "https://sae303.mmi24g15.mmi-troyes.fr/",
      wins: [
        { fr: "Référencé sur data.gouv.fr, la plateforme des données publiques", en: "Listed on data.gouv.fr, France's open data platform" },
        { fr: "Un site en ligne, sécurisé en HTTPS", en: "A live site, secured with HTTPS" },
        { fr: "Des visualisations lisibles par tous", en: "Visualisations anyone can read" },
      ],
      skills: ["apache", "github"],
    },
    gained: {
      tech: ["js", "chart", "json", "apache", "https", "github"],
      soft: {
        name: { fr: "Rapidité", en: "Speed" },
        text: { fr: "trancher vite tout en gardant le cap du projet", en: "deciding fast while keeping the project on course" },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  "student-assistant": {
    kind: { fr: "Personnel · Linux & automatisation", en: "Linux & Automation · Personal" },
    title: { fr: "Student *Assistant*", en: "Student *Assistant*" },
    logos: ["linux", "python", "discord", "mcp"],
    bubble: {
      fr: "1 Go de RAM pour tout faire tourner… il a fallu ruser !",
      en: "1 GB of RAM to run it all… I had to get clever!",
    },
    lines: {
      0: { fr: "Cette fois, c'est un projet perso !", en: "This one's a personal project!" },
      2: { fr: "Comment je l'ai construit :", en: "How I built it:" },
      3: { fr: "Il tourne en ce moment même.", en: "It's running right now." },
      4: { fr: "Ce que ce projet m'a apporté :", en: "What this project gave me:" },
    },
    mission: {
      title: { fr: "Un assistant *pour ma vie d'étudiante*", en: "An assistant *for my student life*" },
      text: {
        fr: "Mes cours changent souvent d'horaire ou de salle, et chaque soir je me demandais à quelle heure me lever et quel bus prendre. J'ai voulu un seul endroit pour poser ces questions, depuis mon téléphone. Une camarade de classe l'utilise aussi, avec un accès limité.",
        en: "My classes often change time or room, and every evening I had to work out when to get up and which bus to take. I wanted one place to ask those questions, right from my phone. A classmate uses it too, with restricted access.",
      },
      role: { fr: "serveur, développement et sécurité", en: "server, development and security" },
      team: { fr: "projet personnel", en: "personal project" },
      context: { fr: "en dehors des cours", en: "outside of class" },
      skills: ["hermes", "discord"],
    },
    challenge: {
      title: { fr: "Fiable sur *1 Go de RAM*", en: "Reliable on *1 GB of RAM*" },
      text: {
        fr: "Mon VPS gelait et son disque était plein. L'assistant devait pourtant tourner jour et nuit à côté de mes sites, et le réveil ne pouvait pas dépendre d'un modèle d'IA gratuit, parfois lent ou indisponible.",
        en: "My VPS kept freezing and its disk was full. Yet the assistant had to run day and night next to my websites, and the alarm couldn't depend on a free AI model that is sometimes slow or unavailable.",
      },
      skills: [{ k: "linux", note: { fr: "swap, disque", en: "swap, disk" } }, { k: "openrouter", note: { fr: "modèle gratuit", en: "free model" } }],
    },
    approach: {
      title: { fr: "L'IA seulement là où *elle sert*", en: "AI only where *it helps*" },
      quests: [
        { fr: "Un serveur MCP en Python qui donne à l'agent mes cours, mes rendus et les bus, sans jamais lui montrer une clé d'API", en: "A Python MCP server that gives the agent my classes, deadlines and buses, without ever showing it an API key" },
        { fr: "Les bus en open data (GTFS et temps réel), réduits à 300 trajets dans un cache de 56 Ko", en: "Bus open data (GTFS and real time), cut down to 300 trips in a 56 KB cache" },
        { fr: "Le réveil et les messages du matin en scripts Python lancés par des timers systemd, sans IA", en: "The alarm and morning messages as Python scripts run by systemd timers, with no AI involved" },
        { fr: "Sur Discord, l'agent n'a ni terminal ni accès aux fichiers : l'administration se fait en SSH", en: "On Discord, the agent has no terminal and no file access: server admin goes through SSH" },
      ],
      skills: ["python", "mcp", "gtfs", "systemd", "shortcuts", "apache"],
    },
    result: {
      title: { fr: "Debout à l'heure, *chaque matin*", en: "Up on time, *every morning*" },
      wins: [
        { fr: "Une vraie alarme sur l'iPhone, deux heures avant le premier cours", en: "A real iPhone alarm, two hours before the first class" },
        { fr: "Un message « pars maintenant » avec le bus à prendre et son retard", en: "A \"leave now\" message with the bus to take and its delay" },
        { fr: "Une alerte la nuit si mon premier cours change", en: "An overnight alert if my first class changes" },
      ],
      skills: ["shortcuts", { k: "discord", note: { fr: "messages privés", en: "private messages" } }],
    },
    gained: {
      tech: ["linux", "systemd", "python", "mcp", "gtfs", "discord", "shortcuts", "apache"],
      soft: {
        name: { fr: "Prise d'initiative", en: "Initiative" },
        text: { fr: "repérer un problème du quotidien et construire un outil pour le résoudre", en: "spotting an everyday problem and building a tool to solve it" },
      },
    },
  },
};
