import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "fr" | "en";

const fr = {
  /* ---- v4 « Carte de jeu » ---- */
  map: {
    levels: ["Départ", "À propos", "Compétences", "Projets", "Contact"],
    level: "Niveau",
    jumpTo: "Aller au niveau",
    pin: "C'est moi !",
    // computer: Ana's label changes with the level she is on (Départ → Contact)
    pinHints: ["Faites défiler, je vous guide.", "Mon CV se trouve dans la carte « À propos ».", "Survolez un logo pour voir son nom.", "Cliquez sur un médaillon pour voir le projet.", "N'hésitez pas à m'écrire."],
    bubble: "Bienvenue dans mon univers !",
    l0: {
      badge: "Départ · Fiche perso",
      hello: "Salut, moi c'est",
      role: "Développeuse full-stack orientée DevOps",
      stats: [
        ["Formation", "BUT MMI · 3ᵉ année · IUT de Troyes"],
        ["Je recherche", "un stage de 16 semaines à partir d'avril 2027 (full-stack / DevOps)"],
      ],
      status: "Disponible en stage à partir d'avril 2027",
      start: "Commencer l'aventure",
      work: "Voir mes projets",
    },
    l1: {
      badge: "À propos",
      t1: "Qui je ",
      t2: "suis ?",
      photo: "c'est moi",
      photoAlt: "Photo d'Ana Tatrishvili",
      cv: "Mon CV",
      cvTitle: "CV · Ana Tatrishvili",
      cvDownload: "Télécharger le PDF",
      cvClose: "Fermer",
      cvAlt: "Le CV d'Ana Tatrishvili (aperçu)",
      cvZoomIn: "Cliquez sur le CV pour zoomer",
      cvZoomOut: "Cliquez pour revoir toute la page",
      bio: "Étudiante en 3ᵉ année de BUT MMI à l'IUT de Troyes, parcours Développement web et dispositifs interactifs. Ma préférence va au back-end : je conçois des applications web et je les mets en production avec des pipelines CI/CD.",
      questsTitle: "Quêtes accomplies",
      quests: [
        ["Stage à l'UTT", " (avr.–juil. 2026) : site Study in Champagne (CMS K-Sup), traductions et Weglot."],
        ["Bubble & Glow", " : site de réservation Symfony / MariaDB, en production sur un VPS Linux."],
      ],
      langs: "Français C1 · Anglais C1 · Géorgien (langue maternelle) · Diplôme d'école de musique",
    },
    l2: {
      badge: "Compétences",
      t1: "Mon ",
      t2: "inventaire",
      text: "Les outils que j'utilise dans mes projets :",
      families: ["Back-end & DevOps", "Front-end", "3D, design & vidéo"],
      usedIn: "Utilisé dans :",
      soft: "Soft-skills",
      softList: "adaptabilité · autonomie · esprit d'équipe · organisation · résolution de problèmes",
    },
    l3: {
      badge: "Projets",
      t1: "Mes\n",
      t2: "projets",
      text: "Chaque médaillon est un projet terminé. Survolez-le pour un aperçu, cliquez pour voir le détail.",
      legend: "= ouvrir le projet",
      open: "Ouvrir le projet →",
      tap: "Voir le projet →",
    },
    l4: {
      badge: "Prochaine escale · Ensemble",
      t1: "Écrivons notre\n",
      t2: "prochaine aventure",
      lookingLabel: "Je cherche :",
      looking: " un stage de 16 semaines à partir d'avril 2027, en full-stack ou DevOps.",
      name: "Votre nom",
      email: "Votre e-mail",
      message: "Votre message",
      send: "Envoyer le message",
      sending: "Envoi en cours…",
      sent: "Message bien reçu, merci. Je vous réponds au plus vite.",
      error: "L'envoi a échoué. Vous pouvez m'écrire directement par e-mail.",
    },
    footer: "© 2026 Ana Tatrishvili · tous droits réservés",
    artLabel: "Carte de jeu : un chemin lumineux relie cinq îles, une par niveau du portfolio.",
  },
  notFound: {
    badge: "Niveau introuvable",
    title: "Zone inconnue",
    t1: "Zone ",
    t2: "inconnue",
    text: "Cette page n'existe pas sur la carte. Le chemin s'arrête ici, mais l'aventure continue.",
    home: "Retour à la carte",
    projects: "Voir mes projets",
    lost: "Où suis-je ?",
  },
  hud: {
    home: "Ana · retour au départ",
    switchLang: "Passer en anglais",
  },
  caseStudy: {
    notFound: "Ce projet n'existe pas.",
    back: "Retour à la carte",
    breadcrumb: "Fil d'Ariane",
    projects: "Projets",
    project: "Projet",
    visit: "Voir le site en ligne",
    next: "Projet suivant",
    stepWord: "Étape",
    stepNames: ["La mission", "Le défi", "La démarche", "Le résultat", "Ce que j'ai appris"],
    progress: "Progression du projet",
    goTo: "Aller à l'étape",
    role: "Rôle",
    team: "Format",
    context: "Contexte",
    duration: "Durée",
    skillsUsed: "Compétences utilisées",
    unlocked: "Compétences *débloquées*",
    tech: "Techniques",
    soft: "Savoir-être",
    screens: "Écrans du projet",
    nextScreen: "Écran suivant",
    enlarge: "Agrandir l'image",
    wins: "Succès débloqués",
    /** what Ana says on each checkpoint (step 2 = the project's own line) */
    bubbles: ["C'est parti : voici la mission !", "", "Voici comment je m'y suis prise.", "Et voilà le résultat !", "Niveau terminé : voici ce que j'ai appris."],
    levelDone: "Niveau terminé · projet suivant",
    continue: "Continuer le chemin",
    end: "Niveau terminé · fin du chemin des projets",
    endText: "Une idée, un stage, un projet ?",
    contact: "Me contacter",
    prev: "Image précédente",
    nextImg: "Image suivante",
    close: "Fermer",
  },
  marquee: [
    "développement web",
    "design UI/UX",
    "vue + nuxt",
    "three.js",
    "symfony",
    "wordpress",
  ],
};

