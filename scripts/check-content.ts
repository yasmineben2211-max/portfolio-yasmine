/* Vérifie le contenu du portfolio avant publication.
   Lancer :  npm run check
   - Erreur  ❌ : à corriger (image introuvable, traduction manquante…)
   - Conseil 💡 : facultatif (projet sans lien GitHub…) */
import fs from "node:fs"
import path from "node:path"
import { profile } from "../content/profile.ts"
import { projects, pcbWorkshop } from "../content/projects.ts"
import { journey } from "../content/journey.ts"
import { roadmap, learningGoals } from "../content/now.ts"

const root = process.cwd()
const errors: string[] = []
const tips: string[] = []

const publicFile = (p: string) => fs.existsSync(path.join(root, "public", decodeURI(p)))

function checkL(where: string, value: unknown) {
  if (value && typeof value === "object" && "fr" in value && "en" in value) {
    const v = value as { fr: string; en: string }
    if (!v.fr?.trim()) errors.push(`${where} : texte français vide`)
    if (!v.en?.trim()) errors.push(`${where} : traduction anglaise manquante`)
  }
}
function walk(where: string, obj: unknown) {
  if (Array.isArray(obj)) obj.forEach((o, i) => walk(`${where}[${i}]`, o))
  else if (obj && typeof obj === "object") {
    checkL(where, obj)
    for (const [k, v] of Object.entries(obj)) if (typeof v === "object") walk(`${where}.${k}`, v)
  }
}

// Profil
if (!publicFile(profile.portrait)) errors.push(`Portrait introuvable : public${profile.portrait}`)
if (!publicFile(profile.cv)) errors.push(`CV introuvable : public${profile.cv}`)

// Projets
const ids = new Set<string>()
for (const p of projects) {
  if (ids.has(p.id)) errors.push(`Projet "${p.id}" : identifiant en double`)
  ids.add(p.id)
  if (p.image && !publicFile(p.image)) errors.push(`Projet "${p.id}" : image introuvable public${p.image} (attention aux majuscules)`)
  p.gallery?.forEach((g) => !publicFile(g.src) && errors.push(`Projet "${p.id}" : photo introuvable public${g.src}`))
  if (!p.image) tips.push(`Projet "${p.id}" : pas d'image`)
  if (!p.github && !p.demo) tips.push(`Projet "${p.id}" : pas de lien GitHub ni de démo`)
  walk(`Projet "${p.id}"`, p)
}
const featured = projects.filter((p) => p.featured).length
if (featured < 3 || featured > 6) tips.push(`${featured} projets « à la une » : l'idéal est entre 4 et 6`)
pcbWorkshop.forEach((g) => !publicFile(g.src) && errors.push(`Atelier PCB : photo introuvable public${g.src}`))

// Parcours
for (const j of journey) {
  if (j.logo && !publicFile(j.logo)) errors.push(`Parcours "${j.id}" : logo introuvable public${j.logo}`)
  if (!/^\d{4}-\d{2}$/.test(j.start)) errors.push(`Parcours "${j.id}" : "start" doit être au format AAAA-MM`)
  walk(`Parcours "${j.id}"`, j)
}

// Engineering Journey
for (const r of roadmap) {
  if (r.progress !== undefined && (r.progress < 0 || r.progress > 100)) errors.push(`Roadmap "${r.id}" : progression hors de 0–100`)
  if (r.status === "completed" && r.milestones.some((m) => !m.done)) tips.push(`Roadmap "${r.id}" : marqué terminé mais des étapes ne sont pas cochées`)
  if (r.status === "completed") tips.push(`Roadmap "${r.id}" est terminé : pense à l'ajouter dans content/projects.ts`)
  walk(`Roadmap "${r.id}"`, r)
}
learningGoals.forEach((g) => walk(`Objectif "${g.id}"`, g))

// Journal
const jdir = path.join(root, "content", "journal")
const roadmapIds = new Set(roadmap.map((r) => r.id))
for (const f of fs.existsSync(jdir) ? fs.readdirSync(jdir) : []) {
  if (!f.endsWith(".md") || f.startsWith("_")) continue
  const head = fs.readFileSync(path.join(jdir, f), "utf8").split("---")[1] ?? ""
  for (const key of ["title", "date", "lang"]) if (!new RegExp(`^${key}:`, "m").test(head)) errors.push(`Journal ${f} : champ "${key}" manquant`)
  const proj = head.match(/^project:\s*(\S+)/m)?.[1]
  if (proj && !roadmapIds.has(proj)) errors.push(`Journal ${f} : le projet "${proj}" n'existe pas dans content/now.ts`)
}

// Points ⚠️ laissés dans les fichiers de contenu
const flags = fs.readdirSync(path.join(root, "content")).filter((f) => f.endsWith(".ts"))
  .flatMap((f) => fs.readFileSync(path.join(root, "content", f), "utf8").split("\n").map((l, i) => ({ f, i, l })))
  .filter(({ l }) => l.includes("⚠️"))
flags.forEach(({ f, i, l }) => tips.push(`À vérifier — content/${f}:${i + 1} ${l.trim().replace(/^\/\/\s*/, "")}`))

console.log(`\n${errors.length ? "❌" : "✅"} ${errors.length} erreur(s)`)
errors.forEach((e) => console.log("  ❌ " + e))
console.log(`\n💡 ${tips.length} conseil(s)`)
tips.forEach((t) => console.log("  💡 " + t))
console.log("")
process.exit(errors.length ? 1 : 0)
