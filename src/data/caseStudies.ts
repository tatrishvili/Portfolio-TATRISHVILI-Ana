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
  leaflet: { label: "Leaflet.js", letter: "L" },
  jwt: { label: "JWT", letter: "J" },
  co2: { label: "API Impact CO₂", letter: "A" },
  chart: { label: "Chart.js", letter: "C" },
  apex: { label: "ApexCharts", letter: "A" },
  csharp: { label: "C#", letter: "C#" },
  webgl: { label: "WebGL", letter: "W" },
  sql: { label: "API / SQL", letter: "S" },
  vizcom: { label: "Vizcom", letter: "V" },
  draco: { label: "Draco", letter: "D" },
  glb: { label: "GLB / glTF", letter: "G" },
  json: { label: "JSON", letter: "{ }" },
  https: { label: "HTTPS", letter: "H" },
} satisfies Record<string, { label: string; file?: string; letter?: string }>;

/** A skill used in a step, with an optional short note ("Git · fusion à la main"). */
export type UsedSkill = SkillKey | { k: SkillKey; note: Bi };

export type CaseStudy = {
  kind: Bi; // badge of the hero card, e.g. "UI/UX · Web"
  title: Bi; // with *highlight*
  logos: SkillKey[]; // the round "objects" of the hero card (max 4)
  /** what Ana says on checkpoint 2 (the other steps use the common lines from i18n) */
  bubble: Bi;
  mission: { title: Bi; text: Bi; role: Bi; team: Bi; context: Bi; duration?: Bi; skills: UsedSkill[] };
  challenge: { title: Bi; text: Bi; skills: UsedSkill[] };
  approach: { title: Bi; quests: Bi[]; skills: UsedSkill[] };
  result: { title: Bi; url?: string; wins: Bi[]; skills: UsedSkill[] };
  gained: { tech: SkillKey[]; soft: { name: Bi; text: Bi } };
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  /* ------------------------------------------------------------------ */
  "eco-carbone": {
    kind: { fr: "Full-stack · Web", en: "Full-stack · Web" },
    title: { fr: "Eco *Carbone*", en: "Eco *Carbone*" },
    logos: ["vue", "symfony", "mariadb", "sass"],
    bubble: {
      fr: "Mon premier projet full-stack, de la base de données jusqu'à la mise en ligne !",
      en: "My first full-stack project, from the database all the way to launch!",
    },
    mission: {
      title: { fr: "Rendre l'empreinte carbone concrète", en: "Making a carbon footprint tangible" },
      text: {
        fr: "Une application pour noter ses trajets et ses repas, et voir le CO₂ qu'ils représentent. L'objectif : donner envie d'y revenir chaque jour.",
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
        fr: "Noter une activité devait prendre quelques secondes, et les chiffres de CO₂ derrière devaient être fiables, qu'il s'agisse d'un trajet en voiture ou d'un repas.",
        en: "Logging an activity had to take seconds, and the CO₂ figures behind it had to be reliable, whether for a car trip or a meal.",
      },
      skills: [{ k: "co2", note: { fr: "chiffres fiables", en: "reliable figures" } }],
    },
    approach: {
      title: { fr: "De la base de données *à l'écran*", en: "From database *to screen*" },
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
        { fr: "L'application fonctionne de bout en bout", en: "The app works end to end" },
        { fr: "Des objectifs quotidiens, à la manière de Duolingo", en: "Daily goals, Duolingo-style" },
        { fr: "De l'XP et des badges sur le profil", en: "XP and badges on your profile" },
      ],
      skills: [{ k: "linux", note: { fr: "VPS", en: "VPS" } }, "apex"],
    },
    gained: {
      tech: ["vue", "symfony", "mariadb", "co2", "jwt", "apex", "sass", "linux"],
      soft: {
        name: { fr: "Vision d'ensemble", en: "Big-picture thinking" },
        text: { fr: "faire fonctionner toutes les briques ensemble, de façon sécurisée", en: "getting every piece to work together securely" },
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
    mission: {
      title: { fr: "Réserver une prestation en quelques clics", en: "Book a treatment in a few clicks" },
      text: {
        fr: "Le site d'un institut de beauté à domicile : on découvre les prestations, puis on réserve en quelques clics.",
        en: "A website for an at-home beauty service: visitors browse the treatments, then book in a few clicks.",
      },
      role: { fr: "développeuse Symfony, wireframe de l'accueil", en: "Symfony developer, homepage wireframe" },
      team: { fr: "projet en équipe", en: "team project" },
      context: { fr: "projet universitaire (BUT MMI)", en: "university project (BUT MMI)" },
      skills: [{ k: "figma", note: { fr: "wireframe", en: "wireframe" } }, "symfony"],
    },
    challenge: {
      title: { fr: "Une réservation simple, *un code à réunir*", en: "Simple booking, *one shared codebase*" },
      text: {
        fr: "La réservation devait rester simple pour le visiteur. En fin de projet, il fallait aussi réunir le code de toute l'équipe sans rien casser.",
        en: "Booking had to stay simple for visitors. At the end of the project, the whole team's code also had to be merged without breaking anything.",
      },
      skills: [{ k: "git", note: { fr: "fusion à la main", en: "merged by hand" } }],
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
      title: { fr: "En ligne, sur *mon propre serveur*", en: "Live, on *my own server*" },
      url: "https://sae301.mmi24g15.mmi-troyes.fr/",
      wins: [
        { fr: "Le code de toute l'équipe fusionné", en: "The whole team's code merged" },
        { fr: "Le passage à PHP 8.2", en: "Upgraded to PHP 8.2" },
        { fr: "Les erreurs serveur corrigées", en: "Server errors fixed" },
      ],
      skills: [{ k: "linux", note: { fr: "VPS", en: "VPS" } }, { k: "php", note: { fr: "8.2", en: "8.2" } }],
    },
    gained: {
      tech: ["figma", "symfony", "php", "js", "leaflet", "sass", "git", "linux"],
      soft: {
        name: { fr: "Esprit d'équipe", en: "Teamwork" },
        text: { fr: "réunir le code de chacun et remettre le site en marche", en: "bringing everyone's code together and getting the site running again" },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  "sugar-sphere": {
    kind: { fr: "Jeu vidéo · Unity", en: "Video game · Unity" },
    title: { fr: "Sugar *Sphere*", en: "Sugar *Sphere*" },
    logos: ["unity", "blender", "figma", "illustrator"],
    bubble: {
      fr: "Trois jours pour en faire un vrai jeu, prêt pour le public. Défi relevé !",
      en: "Three days to turn it into a real game, ready for players. Challenge accepted!",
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
      title: { fr: "Trois jours, *ordinateur et mobile*", en: "Three days, *desktop and mobile*" },
      text: {
        fr: "J'avais trois jours pour transformer un exercice de cours en un jeu présentable au public, sur ordinateur comme sur téléphone.",
        en: "I had three days to turn a class exercise into a game I could show the public, on desktop and on mobile.",
      },
      skills: [{ k: "webgl", note: { fr: "navigateur", en: "browser" } }],
    },
    approach: {
      title: { fr: "Du score *à l'interface*", en: "From scores *to interface*" },
      quests: [
        { fr: "Une API et une base de données : le score est envoyé automatiquement au classement", en: "An API and a database that send each score to the leaderboard automatically" },
        { fr: "L'interface : maquettes sur Figma, icônes de bonus sur Illustrator, objets 3D sur Blender", en: "The interface: mockups in Figma, power-up icons in Illustrator and 3D objects in Blender" },
        { fr: "Les écrans du jeu et les sons (pièces, bonus)", en: "The game screens and sound effects (coins, power-ups)" },
      ],
      skills: ["unity", "csharp", "sql", "figma", "illustrator", "blender"],
    },
    result: {
      title: { fr: "Jouable dans le *navigateur*", en: "Playable in the *browser*" },
      url: "https://mmi24g15.mmi-troyes.fr/sugar_sphere/",
      wins: [
        { fr: "Fonctionne sur ordinateur et sur téléphone", en: "Runs on desktop and mobile" },
        { fr: "Un joystick tactile sur téléphone", en: "An on-screen joystick for touch screens" },
        { fr: "Un classement en ligne commun à tous les joueurs", en: "An online leaderboard shared by all players" },
      ],
      skills: ["webgl", "sql"],
    },
    gained: {
      tech: ["unity", "csharp", "webgl", "sql", "figma", "illustrator", "blender"],
      soft: {
        name: { fr: "Minutie", en: "Attention to detail" },
        text: { fr: "replacer à la main chaque bouton issu des maquettes Figma", en: "placing every button from the Figma mockups by hand" },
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
    mission: {
      title: { fr: "Une BD interactive *en 3D*", en: "An interactive comic *in 3D*" },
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
        fr: "La 3D sortait du format attendu, et ce choix a d'abord été critiqué. Il fallait aussi que des scènes animées se chargent rapidement sur le web.",
        en: "3D wasn't the expected format, and the choice was criticised at first. The animated scenes also had to load quickly on the web.",
      },
      skills: [{ k: "draco", note: { fr: "compression", en: "compression" } }],
    },
    approach: {
      title: { fr: "Du croquis *à Three.js*", en: "From sketch *to Three.js*" },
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
        { fr: "Des modèles 3D compressés avec Draco", en: "3D models compressed with Draco" },
        { fr: "Bien plus légers, sans perte visible", en: "Much smaller files with no visible loss" },
        { fr: "Quatre saisons à explorer à 360°", en: "Four seasons to explore in 360°" },
      ],
      skills: ["draco", "three"],
    },
    gained: {
      tech: ["three", "js", "blender", "vizcom", "draco"],
      soft: {
        name: { fr: "Audace", en: "Boldness" },
        text: { fr: "oser sortir du cadre pour aller plus loin", en: "stepping outside the brief to go further" },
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
    mission: {
      title: { fr: "Une vraie salle, *à visiter en 3D*", en: "A real room, *to visit in 3D*" },
      text: {
        fr: "Recréer en 3D la salle H005 de mon IUT, tirée au sort, et la rendre visitable dans le navigateur.",
        en: "Rebuild room H005 at my university in 3D (it was drawn at random) and make it explorable in the browser.",
      },
      role: { fr: "modélisation 3D et développement Three.js", en: "3D modelling and Three.js development" },
      team: { fr: "projet individuel", en: "solo project" },
      context: { fr: "projet de cours (BUT MMI)", en: "coursework (BUT MMI)" },
      skills: ["blender", "three"],
    },
    challenge: {
      title: { fr: "Fidèle à la vraie salle, *léger pour le web*", en: "True to the real room, *light enough for the web*" },
      text: {
        fr: "Il fallait reproduire la lumière, les textures et le mobilier d'une vraie salle, sans que la scène devienne trop lourde à charger.",
        en: "I had to recreate the lighting, textures and furniture of a real room without making the scene too heavy to load.",
      },
      skills: [{ k: "glb", note: { fr: "modèle léger", en: "lightweight model" } }],
    },
    approach: {
      title: { fr: "D'une photo 360° *à Three.js*", en: "From a 360° photo *to Three.js*" },
      quests: [
        { fr: "Une photo à 360° de la salle comme référence", en: "A 360° photo of the room as a reference" },
        { fr: "La salle et le mobilier sur Blender, en formes simples, avec des textures créées sur Vizcom", en: "The room and furniture in Blender, kept to simple shapes, with textures made in Vizcom" },
        { fr: "La lumière des fenêtres et une caméra que l'on fait pivoter à la souris ou au doigt", en: "Daylight from the windows and a camera you rotate with the mouse or a finger" },
      ],
      skills: ["blender", "vizcom", "three", "js"],
    },
    result: {
      title: { fr: "Une salle à visiter *dans le navigateur*", en: "A room to visit *in the browser*" },
      url: "https://mmi24g15.mmi-troyes.fr/travaux/wr405d/",
      wins: [
        { fr: "Un écran de chargement", en: "A loading screen" },
        { fr: "Un avatar 3D à mon image, qui sert de guide", en: "A 3D avatar of me that acts as a guide" },
        { fr: "Des informations qui s'ouvrent au clic sur l'avatar", en: "Info panels that open when you click the avatar" },
      ],
      skills: ["three", "glb"],
    },
    gained: {
      tech: ["blender", "vizcom", "three", "js", "glb"],
      soft: {
        name: { fr: "Autonomie", en: "Independence" },
        text: { fr: "mener tout le projet seule, de la 3D à la mise en ligne", en: "handling the whole project alone, from 3D modelling to going live" },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  dataviz: {
    kind: { fr: "Données · Open Data", en: "Data · Open Data" },
    title: { fr: "Femmes *& médias*", en: "Women *in the Media*" },
    logos: ["js", "apache", "github", "json"],
    bubble: {
      fr: "Seulement trois jours : nous nous sommes organisés dès la première heure !",
      en: "Just three days: we got organised from the very first hour!",
    },
    mission: {
      title: { fr: "Des données en graphiques, *en 3 jours*", en: "Data into charts, *in 3 days*" },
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
      title: { fr: "Peu de temps, *des données brutes*", en: "Little time, *raw data*" },
      text: {
        fr: "Les données n'étaient pas exploitables telles quelles, et le temps était très court : il fallait s'organiser dès la première heure.",
        en: "The data couldn't be used as it was and time was very short, so we had to get organised from the first hour.",
      },
      skills: [{ k: "json", note: { fr: "nettoyage", en: "cleaning" } }],
    },
    approach: {
      title: { fr: "Du serveur *aux graphiques*", en: "From the server *to the charts*" },
      quests: [
        { fr: "Le dépôt GitHub, le serveur Apache, le HTTPS et le nom de domaine", en: "The GitHub repository, the Apache server, HTTPS and the domain name" },
        { fr: "Le nettoyage et la vérification des données", en: "Cleaning and checking the data" },
        { fr: "Des graphiques en JavaScript (Chart.js), générés à partir des fichiers JSON", en: "Charts built in JavaScript (Chart.js) from the JSON files" },
      ],
      skills: ["github", "apache", "https", "json", "js", "chart"],
    },
    result: {
      title: { fr: "Publié sur *data.gouv.fr*", en: "Published on *data.gouv.fr*" },
      url: "https://sae303.mmi24g15.mmi-troyes.fr/",
      wins: [
        { fr: "Le site est en ligne", en: "The site is live" },
        { fr: "Référencé sur data.gouv.fr, la plateforme des données publiques", en: "Listed on data.gouv.fr, France's open data platform" },
        { fr: "Accessible à tous", en: "Open to everyone" },
      ],
      skills: ["apache", "github"],
    },
    gained: {
      tech: ["js", "chart", "json", "apache", "https", "github"],
      soft: {
        name: { fr: "Rapidité", en: "Speed" },
        text: { fr: "décider vite sans perdre le fil du projet", en: "making quick decisions without losing sight of the project" },
      },
    },
  },
};