const en: typeof fr = {
  map: {
    levels: ["Start", "About", "Skills", "Projects", "Contact"],
    level: "Level",
    jumpTo: "Go to level",
    pin: "That's me!",
    pinHints: ["Scroll down, I will guide you.", "You'll find my CV in the About card.", "Hover over a logo to see its name.", "Click a medallion to view the project.", "Feel free to write to me."],
    bubble: "Welcome to my world!",
    l0: {
      badge: "Start · Character sheet",
      hello: "Hi, I'm",
      role: "Full-stack developer with a DevOps focus",
      stats: [
        ["Education", "BUT MMI · 3rd year · IUT de Troyes"],
        ["Looking for", "a 16-week internship from April 2027 (full-stack / DevOps)"],
      ],
      status: "Available for an internship from April 2027",
      start: "Start the adventure",
      work: "See my projects",
    },
    l1: {
      badge: "About",
      t1: "Who ",
      t2: "am I?",
      photo: "that's me",
      photoAlt: "Photo of Ana Tatrishvili",
      cv: "My CV",
      cvTitle: "CV · Ana Tatrishvili",
      cvDownload: "Download the PDF",
      cvClose: "Close",
      cvAlt: "Ana Tatrishvili's CV (preview)",
      cvZoomIn: "Click the CV to zoom in",
      cvZoomOut: "Click to see the whole page",
      bio: "Third-year student at IUT de Troyes, in the BUT MMI (a three-year French bachelor's degree in web and multimedia), specialising in web development and interactive media. I lean towards the back end: I build web applications and deploy them to production with CI/CD pipelines.",
      questsTitle: "Completed quests",
      quests: [
        ["Internship at UTT", " (Apr–Jul 2026): the Study in Champagne website (K-Sup CMS), translations and Weglot."],
        ["Bubble & Glow", ": a Symfony / MariaDB booking site, running in production on a Linux VPS."],
      ],
      langs: "French C1 · English C1 · Georgian (native) · Music school diploma",
    },
    l2: {
      badge: "Skills",
      t1: "My ",
      t2: "inventory",
      text: "The tools I use in my projects:",
      families: ["Back-end & DevOps", "Front-end", "3D, design & video"],
      usedIn: "Used in:",
      soft: "Soft skills",
      softList: "adaptability · independence · teamwork · organisation · problem solving",
    },
    l3: {
      badge: "Projects",
      t1: "My\n",
      t2: "projects",
      text: "Each medallion is a finished project. Hover over it for a preview, or click to see the details.",
      legend: "= open the project",
      open: "Open the project →",
      tap: "See the project →",
    },
    l4: {
      badge: "Next stop · Together",
      t1: "Let's write our\n",
      t2: "next adventure",
      lookingLabel: "I'm looking for:",
      looking: " a 16-week internship from April 2027, in full-stack or DevOps.",
      name: "Your name",
      email: "Your email",
      message: "Your message",
      send: "Send message",
      sending: "Sending…",
      sent: "Message received, thank you. I'll get back to you as soon as possible.",
      error: "Sending failed. You can email me directly instead.",
    },
    footer: "© 2026 Ana Tatrishvili · all rights reserved",
    artLabel: "Game map: a glowing path links five islands, one per portfolio level.",
  },
  notFound: {
    badge: "Level not found",
    title: "Unknown zone",
    t1: "Unknown ",
    t2: "zone",
    text: "This page is not on the map. The path ends here, but the adventure goes on.",
    home: "Back to the map",
    projects: "See my projects",
    lost: "Where am I?",
  },
  hud: {
    home: "Ana · back to the start",
    switchLang: "Switch to French",
  },
  caseStudy: {
    notFound: "This project doesn't exist.",
    back: "Back to the map",
    breadcrumb: "Breadcrumb",
    projects: "Projects",
    project: "Project",
    visit: "Visit the live site",
    next: "Next project",
    stepWord: "Step",
    stepNames: ["The mission", "The challenge", "The approach", "The result", "What I learned"],
    progress: "Project progress",
    goTo: "Go to step",
    role: "Role",
    team: "Format",
    context: "Context",
    duration: "Duration",
    skillsUsed: "Skills used",
    unlocked: "Skills *unlocked*",
    tech: "Technical",
    soft: "Soft skills",
    screens: "Project screens",
    nextScreen: "Next screen",
    enlarge: "Enlarge the picture",
    wins: "Achievements unlocked",
    bubbles: ["Let's go: here's the mission!", "", "Here's how I went about it.", "And here's the result!", "Level complete: here's what I learned."],
    levelDone: "Level complete · next project",
    continue: "Keep following the path",
    end: "Level complete · end of the projects path",
    endText: "An idea, an internship, a project?",
    contact: "Contact me",
    prev: "Previous picture",
    nextImg: "Next picture",
    close: "Close",
  },
  marquee: [
    "web development",
    "UI/UX design",
    "vue + nuxt",
    "three.js",
    "symfony",
    "wordpress",
  ],
};

const dict: Record<Lang, typeof fr> = { fr, en };

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "fr",
  setLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return (localStorage.getItem("portfolio-lang") as Lang) || "fr";
    } catch {
      return "fr";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("portfolio-lang", lang);
    } catch {
      /* private mode */
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang: setLangState }), [lang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useI18n() {
  const { lang, setLang } = useContext(LangContext);
  return { lang, setLang, t: dict[lang] };
}
