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
      en: "My first full-stack project, from the database all the way to going live!",
    },
    mission: {
      title: { fr: "Rendre l'empreinte carbone concrète", en: "Make a carbon footprint feel real" },
      text: {
        fr: "Une application où l'on note ses trajets et ses repas pour voir combien de CO₂ ils représentent. Le but : donner envie de revenir chaque jour.",
        en: "An app where you log your trips and meals to see how much CO₂ they add up to. The goal: make people want to come back every day.",
      },
      role: { fr: "développeuse full-stack", en: "full-stack developer" },
      team: { fr: "en équipe", en: "with a team" },
      context: { fr: "projet universitaire (BUT MMI)", en: "university project (BUT MMI)" },
      skills: ["vue", "symfony"],
    },
    challenge: {
      title: { fr: "Simple à remplir, *juste dans les chiffres*", en: "Quick to fill in, *right on the numbers*" },
      text: {
        fr: "Noter une activité devait prendre quelques secondes. Derrière, les chiffres de CO₂ devaient être fiables, pour un trajet en voiture comme pour un repas.",
        en: "Logging an activity had to take a few seconds. Behind it, the CO₂ figures had to be reliable, for a car trip as much as for a meal.",
      },
      skills: [{ k: "co2", note: { fr: "chiffres fiables", en: "reliable figures" } }],
    },
    approach: {
      title: { fr: "De la base de données *à l'écran*", en: "From the database *to the screen*" },
      quests: [
        { fr: "La base de données et l'API sous Symfony et MariaDB (utilisateurs, activités)", en: "The database and API in Symfony and MariaDB (users, activities)" },
        { fr: "Les chiffres de CO₂ récupérés depuis l'API publique Impact CO₂", en: "CO₂ figures pulled from the public Impact CO₂ API" },
        { fr: "Un formulaire en plusieurs étapes, codé en Vue.js 3", en: "A step-by-step form built in Vue.js 3" },
        { fr: "Une connexion sécurisée (jetons JWT) et des pages réservées aux membres", en: "Secure login (JWT tokens) and members-only pages" },
      ],
      skills: ["symfony", "mariadb", "co2", "vue", "jwt"],
    },
    result: {
      title: { fr: "En ligne, sur *mon propre serveur*", en: "Live, on *my own server*" },
      url: "https://sae401.mmi24g15.mmi-troyes.fr/",
      wins: [
        { fr: "L'application marche de A à Z", en: "The app works from start to finish" },
        { fr: "Des objectifs du jour, comme sur Duolingo", en: "Daily goals, like on Duolingo" },
        { fr: "De l'XP et des badges sur le profil", en: "XP and badges on the profile" },
      ],
      skills: [{ k: "linux", note: { fr: "VPS", en: "VPS" } }, "chart"],
    },
    gained: {
      tech: ["vue", "symfony", "mariadb", "co2", "jwt", "chart", "sass", "linux"],
      soft: {
        name: { fr: "Vision d'ensemble", en: "Big-picture thinking" },
        text: { fr: "faire marcher toutes les pièces ensemble, en toute sécurité", en: "making every piece work together, safely" },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  sae301: {
    kind: { fr: "Site web · Symfony", en: "Website · Symfony" },
    title: { fr: "Bubble *& Glow*", en: "Bubble *& Glow*" },
    logos: ["figma", "symfony", "js", "sass"],
    bubble: {
      fr: "Ici, gros conflit Git : j'ai réuni le code de toute l'équipe à la main !",
      en: "Big Git conflict here: I merged the whole team's code by hand!",
    },
    mission: {
      title: { fr: "Réserver un service en quelques clics", en: "Book a service in a few clicks" },
      text: {
        fr: "Un site de services à domicile : on découvre les prestations, puis on réserve en quelques clics.",
        en: "A home-services website: you browse the services, then book in a few clicks.",
      },
      role: { fr: "dev Symfony + wireframe de l'accueil", en: "Symfony dev + homepage wireframe" },
      team: { fr: "en groupe", en: "group project" },
      context: { fr: "projet universitaire (BUT MMI)", en: "university project (BUT MMI)" },
      skills: [{ k: "figma", note: { fr: "wireframe", en: "wireframe" } }, "symfony"],
    },
    challenge: {
      title: { fr: "Une réservation facile, *un code à réunir*", en: "Easy booking, *code to bring together*" },
      text: {
        fr: "Réserver devait rester simple pour le visiteur. Et à la fin, il fallait réunir le code de toute l'équipe sans rien casser.",
        en: "Booking had to stay simple for visitors. And at the end, the whole team's code had to come together without breaking anything.",
      },
      skills: [{ k: "git", note: { fr: "fusion à la main", en: "merged by hand" } }],
    },
    approach: {
      title: { fr: "Ma part *du site*", en: "My part *of the site*" },
      quests: [
        { fr: "Le wireframe de la page d'accueil, sur Figma", en: "The homepage wireframe, in Figma" },
        { fr: "Les pages Accueil, Contact et « Zone de déplacement », codées sous Symfony", en: "The Home, Contact and “Service area” pages, built in Symfony" },
        { fr: "Dans l'espace admin, une carte (Leaflet) qui affiche les adresses des clients", en: "In the admin area, a Leaflet map showing the clients' addresses" },
      ],
      skills: ["figma", "symfony", "php", "js", "leaflet", "sass"],
    },
    result: {
      title: { fr: "En ligne, sur *mon propre serveur*", en: "Live, on *my own server*" },
      url: "https://sae301.mmi24g15.mmi-troyes.fr/",
      wins: [
        { fr: "Le code de l'équipe réuni", en: "The team's code merged" },
        { fr: "Mise à jour vers PHP 8.2", en: "Upgraded to PHP 8.2" },
        { fr: "Les erreurs serveur corrigées", en: "Server errors fixed" },
      ],
      skills: [{ k: "linux", note: { fr: "VPS", en: "VPS" } }, { k: "php", note: { fr: "8.2", en: "8.2" } }],
    },
    gained: {
      tech: ["figma", "symfony", "php", "js", "leaflet", "sass", "git", "linux"],
      soft: {
        name: { fr: "Esprit d'équipe", en: "Team spirit" },
        text: { fr: "réunir le code de tout le monde et le remettre en marche", en: "bringing everyone's code together and getting it working again" },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  "sugar-sphere": {
    kind: { fr: "Jeu vidéo · Unity", en: "Video game · Unity" },
    title: { fr: "Sugar *Sphere*", en: "Sugar *Sphere*" },
    logos: ["unity", "blender", "figma", "illustrator"],
    bubble: {
      fr: "Trois jours pour en faire un vrai jeu, prêt pour le public. Défi accepté !",
      en: "Three days to turn it into a real game, ready for the public. Challenge accepted!",
    },
    mission: {
      title: { fr: "Mon premier jeu *Unity*", en: "My first *Unity* game" },
      text: {
        fr: "Tout est parti d'un cours de création de jeux sur le thème des sphères. Je l'ai continué pour le festival de mon école, dans un monde de bonbons inspiré des Mondes de Ralph.",
        en: "It started in a game-making class on the theme of spheres. I kept going for my school's festival, in a candy world inspired by Wreck-It Ralph.",
      },
      role: { fr: "dev Unity, interface, API et sons", en: "Unity dev, interface, API and sounds" },
      team: { fr: "en cours, puis seule", en: "in class, then solo" },
      context: { fr: "festival de mon école (Festival MMI)", en: "my school's festival (Festival MMI)" },
      duration: { fr: "+ 3 jours", en: "+ 3 days" },
      skills: ["unity", "csharp"],
    },
    challenge: {
      title: { fr: "Trois jours, *sur ordi et mobile*", en: "Three days, *on computer and phone*" },
      text: {
        fr: "J'avais trois jours pour transformer un exercice de cours en jeu qu'on peut montrer au public, sur ordinateur comme sur téléphone.",
        en: "I had three days to turn a class exercise into a game I could show to the public, on a computer as well as on a phone.",
      },
      skills: [{ k: "webgl", note: { fr: "navigateur", en: "browser" } }],
    },
    approach: {
      title: { fr: "Du score *à l'interface*", en: "From the score *to the interface*" },
      quests: [
        { fr: "Une API et une base de données : le score part tout seul dans le classement", en: "An API and a database: the score goes to the leaderboard on its own" },
        { fr: "L'interface : maquettes sur Figma, icônes de bonus sur Illustrator, objets 3D sur Blender", en: "The interface: mockups in Figma, power-up icons in Illustrator, 3D objects in Blender" },
        { fr: "Les écrans du jeu et les sons (pièces, bonus)", en: "The game screens and the sounds (coins, power-ups)" },
      ],
      skills: ["unity", "csharp", "sql", "figma", "illustrator", "blender"],
    },
    result: {
      title: { fr: "Jouable dans le *navigateur*", en: "Playable in the *browser*" },
      url: "https://mmi24g15.mmi-troyes.fr/sugar_sphere/",
      wins: [
        { fr: "Marche sur ordinateur et téléphone", en: "Works on computer and phone" },
        { fr: "Un joystick tactile sur téléphone", en: "A touch joystick on phones" },
        { fr: "Un classement en ligne partagé", en: "A shared online leaderboard" },
      ],
      skills: ["webgl", "sql"],
    },
    gained: {
      tech: ["unity", "csharp", "webgl", "sql", "figma", "illustrator", "blender"],
      soft: {
        name: { fr: "Minutie", en: "Attention to detail" },
        text: { fr: "replacer à la main chaque bouton venu de Figma", en: "putting every button from Figma back in place by hand" },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  sae402: {
    kind: { fr: "BD interactive · 3D web", en: "Interactive comic · 3D web" },
    title: { fr: "L'arbre *magique*", en: "The Magic *Tree*" },
    logos: ["three", "blender", "js", "vizcom"],
    bubble: {
      fr: "Au début, le choix de la 3D a été critiqué. On l'a défendu jusqu'au bout !",
      en: "At first, going 3D got criticised. We stood by it to the end!",
    },
    mission: {
      title: { fr: "Une BD interactive *en 3D*", en: "An interactive comic *in 3D*" },
      text: {
        fr: "Un arbre traverse les quatre saisons. L'enfant tourne autour de la scène et clique sur les animaux pour découvrir la faune locale en petites BD.",
        en: "A tree goes through the four seasons. Children turn around the scene and click the animals to meet local wildlife in short comic strips.",
      },
      role: { fr: "responsable 3D et interface", en: "3D lead and interface" },
      team: { fr: "en équipe", en: "with a team" },
      context: { fr: "projet universitaire (BUT MMI)", en: "university project (BUT MMI)" },
      skills: ["three"],
    },
    challenge: {
      title: { fr: "Oser la 3D, *sans attente au chargement*", en: "Going 3D, *without the wait*" },
      text: {
        fr: "La 3D sortait du format attendu, et ce choix a d'abord été critiqué. Il fallait aussi que des scènes animées se chargent vite sur le web.",
        en: "3D wasn't the expected format, and the choice was criticised at first. The animated scenes also had to load fast on the web.",
      },
      skills: [{ k: "draco", note: { fr: "compression", en: "compression" } }],
    },
    approach: {
      title: { fr: "Du croquis *à Three.js*", en: "From sketch *to Three.js*" },
      quests: [
        { fr: "Des croquis pour poser la composition", en: "Sketches to set the composition" },
        { fr: "Les décors sur Blender et Vizcom, et un squelette pour animer les animaux, comme le renard", en: "Sets in Blender and Vizcom, plus a skeleton to animate the animals, like the fox" },
        { fr: "Les scènes, les lumières et l'intro animée sous Three.js", en: "Scenes, lights and the animated intro in Three.js" },
      ],
      skills: ["blender", "vizcom", "three", "js", "draco"],
    },
    result: {
      title: { fr: "Une 3D *légère* pour le web", en: "*Lightweight* 3D for the web" },
      url: "https://sae402.mmi24g15.mmi-troyes.fr/",
      wins: [
        { fr: "Des modèles 3D compressés (Draco)", en: "3D models compressed (Draco)" },
        { fr: "Bien plus légers, sans perte visible", en: "Much lighter, no visible loss" },
        { fr: "Quatre saisons à explorer à 360°", en: "Four seasons to explore in 360°" },
      ],
      skills: ["draco", "three"],
    },
    gained: {
      tech: ["three", "js", "blender", "vizcom", "draco"],
      soft: {
        name: { fr: "Audace", en: "Boldness" },
        text: { fr: "oser sortir du cadre pour aller plus loin", en: "daring to step outside the brief to go further" },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  h005: {
    kind: { fr: "3D web · Three.js", en: "3D web · Three.js" },
    title: { fr: "Salle *H005*", en: "Room *H005*" },
    logos: ["three", "blender", "js", "vizcom"],
    bubble: {
      fr: "Une salle tirée au sort, à refaire en 3D, toute seule !",
      en: "A room picked at random, to rebuild in 3D, on my own!",
    },
    mission: {
      title: { fr: "Une vraie salle, *à visiter en 3D*", en: "A real room, *to visit in 3D*" },
      text: {
        fr: "Recréer en 3D la salle H005 de mon IUT, tirée au sort, et en faire une visite dans le navigateur.",
        en: "Rebuild room H005 of my university building in 3D (it was picked at random) and turn it into a visit in the browser.",
      },
      role: { fr: "modélisation 3D et dev Three.js", en: "3D modelling and Three.js dev" },
      team: { fr: "seule", en: "solo" },
      context: { fr: "projet de cours (BUT MMI)", en: "class project (BUT MMI)" },
      skills: ["blender", "three"],
    },
    challenge: {
      title: { fr: "Fidèle à la vraie salle, *léger pour le web*", en: "True to the real room, *light for the web*" },
      text: {
        fr: "Il fallait reproduire la lumière, les textures et les meubles d'une vraie salle, sans que la scène devienne trop lourde à charger.",
        en: "I had to recreate the light, textures and furniture of a real room without making the scene too heavy to load.",
      },
      skills: [{ k: "glb", note: { fr: "modèle léger", en: "light model" } }],
    },
    approach: {
      title: { fr: "D'une photo 360° *à Three.js*", en: "From a 360° photo *to Three.js*" },
      quests: [
        { fr: "Une photo à 360° de la salle comme modèle", en: "A 360° photo of the room as a reference" },
        { fr: "La salle et les meubles sur Blender, en formes simples, avec des textures faites sur Vizcom", en: "The room and furniture in Blender, with simple shapes and textures made in Vizcom" },
        { fr: "La lumière des fenêtres et une caméra qu'on fait tourner à la souris", en: "Daylight from the windows and a camera you turn with the mouse" },
      ],
      skills: ["blender", "vizcom", "three", "js"],
    },
    result: {
      title: { fr: "Une salle à visiter *dans le navigateur*", en: "A room to visit *in the browser*" },
      url: "https://mmi24g15.mmi-troyes.fr/travaux/wr405d/",
      wins: [
        { fr: "Un écran de chargement", en: "A loading screen" },
        { fr: "Un avatar 3D à mon image", en: "A 3D avatar of me" },
        { fr: "Des infos qui s'ouvrent au clic", en: "Info that opens on click" },
      ],
      skills: ["three", "glb"],
    },
    gained: {
      tech: ["blender", "vizcom", "three", "js", "glb"],
      soft: {
        name: { fr: "Autonomie", en: "Autonomy" },
        text: { fr: "faire tout le travail seule, de la 3D à la mise en ligne", en: "doing all the work alone, from the 3D to going live" },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  dataviz: {
    kind: { fr: "Données · Open Data", en: "Data · Open Data" },
    title: { fr: "Femmes *& médias*", en: "Women *in the Media*" },
    logos: ["js", "apache", "github", "json"],
    bubble: {
      fr: "Trois jours seulement : on s'est organisés dès la première heure !",
      en: "Only three days: we got organised from the very first hour!",
    },
    mission: {
      title: { fr: "Des données en graphiques, *en 3 jours*", en: "Data turned into charts, *in 3 days*" },
      text: {
        fr: "Un défi de l'Open Data University : montrer sur un site comment la place des femmes dans les médias audiovisuels français a évolué.",
        en: "An Open Data University challenge: show on a website how the place of women in French audiovisual media has changed.",
      },
      role: { fr: "serveur, données et intégration", en: "server, data and integration" },
      team: { fr: "en équipe", en: "with a team" },
      context: { fr: "projet universitaire (BUT MMI)", en: "university project (BUT MMI)" },
      duration: { fr: "3 jours", en: "3 days" },
      skills: ["js"],
    },
    challenge: {
      title: { fr: "Peu de temps, *des données en vrac*", en: "Little time, *messy data*" },
      text: {
        fr: "Les données ne pouvaient pas être utilisées telles quelles, et nous avions très peu de temps. Il fallait s'organiser dès la première heure.",
        en: "The data couldn't be used as it was, and we had very little time. We had to get organised from the very first hour.",
      },
      skills: [{ k: "json", note: { fr: "nettoyage", en: "cleaning" } }],
    },
    approach: {
      title: { fr: "Du serveur *aux graphiques*", en: "From the server *to the charts*" },
      quests: [
        { fr: "Le dépôt GitHub, le serveur Apache, le HTTPS et le nom de domaine", en: "The GitHub repo, the Apache server, HTTPS and the domain name" },
        { fr: "Les données nettoyées et vérifiées", en: "The data cleaned and checked" },
        { fr: "Les graphiques affichés en JavaScript à partir des fichiers JSON", en: "Charts drawn in JavaScript from the JSON files" },
      ],
      skills: ["github", "apache", "https", "json", "js"],
    },
    result: {
      title: { fr: "Publié sur *data.gouv.fr*", en: "Published on *data.gouv.fr*" },
      url: "https://sae303.mmi24g15.mmi-troyes.fr/",
      wins: [
        { fr: "Le site est en ligne", en: "The site is live" },
        { fr: "Publié sur data.gouv.fr, le site des données publiques", en: "Listed on data.gouv.fr, France's public data site" },
        { fr: "Ouvert à tous", en: "Open to everyone" },
      ],
      skills: ["apache", "github"],
    },
    gained: {
      tech: ["js", "json", "apache", "https", "github"],
      soft: {
        name: { fr: "Rapidité", en: "Speed" },
        text: { fr: "décider vite sans perdre le fil du projet", en: "deciding fast without losing track of the project" },
      },
    },
  },
};
