import type { Locale } from "./types"

/* Types et étiquettes du Journal — sans accès au disque, utilisables côté navigateur. */

export type JournalTag = "robotics" | "ai" | "embedded" | "learning" | "project"

export type JournalPost = {
  slug: string
  title: string
  date: string
  lang: Locale
  summary: string
  tags: JournalTag[]
  project?: string
  readingMinutes: number
  html: string
}

export const journalTags: Record<JournalTag, { fr: string; en: string }> = {
  robotics: { fr: "Robotique", en: "Robotics" },
  ai: { fr: "IA", en: "AI" },
  embedded: { fr: "Embarqué", en: "Embedded" },
  learning: { fr: "Notes d'apprentissage", en: "Learning notes" },
  project: { fr: "Journal de projet", en: "Project log" },
}
