import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import JournalList from "@/components/journal/JournalList"
import SignalLine from "@/components/ui/SignalLine"
import { isLocale, tr, ui } from "@/lib/i18n"
import { getAllPosts, journalTags } from "@/lib/journal"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return {
    title: "Engineering Journal",
    description: tr(ui.journal.intro, locale),
    alternates: { canonical: `/${locale}/journal`, languages: { fr: "/fr/journal", en: "/en/journal" } },
  }
}

export default async function JournalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const posts = getAllPosts().sort((a, b) => Number(b.lang === locale) - Number(a.lang === locale) || (a.date < b.date ? 1 : -1))

  return (
    <div className="mx-auto max-w-content px-5 pb-24 pt-32 sm:px-8 sm:pb-32 sm:pt-40">
      <Link href={`/${locale}`} className="font-mono text-xs uppercase tracking-wider text-muted hover:text-accent">
        ← {tr(ui.journal.home, locale)}
      </Link>
      <header className="mb-14 mt-8 max-w-3xl">
        <p className="eyebrow">✎ Journal</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight text-ink sm:text-7xl">
          Engineering <em className="text-accent">Journal</em>
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">{tr(ui.journal.intro, locale)}</p>
        <SignalLine className="mt-10 h-6 w-full max-w-md text-rose/60" />
      </header>
      <JournalList posts={posts} locale={locale} tagLabels={journalTags} />
    </div>
  )
}
