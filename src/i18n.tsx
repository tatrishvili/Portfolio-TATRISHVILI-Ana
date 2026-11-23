import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "fr" | "en";

const fr = {
  nav: {
    work: "projets",
    about: "à propos",
    contact: "contact",
    cta: "me contacter",
    langLabel: "English",
  },
  hero: {
    badge: "BUT MMI · à la recherche d'une alternance",
    line1: "Je conçois des",
    line2: "interfaces",
    line3: "qui donnent envie.",
    introA: "Je suis ",
    introB: "Ana Tatrishvili",
    introC:
      ", étudiante en BUT MMI et future développeuse web. Je code en Vue, Nuxt, Symfony et Three.js — et je dessine aussi les interfaces que je mets en ligne.",
    introHand: "disponible pour une alternance —",
    ctaWork: "voir mes projets",
    ctaContact: "me contacter",
    ctaHint: "← les deux sont sympathiques",
    facts: [
      ["IUT", "de Troyes"],
      ["2026", "ouverte à l'alternance"],
      ["9", "projets sélectionnés"],
    ],
    sticker: "SALUT ! • HIGH FIVE • BOOP !",
    stageLabel: "moi, en pixels",
    speech: [
      "salut, bienvenue !",
      "contente que tu sois là",
      "tu cherches une alternance ?",
      "regarde mes projets ↓",
      "dis-moi coucou plus bas",
    ],
  },
  marquee: [
    "développement web",
    "design UI/UX",
    "vue + nuxt",
    "three.js",
    "symfony",
    "wordpress",
  ],
  about: {
    hand: "à propos de moi",
    h2a: "Une interface doit se sentir comme ",
    h2em: "une amie",
    h2b: " — pas comme un formulaire.",
    p: "Je suis Ana, étudiante en BUT MMI à l'IUT de Troyes. Je passe mon temps entre Figma et l'éditeur de code : je dessine des interfaces, je les anime, puis je les développe en Vue, Nuxt ou Symfony. Ma règle : si une page ne donne pas envie d'y rester, ce n'est pas terminé.",
    pinLabel: "l'équipe des bonnes ondes",
    polaroidCaption: "Ana, en pixels — et sa mascotte",
    skillsTitle: "Mes compétences",
    groups: [
      {
        title: "Développement",
        items: [
          "HTML / CSS",
          "JavaScript",
          "PHP",
          "Symfony",
          "Vue.js",
          "Nuxt",
          "Three.js",
          "WordPress",
          "SQL",
          "Git",
          "React (en cours)",
        ],
      },
      {
        title: "Design",
        items: ["Figma", "Photoshop", "Illustrator", "Design UI/UX"],
      },
    ],
  },
  work: {
    hand: "le meilleur ↓",
    titleA: "Mes ",
    titleB: "projets",
    intro: "Neuf projets que je préfère — développement, jeu, 3D et design, avec un lien vers chaque site en ligne.",
    open: "Ouvrir le projet",
  },
  modal: {
    close: "Fermer",
    tech: "Technologies & outils",
    visit: "Visiter le site",
    pdf: "Voir la maquette (PDF)",
    gallery: "Galerie",
    photosSoon: "photos à venir…",
    prev: "Photo précédente",
    next: "Photo suivante",
  },
  contact: {
    hand: "on se parle ?",
    titleA: "Un projet, une question, une ",
    titleEm: "alternance",
    titleB: " ? Parlons-en.",
    p: "Écrivez-moi — je réponds vite, et les messages sympas passent en premier.",
    name: "Votre nom",
    email: "Votre email",
    subject: "Sujet",
    message: "Votre message",
    send: "Envoyer",
    emailBtn: "écrire un mail",
    github: "github",
    waveLine: "elle fait déjà ses adieux…",
    rights: "Tous droits réservés.",
    madeBy: "dessiné & codé à la main",
    mascotLine: "la mascotte a supervisé tout le chantier",
  },
};

const en: typeof fr = {
  nav: {
    work: "work",
    about: "about",
    contact: "contact",
    cta: "let's talk",
    langLabel: "Français",
  },
  hero: {
    badge: "BUT MMI · available for an alternance",
    line1: "I craft",
    line2: "interfaces",
    line3: "people come back to.",
    introA: "I'm ",
    introB: "Ana Tatrishvili",
    introC:
      ", a BUT MMI student and a future web developer. I code with Vue, Nuxt, Symfony and Three.js — and I also design the interfaces I ship.",
    introHand: "looking for an alternance —",
    ctaWork: "see my work",
    ctaContact: "say hello",
    ctaHint: "← both are friendly",
    facts: [
      ["IUT", "of Troyes"],
      ["2026", "available for alternance"],
      ["9", "selected projects"],
    ],
    sticker: "HI! • HIGH FIVE ME! • BOOP!",
    stageLabel: "me, in pixels",
    speech: [
      "hi, welcome in!",
      "so glad you're here",
      "hiring for an alternance?",
      "check out my work ↓",
      "say hello below",
    ],
  },
  marquee: [
    "web development",
    "UI/UX design",
    "vue + nuxt",
    "three.js",
    "symfony",
    "wordpress",
  ],
  about: {
    hand: "about me",
    h2a: "Interfaces should feel like ",
    h2em: "a friend",
    h2b: " — not a form.",
    p: "I'm Ana, a BUT MMI student at IUT Troyes. I live between Figma and a code editor: I draw interfaces, animate them, then build them with Vue, Nuxt or Symfony. My rule: if a page doesn't make you want to stay, it isn't finished.",
    pinLabel: "the welcoming dept.",
    polaroidCaption: "Ana, in pixels — with her mascot",
    skillsTitle: "My skills",
    groups: [
      {
        title: "Development",
        items: [
          "HTML / CSS",
          "JavaScript",
          "PHP",
          "Symfony",
          "Vue.js",
          "Nuxt",
          "Three.js",
          "WordPress",
          "SQL",
          "Git",
          "React (learning)",
        ],
      },
      {
        title: "Design",
        items: ["Figma", "Photoshop", "Illustrator", "UI/UX design"],
      },
    ],
  },
  work: {
    hand: "the good stuff ↓",
    titleA: "Selected ",
    titleB: "work",
    intro: "Nine favourites — development, games, 3D and design, with a link to each live site.",
    open: "Open project",
  },
  modal: {
    close: "Close",
    tech: "Technologies & tools",
    visit: "Visit the site",
    pdf: "View the mockup (PDF)",
    gallery: "Gallery",
    photosSoon: "photos coming soon…",
    prev: "Previous photo",
    next: "Next photo",
  },
  contact: {
    hand: "let's talk?",
    titleA: "Got a project, a question, an ",
    titleEm: "alternance",
    titleB: "? Let's talk.",
    p: "Drop me a line — I reply fast, and friendly messages go first.",
    name: "Your name",
    email: "Your email",
    subject: "Subject",
    message: "Your message",
    send: "Send",
    emailBtn: "send an email",
    github: "github",
    waveLine: "she's already waving goodbye…",
    rights: "All rights reserved.",
    madeBy: "hand-drawn & hand-coded",
    mascotLine: "the mascot supervised the whole build",
  },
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
