/* À PROPOS — ta personnalité, tes motivations, ton ambition. */
import type { L } from "@/lib/types"

export const about = {
  paragraphs: [
    {
      fr: "Ingénieure diplômée de l'École Nationale d'Ingénieurs de Monastir en électronique embarquée et robotique, j'ai poursuivi avec un parcours en intelligence artificielle et robotique à l'ENSEA (CY Cergy Paris Université), puis en data à SUPINFO Paris.",
      en: "I graduated as an engineer in embedded electronics and robotics from the National Engineering School of Monastir, then continued with studies in artificial intelligence and robotics at ENSEA (CY Cergy Paris University) and in data at SUPINFO Paris.",
    },
    {
      fr: "Ce qui me plaît, c'est le lien entre le matériel et le logiciel : partir d'un capteur, concevoir la carte, écrire le firmware, puis faire parler les données avec la vision par ordinateur ou le machine learning.",
      en: "What I love is the link between hardware and software: starting from a sensor, designing the board, writing the firmware, then making the data speak through computer vision or machine learning.",
    },
    {
      fr: "Mon ambition : contribuer à la mobilité intelligente et aux systèmes autonomes — des véhicules et des robots qui perçoivent, comprennent et agissent de manière sûre.",
      en: "My ambition: to contribute to intelligent mobility and autonomous systems — vehicles and robots that perceive, understand and act safely.",
    },
  ] as L[],

  // Traits de personnalité (affichés comme petites étiquettes)
  traits: [
    { fr: "Ambitieuse", en: "Ambitious" },
    { fr: "Indépendante", en: "Independent" },
    { fr: "Curieuse", en: "Curious" },
    { fr: "Créative", en: "Creative" },
    { fr: "Déterminée", en: "Determined" },
    { fr: "Passionnée d'apprentissage", en: "Passionate about learning" },
  ] as L[],

  // Centres d'intérêt techniques
  interests: [
    { fr: "Robotique & systèmes intelligents", en: "Robotics & intelligent systems" },
    { fr: "Logiciel embarqué & électronique", en: "Embedded software & electronics" },
    { fr: "Vision par ordinateur", en: "Computer vision" },
    { fr: "Systèmes autonomes", en: "Autonomous systems" },
    { fr: "Edge AI", en: "Edge AI" },
    { fr: "Data science & data engineering", en: "Data science & data engineering" },
    { fr: "Recherche & innovation", en: "Research & innovation" },
  ] as L[],
}
