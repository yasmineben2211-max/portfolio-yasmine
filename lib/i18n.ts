import type { L, Locale } from "./types"

export const locales: Locale[] = ["fr", "en"]
export const defaultLocale: Locale = "fr"

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value)
}

/** Renvoie le texte dans la langue demandée (repli sur le français). */
export function tr(text: L | string | undefined, locale: Locale): string {
  if (!text) return ""
  if (typeof text === "string") return text
  return text[locale] || text.fr
}

/** Textes de l'interface (boutons, titres de sections…). */
export const ui = {
  nav: {
    about: { fr: "À propos", en: "About" },
    journey: { fr: "Parcours", en: "Journey" },
    skills: { fr: "Compétences", en: "Skills" },
    projects: { fr: "Projets", en: "Projects" },
    now: { fr: "En ce moment", en: "Now" },
    beyond: { fr: "Au-delà", en: "Beyond" },
    journal: { fr: "Journal", en: "Journal" },
    contact: { fr: "Contact", en: "Contact" },
  },
  a11y: {
    skip: { fr: "Aller au contenu", en: "Skip to content" },
    menu: { fr: "Ouvrir le menu", en: "Open menu" },
    closeMenu: { fr: "Fermer le menu", en: "Close menu" },
    close: { fr: "Fermer", en: "Close" },
    themeToLight: { fr: "Passer en mode clair", en: "Switch to light mode" },
    themeToDark: { fr: "Passer en mode sombre", en: "Switch to dark mode" },
    switchLang: { fr: "Read in English", en: "Lire en français" },
    mainNav: { fr: "Navigation principale", en: "Main navigation" },
  },
  hero: {
    cv: { fr: "Télécharger mon CV", en: "Download my CV" },
    contact: { fr: "Me contacter", en: "Get in touch" },
    available: { fr: "Disponible", en: "Available" },
  },
  sections: {
    about: { fr: "À propos", en: "About me" },
    journey: { fr: "Parcours", en: "Journey" },
    skills: { fr: "Compétences", en: "Skills" },
    projects: { fr: "Projets d'ingénierie", en: "Engineering projects" },
    research: { fr: "Recherche", en: "Research" },
    now: { fr: "My Engineering Journey", en: "My Engineering Journey" },
    beyond: { fr: "Au-delà de l'ingénierie", en: "Beyond engineering" },
    contact: { fr: "Travaillons ensemble", en: "Let's work together" },
    journal: { fr: "Engineering Journal", en: "Engineering Journal" },
  },
  journey: {
    all: { fr: "Tout", en: "All" },
    education: { fr: "Formation", en: "Education" },
    experience: { fr: "Expérience", en: "Experience" },
    missions: { fr: "Missions", en: "Responsibilities" },
    details: { fr: "Voir le détail", en: "See details" },
    tools: { fr: "Outils et technologies", en: "Tools & technologies" },
  },
  projects: {
    all: { fr: "Tous", en: "All" },
    featured: { fr: "À la une", en: "Featured" },
    showAll: { fr: "Voir tous les projets", en: "See all projects" },
    showLess: { fr: "Afficher moins", en: "Show less" },
    team: { fr: "En équipe", en: "Team project" },
    open: { fr: "Lire l'étude de cas", en: "Read the case study" },
    context: { fr: "Contexte", en: "Context" },
    highlights: { fr: "Ce que j'ai réalisé", en: "What I built" },
    stack: { fr: "Technologies", en: "Tech stack" },
    results: { fr: "Résultats", en: "Results" },
    gallery: { fr: "En images", en: "In pictures" },
    code: { fr: "Voir le code", en: "View the code" },
    demo: { fr: "Voir la démo", en: "Live demo" },
    empty: { fr: "Aucun projet dans cette catégorie pour l'instant.", en: "No project in this category yet." },
    count: { fr: "projets", en: "projects" },
  },
  research: {
    interests: { fr: "Centres d'intérêt de recherche", en: "Research interests" },
    work: { fr: "Travaux", en: "Work" },
    directions: { fr: "Pistes pour la suite", en: "Future directions" },
  },
  now: {
    intro: {
      fr: "Un carnet vivant de ce que j'apprends et construis en 2027 : projets, objectifs, difficultés rencontrées et solutions trouvées.",
      en: "A living log of what I am learning and building in 2027: projects, goals, the problems I hit and how I solved them.",
    },
    roadmap: { fr: "Projets en cours et à venir", en: "Current & upcoming projects" },
    learning: { fr: "Objectifs d'apprentissage", en: "Learning goals" },
    courses: { fr: "Formations en ligne", en: "Online courses" },
    certifications: { fr: "Certifications obtenues", en: "Certifications" },
    milestones: { fr: "Étapes", en: "Milestones" },
    log: { fr: "Carnet de bord", en: "Engineering log" },
    problem: { fr: "Difficulté", en: "Problem" },
    solution: { fr: "Solution", en: "Solution" },
    skills: { fr: "Compétences travaillées", en: "Skills I'm building" },
    lastUpdate: { fr: "Dernière mise à jour", en: "Last updated" },
    progress: { fr: "Progression", en: "Progress" },
    verify: { fr: "Vérifier", en: "Verify" },
    latestJournal: { fr: "Derniers articles du Journal", en: "Latest from the Journal" },
    seeJournal: { fr: "Tout le Journal", en: "The whole Journal" },
  },
  status: {
    planned: { fr: "Prévu", en: "Planned" },
    "in-progress": { fr: "En cours", en: "In progress" },
    completed: { fr: "Terminé", en: "Completed" },
  },
  beyond: {
    engagement: { fr: "Enseigner & partager", en: "Teaching & sharing" },
    interests: { fr: "Ce qui me nourrit", en: "What feeds my curiosity" },
    languages: { fr: "Langues", en: "Languages" },
  },
  contact: {
    lead: {
      fr: "Ouverte aux opportunités en CDI, CDD, alternance ou doctorat — en robotique, systèmes intelligents, embarqué, IA, vision par ordinateur et data.",
      en: "Open to permanent, fixed-term, work-study or PhD opportunities — in robotics, intelligent systems, embedded, AI, computer vision and data.",
    },
    email: { fr: "Écrire un email", en: "Send an email" },
  },
  journal: {
    intro: {
      fr: "Notes d'apprentissage, retours d'expérience et découvertes en robotique, IA et systèmes embarqués.",
      en: "Learning notes, lessons learned and discoveries in robotics, AI and embedded systems.",
    },
    empty: {
      fr: "Les premiers articles arrivent bientôt.",
      en: "The first articles are coming soon.",
    },
    read: { fr: "min de lecture", en: "min read" },
    back: { fr: "Retour au Journal", en: "Back to the Journal" },
    home: { fr: "Retour à l'accueil", en: "Back to home" },
    all: { fr: "Tous", en: "All" },
    otherLang: { fr: "Article en anglais", en: "Article in French" },
  },
  footer: {
    built: {
      fr: "Conçu et développé avec Next.js — contenu mis à jour au fil de mon parcours.",
      en: "Designed and built with Next.js — content updated as my journey unfolds.",
    },
  },
} satisfies Record<string, Record<string, L>>

export function formatDate(iso: string, locale: Locale, opts?: Intl.DateTimeFormatOptions) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", opts ?? { day: "numeric", month: "long", year: "numeric" })
}
