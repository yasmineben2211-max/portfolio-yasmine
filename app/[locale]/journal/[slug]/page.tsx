import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { roadmap } from "@/content/now"
import { formatDate, isLocale, locales, tr, ui } from "@/lib/i18n"
import { getAllPosts, getPost, journalTags } from "@/lib/journal"

export function generateStaticParams() {
  const posts = getAllPosts()
  return locales.flatMap((locale) => posts.map((p) => ({ locale, slug: p.slug })))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params
  const post = getPost(slug)
  if (!post || !isLocale(locale)) return {}
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/${post.lang}/journal/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.summary, publishedTime: post.date },
  }
}

export default async function PostPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const post = getPost(slug)
  if (!post) notFound()
  const project = post.project ? roadmap.find((r) => r.id === post.project) : undefined

  return (
    <article className="mx-auto max-w-2xl px-5 pb-24 pt-32 sm:pb-32 sm:pt-40">
      <Link href={`/${locale}/journal`} className="font-mono text-xs uppercase tracking-wider text-muted hover:text-accent">
        ← {tr(ui.journal.back, locale)}
      </Link>
      <header className="mb-12 mt-8">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">
          {formatDate(post.date, locale)} · {post.readingMinutes} {tr(ui.journal.read, locale)}
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">{post.title}</h1>
        {post.summary && <p className="mt-5 text-xl leading-relaxed text-muted">{post.summary}</p>}
        <div className="mt-6 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span key={t} className="chip">{journalTags[t][locale]}</span>
          ))}
          {project && <span className="chip border-accent/30 text-accent">↳ {tr(project.title, locale)}</span>}
        </div>
        {post.lang !== locale && (
          <p className="mt-6 rounded-xl bg-accent-soft/60 px-4 py-3 text-sm text-ink">{tr(ui.journal.otherLang, locale)}</p>
        )}
      </header>
      <div lang={post.lang} className="prose-journal" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  )
}
