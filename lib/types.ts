/* Types partagés par tous les fichiers de contenu (dossier content/). */

export type Locale = "fr" | "en"

/** Un texte disponible en français et en anglais. */
export type L = { fr: string; en: string }

/** Statut d'un projet ou d'un objectif. */
export type Status = "planned" | "in-progress" | "completed"

/** Domaines utilisés pour filtrer les projets. */
export type Domain = "embedded" | "robotics" | "ai-vision" | "data" | "software" | "research"

export type Link = { label: L; href: string }

/** Un mot-clé technique : texte unique (ex. "Python") ou traduit (ex. { fr: "Capteurs", en: "Sensors" }). */
export type Term = string | L
