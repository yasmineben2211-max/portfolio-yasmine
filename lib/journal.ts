import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import { marked } from "marked"
import { journalTags, type JournalPost, type JournalTag } from "./journal-meta"

export { journalTags }
export type { JournalPost, JournalTag }

const DIR = path.join(process.cwd(), "content", "journal")

/* Articles du Journal : fichiers Markdown dans content/journal/.
   Les fichiers qui commencent par "_" (ex. _modele.md) sont ignorés. */

function readPost(file: string): JournalPost | null {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8")
  const { data, content } = matter(raw)
  if (data.draft === true) return null
  const words = content.trim().split(/\s+/).filter(Boolean).length
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? "")
  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title ?? file),
    date,
    lang: data.lang === "en" ? "en" : "fr",
    summary: String(data.summary ?? ""),
    tags: (Array.isArray(data.tags) ? data.tags : []).filter((t: string) => t in journalTags) as JournalTag[],
    project: data.project ? String(data.project) : undefined,
    readingMinutes: Math.max(1, Math.round(words / 200)),
    html: marked.parse(content, { async: false }) as string,
  }
}

export function getAllPosts(): JournalPost[] {
  if (!fs.existsSync(DIR)) return []
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(readPost)
    .filter((p): p is JournalPost => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPost(slug: string): JournalPost | undefined {
  return getAllPosts().find((p) => p.slug === slug)
}
