import Link from "next/link"
import { formatDate, tr, ui } from "@/lib/i18n"
import { journalTags, type JournalPost } from "@/lib/journal-meta"
import type { Locale } from "@/lib/types"

export default function PostCard({ post, locale }: { post: JournalPost; locale: Locale }) {
  return (
    <article className="group card relative flex h-full flex-col p-6 transition hover:border-accent/30">
      <p className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">
        {formatDate(post.date, locale, { day: "numeric", month: "short", year: "numeric" })} · {post.readingMinutes} {tr(ui.journal.read, locale)}
        {post.lang !== locale && <span className="ml-2 rounded bg-accent-soft px-1.5 py-0.5 text-ink">{post.lang.toUpperCase()}</span>}
      </p>
      <h3 className="mt-3 font-serif text-xl leading-snug text-ink">
        <Link href={`/${locale}/journal/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
          {post.title}
        </Link>
      </h3>
      {post.summary && <p className="mt-2 flex-1 leading-relaxed text-muted">{post.summary}</p>}
      {post.tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.map((t) => (
            <li key={t} className="chip">{journalTags[t][locale]}</li>
          ))}
        </ul>
      )}
    </article>
  )
}
