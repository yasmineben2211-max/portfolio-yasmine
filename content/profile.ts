/* ──────────────────────────────────────────────────────────
   PROFIL — identité, accroche, liens.
   Modifie les textes ici ; le design se met à jour tout seul.
   ────────────────────────────────────────────────────────── */
import type { L } from "@/lib/types"

export const profile = {
  name: "Yasmine Ben",
  shortName: "Yasmine",

  // Petite ligne technique au-dessus du nom
  tagline: { fr: "// embarqué · robotique · ia", en: "// embedded · robotics · ai" } as L,

  role: {
    fr: "Ingénieure systèmes embarqués & IA appliquée",
    en: "Embedded systems & applied AI engineer",
  } as L,

  pitch: {
    fr: "Je relie le capteur, la carte et le modèle : de la conception électronique au firmware, jusqu'à la vision par ordinateur et l'apprentissage automatique.",
    en: "I connect the sensor, the board and the model: from electronic design and firmware to computer vision and machine learning.",
  } as L,

  // Badge de disponibilité dans l'accueil (laisser "" pour le masquer)
  availability: {
    fr: "Disponible début 2027 · CDI, CDD, alternance ou doctorat",
    en: "Available early 2027 · permanent, fixed-term, work-study or PhD",
  } as L,

  location: { fr: "Île-de-France · mobile partout en France", en: "Paris area, France · open to relocation" } as L,

  portrait: "/portrait.png",

  // CV public (sans téléphone ni date de naissance).
  // Le fichier doit être dans public/ avec exactement ce nom.
  cv: "/CV_Yasmine_BEN.pdf",
  cvDownloadName: "CV-Yasmine-Ben.pdf",

  links: {
    email: "yasmineben2211@gmail.com",
    linkedin: "https://www.linkedin.com/in/yasmine-ben-6215122a0",
    github: "https://github.com/yasmineben2211-max",
  },

  // Adresse du site une fois en ligne (sert au référencement et au partage LinkedIn)
  siteUrl: "https://portfolio-yasmine-site.vercel.app",
}