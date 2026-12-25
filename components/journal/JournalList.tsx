'use client'

import { useMemo, useState } from "react"
import { tr, ui } from "@/lib/i18n"
import type { JournalPost, JournalTag } from "@/lib/journal-meta"
import type { Locale } from "@/lib/types"
import PostCard from "./PostCard"

export default function JournalList({ posts, locale, tagLabels }: { posts: JournalPost[]; locale: Locale; tagLabels: Record<JournalTag, { fr: string; en: string }> }) {
  const [tag, setTag] = useState<JournalTag | "all">("all")
  const tags = useMemo(() => (Object.keys(tagLabels) as JournalTag[]).filter((t) => posts.some((p) => p.tags.includes(t))), [posts, tagLabels])
  const list = posts.filter((p) => tag === "all" || p.tags.includes(tag))

  if (posts.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line/20 px-6 py-20 text-center">
        <p className="font-serif text-2xl italic text-ink">{tr(ui.journal.empty, locale)}</p>
      </div>
    )
  }

  return (
    <>
      {tags.length > 1 && (
        <div role="group" aria-label="Tags" className="mb-10 flex flex-wrap gap-2">
          {(["all", ...tags] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(t)}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${tag === t ? "border-accent bg-accent text-on-accent" : "border-line/15 text-muted hover:border-accent hover:text-ink"}`}
            >
              {t === "all" ? tr(ui.journal.all, locale) : tagLabels[t][locale]}
            </button>
          ))}
        </div>
      )}
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug}><PostCard post={p} locale={locale} /></li>
        ))}
      </ul>
    </>
  )
}
