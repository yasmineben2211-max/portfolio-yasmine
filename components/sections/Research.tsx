import { projects } from "@/content/projects"
import { research } from "@/content/research"
import { tr, ui } from "@/lib/i18n"
import type { Locale } from "@/lib/types"
import Reveal from "../ui/Reveal"
import Terms from "../ui/Terms"

export default function Research({ locale }: { locale: Locale }) {
  const works = projects.filter((p) => research.projectIds.includes(p.id))
  if (!works.length && !research.interests.length) return null

  return (
    <div id="research" className="mt-24 scroll-mt-24 rounded-3xl border border-line/10 bg-surface p-6 sm:mt-32 sm:p-12">
      <Reveal className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="eyebrow">{tr(ui.sections.research, locale)}</p>
          <p className="mt-4 font-serif text-xl leading-snug text-ink sm:text-2xl">{tr(research.intro, locale)}</p>
          {research.interests.length > 0 && (
            <div className="mt-8">
              <h3 className="mb-3 text-sm font-medium text-muted">{tr(ui.research.interests, locale)}</h3>
              <Terms items={research.interests} locale={locale} />
            </div>
          )}
        </div>
        <div className="space-y-6">
          {works.map((w) => (
            <article key={w.id} className="border-l-2 border-accent pl-5">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">{tr(w.period, locale)} · {tr(w.context, locale)}</p>
              <h3 className="mt-1 font-serif text-xl text-ink">{tr(w.title, locale)}</h3>
              <p className="mt-2 leading-relaxed text-muted">{tr(w.overview, locale)}</p>
            </article>
          ))}
          {research.directions.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-medium text-muted">{tr(ui.research.directions, locale)}</h3>
              <ul className="space-y-2">
                {research.directions.map((d) => (
                  <li key={d.fr} className="flex gap-3 text-ink"><span className="text-accent">→</span>{tr(d, locale)}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Reveal>
    </div>
  )
}
