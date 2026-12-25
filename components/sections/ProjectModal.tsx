'use client'

import Image from "next/image"
import type { Project } from "@/content/projects"
import { domainLabels } from "@/content/projects"
import { tr, ui } from "@/lib/i18n"
import type { Locale } from "@/lib/types"
import Modal from "../ui/Modal"
import Terms from "../ui/Terms"
import Icon from "../ui/Icon"

export default function ProjectModal({ project, locale, onClose }: { project: Project | null; locale: Locale; onClose: () => void }) {
  return (
    <Modal open={!!project} onClose={onClose} label={project ? tr(project.title, locale) : ""} closeLabel={tr(ui.a11y.close, locale)}>
      {project && (
        <article className="space-y-9">
          <header className="pr-10">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              {tr(project.period, locale)} · {tr(project.context, locale)}
            </p>
            <h3 className="mt-2 font-serif text-3xl leading-tight text-ink sm:text-4xl">{tr(project.title, locale)}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.domains.map((d) => (
                <span key={d} className="rounded-full bg-accent-soft/70 px-3 py-1 text-xs text-ink">{tr(domainLabels[d], locale)}</span>
              ))}
              {project.team && <span className="rounded-full border border-line/15 px-3 py-1 text-xs text-muted">{tr(ui.projects.team, locale)}</span>}
            </div>
          </header>

          {project.image && (
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-bg">
              <Image src={project.image} alt={tr(project.title, locale)} fill sizes="(min-width: 896px) 820px, 100vw" className="object-contain" />
            </div>
          )}

          <section>
            <h4 className="eyebrow mb-3">{tr(ui.projects.context, locale)}</h4>
            <p className="text-lg leading-relaxed text-ink/90">{tr(project.overview, locale)}</p>
          </section>

          <section>
            <h4 className="eyebrow mb-4">{tr(ui.projects.highlights, locale)}</h4>
            <div className="grid gap-3 sm:grid-cols-2">
              {project.highlights.map((h, i) => (
                <div key={h.title.fr} className="rounded-xl border border-line/10 bg-bg p-5">
                  <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-1 font-medium text-ink">{tr(h.title, locale)}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{tr(h.text, locale)}</p>
                </div>
              ))}
            </div>
          </section>

          {project.results && project.results.length > 0 && (
            <section>
              <h4 className="eyebrow mb-3">{tr(ui.projects.results, locale)}</h4>
              <ul className="space-y-2">
                {project.results.map((r) => (
                  <li key={r.fr} className="flex gap-2 text-ink"><Icon name="check" size={18} className="mt-0.5 shrink-0 text-sage" />{tr(r, locale)}</li>
                ))}
              </ul>
            </section>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <section>
              <h4 className="eyebrow mb-4">{tr(ui.projects.gallery, locale)}</h4>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.gallery.map((g) => (
                  <figure key={g.src}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-bg">
                      <Image src={g.src} alt={tr(g.caption, locale)} fill sizes="(min-width: 640px) 400px, 100vw" className="object-cover" />
                    </div>
                    <figcaption className="mt-2 font-mono text-xs text-muted">{tr(g.caption, locale)}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section>
            <h4 className="eyebrow mb-3">{tr(ui.projects.stack, locale)}</h4>
            <Terms items={project.stack} locale={locale} />
          </section>

          {(project.github || project.demo) && (
            <div className="flex flex-wrap gap-3 border-t border-line/10 pt-6">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <Icon name="github" size={16} /> {tr(ui.projects.code, locale)}
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <Icon name="external" size={16} /> {tr(ui.projects.demo, locale)}
                </a>
              )}
            </div>
          )}
        </article>
      )}
    </Modal>
  )
}
