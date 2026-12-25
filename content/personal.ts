/* AU-DELÀ DE L'INGÉNIERIE — engagement, centres d'intérêt, langues. */
import type { L } from "@/lib/types"

export const engagement: { title: L; text: L }[] = [
  {
    title: { fr: "Soutien scolaire — Acadomia", en: "Tutoring — Acadomia" },
    text: {
      fr: "J'accompagne des élèves en mathématiques et en physique-chimie : expliquer simplement, m'adapter à chacun et suivre sa progression.",
      en: "I tutor pupils in mathematics, physics and chemistry: explaining simply, adapting to each learner and following their progress.",
    },
  },
  {
    title: { fr: "Projets étudiants en électronique", en: "Student electronics projects" },
    text: {
      fr: "Projets d'équipe autour de l'électronique embarquée, des capteurs et des systèmes IoT.",
      en: "Team projects around embedded electronics, sensors and IoT systems.",
    },
  },
]

export const interests: { title: L; icon: string }[] = [
  { title: { fr: "Lecture scientifique et technique", en: "Scientific & technical reading" }, icon: "book" },
  { title: { fr: "Voyages", en: "Travel" }, icon: "compass" },
  { title: { fr: "Apprentissage des langues", en: "Learning languages" }, icon: "languages" },
  { title: { fr: "Enseignement", en: "Teaching" }, icon: "teach" },
  { title: { fr: "Découverte de nouvelles cultures", en: "Discovering new cultures" }, icon: "globe" },
  { title: { fr: "Création de contenu avec l'IA", en: "Creating content with AI" }, icon: "sparkle" },
  { title: { fr: "Électronique et robotique DIY", en: "DIY electronics & robotics" }, icon: "chip" },
]

export const languages: { name: L; level: L }[] = [
  { name: { fr: "Arabe", en: "Arabic" }, level: { fr: "Langue maternelle", en: "Native" } },
  { name: { fr: "Français", en: "French" }, level: { fr: "DELF · 80/100", en: "DELF · 80/100" } },
  { name: { fr: "Anglais", en: "English" }, level: { fr: "TOEIC · 949/990", en: "TOEIC · 949/990" } },
  { name: { fr: "Allemand", en: "German" }, level: { fr: "Goethe-Zertifikat A2", en: "Goethe-Zertifikat A2" } },
]
