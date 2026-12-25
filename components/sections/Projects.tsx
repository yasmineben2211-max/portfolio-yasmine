'use client'

import { useMemo, useState } from "react"
import { domainLabels, projects, type Project } from "@/content/projects"
import { tr, ui } from "@/lib/i18n"
import type { Domain, Locale } from "@/lib/types"
import ProjectCard from "./ProjectCard"
import ProjectModal from "./ProjectModal"
import Reveal from "../ui/Reveal"

const INITIAL = 6

export default function Projects({ locale, header, children }: { locale: Locale; header: React.ReactNode; children?: React.ReactNode }) {
  const [domain, setDomain] = useState<Domain | "all">("all")
  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState<Project | null>(null)

  // Filtres : seulement les domaines qui ont au moins un projet
  const domains = useMemo(() => {
    const used = new Set(projects.flatMap((p) => p.domains))
    return (Object.keys(domainLabels) as Domain[]).filter((d) => used.has(d))
  }, [])

  const list = useMemo(() => {
    const filtered = projects.filter((p) => domain === "all" || p.domains.includes(domain))
    // « À la une » d'abord, dans l'ordre du fichier content/projects.ts ; puis les autres du plus récent au plus ancien
    return filtered.sort((a, b) => {
      if (domain === "all" && !!a.featured !== !!b.featured) return a.featured ? -1 : 1
      if (domain === "all" && a.featured && b.featured) return projects.indexOf(a) - projects.indexOf(b)
      return a.start < b.start ? 1 : -1
    })
  }, [domain])

  const visible = showAll || domain !== "all" ? list : list.slice(0, INITIAL)

  return (
    <section id="projects" className="mx-auto max-w-content px-5 py-24 sm:px-8 sm:py-32">
      {header}

      <div role="group" aria-label={tr(ui.sections.projects, locale)} className="mb-10 flex flex-wrap gap-2">
        {(["all", ...domains] as const).map((d) => {
          const count = d === "all" ? projects.length : projects.filter((p) => p.domains.includes(d)).length
          return (
            <button
              key={d}
              type="button"
              aria-pressed={domain === d}
              onClick={() => setDomain(d)}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${domain === d ? "border-accent bg-accent text-on-accent" : "border-line/15 text-muted hover:border-accent hover:text-ink"}`}
            >
              {d === "all" ? tr(ui.projects.all, locale) : tr(domainLabels[d], locale)}
              <span className="ml-1.5 font-mono text-[0.7rem] opacity-70">{count}</span>
            </button>
          )
        })}
      </div>

      {visible.length === 0 ? (
        <p className="text-muted">{tr(ui.projects.empty, locale)}</p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 3) * 0.05} className="relative">
              <ProjectCard project={p} locale={locale} onOpen={() => setSelected(p)} />
            </Reveal>
          ))}
        </ul>
      )}

      {domain === "all" && list.length > INITIAL && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} className="btn-ghost">
            {showAll ? tr(ui.projects.showLess, locale) : `${tr(ui.projects.showAll, locale)} (${list.length})`}
          </button>
        </div>
      )}

      {children}

      <ProjectModal project={selected} locale={locale} onClose={() => setSelected(null)} />
    </section>
  )
}
