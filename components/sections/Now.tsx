import Link from "next/link"
import { certifications, courses, lastUpdated, learningGoals, roadmap, type RoadmapProject } from "@/content/now"
import { domainLabels } from "@/content/projects"
import { formatDate, tr, ui } from "@/lib/i18n"
import type { JournalPost } from "@/lib/journal-meta"
import type { Locale, Status } from "@/lib/types"
import Reveal from "../ui/Reveal"
import SectionHeader from "../ui/SectionHeader"
import StatusBadge from "../ui/StatusBadge"
import Terms from "../ui/Terms"
import Icon from "../ui/Icon"
import PostCard from "../journal/PostCard"

const order: Record<Status, number> = { "in-progress": 0, planned: 1, completed: 2 }

function Progress({ value, label }: { value: number; label: string }) {
  const v = Math.max(0, Math.min(100, Math.round(value)))
  return (
    <div className="mt-4">
      <div className="mb-1 flex justify-between font-mono text-[0.68rem] uppercase tracking-wider text-muted">
        <span>{label}</span>
        <span>{v}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-line/10" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className="h-full rounded-full bg-accent" style={{ width: `${v}%` }} />
      </div>
    </div>
  )
}

function RoadmapCard({ p, locale }: { p: RoadmapProject; locale: Locale }) {
  const done = p.milestones.filter((m) => m.done).length
  const hasDetails = p.milestones.length > 0 || p.log.length > 0
  return (
    <article className="card flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <StatusBadge status={p.status} locale={locale} />
        <span className="text-right font-mono text-[0.68rem] uppercase tracking-wider text-muted">
          {p.domains.map((d) => tr(domainLabels[d], locale)).join(" / ")}
        </span>
      </div>
      <h3 className="mt-4 font-serif text-xl leading-snug text-ink">{tr(p.title, locale)}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-muted">{tr(p.description, locale)}</p>

      {typeof p.progress === "number" && <Progress value={p.progress} label={tr(ui.now.progress, locale)} />}

      <Terms items={p.skills} locale={locale} className="mt-5" />

      {hasDetails && (
        <details className="group mt-5 border-t border-line/10 pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-accent">
            <span>
              {p.milestones.length > 0 && `${tr(ui.now.milestones, locale)} ${done}/${p.milestones.length}`}
              {p.milestones.length > 0 && p.log.length > 0 && " · "}
              {p.log.length > 0 && `${tr(ui.now.log, locale)} (${p.log.length})`}
            </span>
            <span aria-hidden className="transition group-open:rotate-45">+</span>
          </summary>
          {p.milestones.length > 0 && (
            <ol className="mt-4 space-y-2">
              {p.milestones.map((m) => (
                <li key={m.label.fr} className="flex items-start gap-2.5 text-sm">
                  <span aria-hidden className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${m.done ? "border-sage bg-sage text-bg" : "border-line/30"}`}>
                    {m.done && <Icon name="check" size={12} />}
                  </span>
                  <span className={m.done ? "text-muted line-through decoration-line/30" : "text-ink"}>
                    <span className="sr-only">{m.done ? "✓ " : "○ "}</span>
                    {tr(m.label, locale)}
                  </span>
                </li>
              ))}
            </ol>
          )}
          {p.log.length > 0 && (
            <ol className="mt-5 space-y-4">
              {[...p.log].sort((a, b) => (a.date < b.date ? 1 : -1)).map((e) => (
                <li key={e.date + e.problem.fr} className="rounded-xl bg-bg p-4 text-sm">
                  <p className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">{formatDate(e.date, locale)}</p>
                  <p className="mt-2 text-ink"><span className="font-medium text-accent">{tr(ui.now.problem, locale)} · </span>{tr(e.problem, locale)}</p>
                  <p className="mt-1.5 text-ink"><span className="font-medium text-sage">{tr(ui.now.solution, locale)} · </span>{tr(e.solution, locale)}</p>
                </li>
              ))}
            </ol>
          )}
        </details>
      )}

      {p.github && (
        <a href={p.github} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent">
          <Icon name="github" size={15} /> GitHub
        </a>
      )}
    </article>
  )
}

export default function Now({ locale, posts }: { locale: Locale; posts: JournalPost[] }) {
  const sorted = [...roadmap].sort((a, b) => order[a.status] - order[b.status])
  const latest = posts.slice(0, 3)
  const title =
    locale === "fr" ? (
      <>Ce que j’apprends <em className="text-accent">et construis</em>.</>
    ) : (
      <>What I’m learning <em className="text-accent">and building</em>.</>
    )

  return (
    <section id="now" className="border-y border-line/10 bg-surface/60">
      <div className="mx-auto max-w-content px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeader number="05" eyebrow={tr(ui.sections.now, locale)} title={title} intro={tr(ui.now.intro, locale)} />
        <p className="-mt-8 mb-12 font-mono text-xs uppercase tracking-wider text-muted">
          {tr(ui.now.lastUpdate, locale)} · {formatDate(lastUpdated, locale)}
        </p>

        {/* Projets en cours et à venir */}
        {sorted.length > 0 && (
          <div>
            <h3 className="mb-6 font-serif text-2xl text-ink">{tr(ui.now.roadmap, locale)}</h3>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {sorted.map((p, i) => (
                <Reveal as="li" key={p.id} delay={(i % 3) * 0.05}>
                  <RoadmapCard p={p} locale={locale} />
                </Reveal>
              ))}
            </ul>
          </div>
        )}

        <div className={`mt-20 grid gap-12 ${[learningGoals, courses, certifications].filter((l) => l.length > 0).length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
          {/* Objectifs d'apprentissage */}
          {learningGoals.length > 0 && (
            <Reveal className="lg:col-span-1">
              <h3 className="mb-5 font-serif text-2xl text-ink">{tr(ui.now.learning, locale)}</h3>
              <ul className="divide-y divide-line/10 border-y border-line/10">
                {learningGoals.map((g) => (
                  <li key={g.id} className="py-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-ink">{tr(g.title, locale)}</span>
                      <StatusBadge status={g.status} locale={locale} />
                    </div>
                    {g.note && <p className="mt-1 text-sm text-muted">{tr(g.note, locale)}</p>}
                    {typeof g.progress === "number" && <Progress value={g.progress} label={tr(ui.now.progress, locale)} />}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {/* Formations en ligne */}
          {courses.length > 0 && (
            <Reveal delay={0.05}>
              <h3 className="mb-5 font-serif text-2xl text-ink">{tr(ui.now.courses, locale)}</h3>
              <ul className="space-y-3">
                {courses.map((c) => (
                  <li key={c.title} className="card p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium text-ink">{c.url ? <a href={c.url} target="_blank" rel="noopener noreferrer" className="link-underline">{c.title}</a> : c.title}</p>
                        <p className="mt-0.5 text-sm text-muted">{c.provider}{c.date && ` · ${formatDate(c.date, locale, { month: "short", year: "numeric" })}`}</p>
                      </div>
                      <StatusBadge status={c.status} locale={locale} />
                    </div>
                    {c.skills && <Terms items={c.skills} locale={locale} className="mt-3" />}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <Reveal delay={0.1}>
              <h3 className="mb-5 font-serif text-2xl text-ink">{tr(ui.now.certifications, locale)}</h3>
              <ul className="space-y-3">
                {certifications.map((c) => (
                  <li key={c.title} className="flex items-center gap-4 rounded-2xl border border-line/10 bg-surface p-4">
                    <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <Icon name="check" size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-medium text-ink">{c.title}{c.detail && <span className="font-normal text-muted"> · {tr(c.detail, locale)}</span>}</p>
                      <p className="text-sm text-muted">{c.issuer}{c.date && ` · ${formatDate(c.date, locale, { month: "short", year: "numeric" })}`}</p>
                    </div>
                    {c.url && (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="ml-auto text-sm text-accent hover:underline">{tr(ui.now.verify, locale)}</a>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        {/* Derniers articles du Journal */}
        <div className="mt-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-serif text-2xl text-ink">{tr(ui.now.latestJournal, locale)}</h3>
            <Link href={`/${locale}/journal`} className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
              {tr(ui.now.seeJournal, locale)} <Icon name="arrow" size={15} />
            </Link>
          </div>
          {latest.length > 0 ? (
            <ul className="grid gap-5 md:grid-cols-3">
              {latest.map((p) => (
                <li key={p.slug}><PostCard post={p} locale={locale} /></li>
              ))}
            </ul>
          ) : (
            <p className="rounded-2xl border border-dashed border-line/20 p-8 text-center text-muted">
              <span className="font-serif text-lg italic text-ink">{tr(ui.journal.empty, locale)}</span>
              <br />
              <span className="text-sm">{tr(ui.journal.intro, locale)}</span>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
