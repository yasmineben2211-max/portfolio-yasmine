/* RECHERCHE — intérêts, travaux et pistes futures.
   Une liste vide n'est pas affichée. */
import type { L } from "@/lib/types"

export const research = {
  intro: {
    fr: "Je m'intéresse à la façon dont une machine perçoit son environnement, apprend et prend des décisions sûres — et à ce que les neurosciences peuvent apporter à l'apprentissage artificiel.",
    en: "I am interested in how a machine perceives its environment, learns and makes safe decisions — and in what neuroscience can bring to machine learning.",
  } as L,

  interests: [
    { fr: "Systèmes autonomes", en: "Autonomous systems" },
    { fr: "Perception & vision par ordinateur", en: "Perception & computer vision" },
    { fr: "Edge AI", en: "Edge AI" },
    { fr: "Robotique & systèmes intelligents", en: "Robotics & intelligent systems" },
    { fr: "Apprentissage par renforcement", en: "Reinforcement learning" },
  ] as L[],

  // Identifiants de projets (content/projects.ts) qui relèvent de la recherche
  projectIds: ["neuromodulation"],

  // Pistes de recherche futures — à compléter par toi (exemple ci-dessous)
  // { fr: "Détection d'anomalies embarquée pour robots mobiles", en: "On-board anomaly detection for mobile robots" },
  directions: [] as L[],
}
