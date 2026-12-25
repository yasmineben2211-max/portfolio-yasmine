'use client'

import Image from "next/image"
import { useMemo, useState } from "react"
import { journey, type JourneyItem } from "@/content/journey"
import { tr, ui } from "@/lib/i18n"
import type { Locale } from "@/lib/types"
import Modal from "../ui/Modal"
import Terms from "../ui/Terms"
import Icon from "../ui/Icon"

type Filter = "all" | "education" | "experience"

function Logo({ item, size = 44 }: { item: JourneyItem; size?: number }) {
  if (item.logo) {
    return (
      <span className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line/10 bg-white" style={{ width: size, height: size }}>
        <Image src={item.logo} alt="" fill sizes={`${size}px`} className="object-contain p-1.5" />
      </span>
    )
  }
  // Pas de logo : une icône pour les écoles, des initiales pour les entreprises
  return (
    <span aria-hidden className="flex shrink-0 items-center justify-center rounded-xl border border-line/10 bg-accent-soft font-serif text-accent" style={{ width: size, height: size }}>
      {item.kind === "education" ? <Icon name="teach" size={Math.round(size * 0.5)} /> : item.org.slice(0, 2).toUpperCase()}
    </span>
  )
}

export default function Journey({ locale, header }: { locale: Locale; header: React.ReactNode }) {
  const [filter, setFilter] = useState<Filter>("all")
  const [selected, setSelected] = useState<JourneyItem | null>(null)

  const items = useMemo(
    () => [...journey].filter((i) => filter === "all" || i.kind === filter).sort((a, b) => (a.start < b.start ? 1 : -1)),
    [filter]
  )

  const filters: Filter[] = ["all", "experience", "education"]

  return (
    <section id="journey" className="mx-auto max-w-content px-5 py-24 sm:px-8 sm:py-32">
      {header}

      <div role="group" aria-label={tr(ui.sections.journey, locale)} className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${filter === f ? "border-accent bg-accent text-on-accent" : "border-line/15 text-muted hover:border-accent hover:text-ink"}`}
          >
            {tr(ui.journey[f], locale)}
          </button>
        ))}
      </div>

      <ol className="relative border-l border-line/15 sm:ml-32">
        {items.map((item) => {
          const hasDetails = Boolean(item.missions?.length)
          return (
            <li key={item.id} className="relative mb-10 pl-7 last:mb-0 sm:pl-10">
              <span
                aria-hidden
                className={`absolute -left-[7px] top-5 h-3.5 w-3.5 rounded-full border-2 border-bg ${item.kind === "experience" ? "bg-accent" : "bg-rose"}`}
              />
              <p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted sm:absolute sm:-left-36 sm:top-4 sm:mb-0 sm:w-28 sm:text-right">
                {tr(item.period, locale)}
              </p>

              <article className="card p-5 transition hover:border-accent/30 sm:p-6">
                <div className="flex gap-4">
                  <Logo item={item} />
                  <div className="min-w-0 flex-1">
                    <p className="eyebrow !text-[0.65rem] !tracking-[0.14em]">{tr(ui.journey[item.kind], locale)}</p>
                    <h3 className="mt-1 font-serif text-xl leading-snug text-ink">{tr(item.title, locale)}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {item.org} · {tr(item.place, locale)}
                    </p>
                  </div>
                </div>
                <p className="mt-4 leading-relaxed text-ink/85">{tr(item.summary, locale)}</p>
                {item.results?.map((r) => (
                  <p key={r.fr} className="mt-3 flex w-fit items-start gap-2 rounded-lg bg-sage/10 px-3 py-1.5 text-sm text-sage">
                    <Icon name="check" size={16} className="mt-0.5 shrink-0" />
                    {tr(r, locale)}
                  </p>
                ))}
                {hasDetails && (
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="mt-4 flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                  >
                    {tr(ui.journey.details, locale)} <Icon name="arrow" size={15} />
                  </button>
                )}
              </article>
            </li>
          )
        })}
      </ol>

      <Modal open={!!selected} onClose={() => setSelected(null)} label={selected ? tr(selected.title, locale) : ""} closeLabel={tr(ui.a11y.close, locale)}>
        {selected && (
          <div className="space-y-8">
            <div className="flex gap-4 pr-10">
              <Logo item={selected} size={64} />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent">{selected.org}</p>
                <h3 className="mt-1 font-serif text-2xl leading-tight text-ink sm:text-3xl">{tr(selected.title, locale)}</h3>
                <p className="mt-2 text-sm text-muted">
                  {tr(selected.period, locale)} · {tr(selected.place, locale)}
                </p>
              </div>
            </div>
            <p className="border-l-2 border-accent pl-4 text-lg leading-relaxed text-ink/90">{tr(selected.summary, locale)}</p>
            {selected.missions && (
              <div>
                <h4 className="eyebrow mb-4">{tr(ui.journey.missions, locale)}</h4>
                <ol className="grid gap-3 sm:grid-cols-2">
                  {selected.missions.map((m, i) => (
                    <li key={m.fr} className="flex gap-3 rounded-xl bg-bg p-4 text-ink/90">
                      <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <span className="leading-relaxed">{tr(m, locale)}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {selected.results && (
              <div>
                <h4 className="eyebrow mb-3">{tr(ui.projects.results, locale)}</h4>
                <ul className="space-y-2">
                  {selected.results.map((r) => (
                    <li key={r.fr} className="flex gap-2 text-ink"><Icon name="check" size={18} className="mt-0.5 shrink-0 text-sage" />{tr(r, locale)}</li>
                  ))}
                </ul>
              </div>
            )}
            {selected.skills && (
              <div>
                <h4 className="eyebrow mb-3">{tr(ui.journey.tools, locale)}</h4>
                <Terms items={selected.skills} locale={locale} />
              </div>
            )}
          </div>
        )}
      </Modal>
    </section>
  )
}
