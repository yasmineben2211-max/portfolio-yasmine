import Image from "next/image"
import type { Project } from "@/content/projects"
import { domainLabels } from "@/content/projects"
import { tr, ui } from "@/lib/i18n"
import type { Locale } from "@/lib/types"
import Icon from "../ui/Icon"
import SignalLine from "../ui/SignalLine"

export default function ProjectCard({ project, locale, onOpen }: { project: Project; locale: Locale; onOpen: () => void }) {
  return (
    <article className="group card flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_18px_40px_-20px_rgb(var(--accent)/0.35)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-accent-soft/50">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <SignalLine className="h-8 w-3/4 text-accent/50" />
            <span className="font-mono text-xs uppercase tracking-widest text-accent/70">{project.stack.slice(0, 3).map((s) => tr(s, locale)).join(" · ")}</span>
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {project.team && (
            <span className="rounded-full bg-surface/90 px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-ink backdrop-blur">
              {tr(ui.projects.team, locale)}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
          {tr(project.period, locale)} · {project.domains.map((d) => tr(domainLabels[d], locale)).join(" / ")}
        </p>
        <h3 className="mt-2 font-serif text-xl leading-snug text-ink">
          {/* le bouton couvre toute la carte pour un clic facile, tout en restant accessible au clavier */}
          <button type="button" onClick={onOpen} className="text-left after:absolute after:inset-0 focus-visible:outline-none [&:focus-visible]:after:rounded-2xl [&:focus-visible]:after:outline [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-accent">
            {tr(project.title, locale)}
          </button>
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 leading-relaxed text-muted">{tr(project.summary, locale)}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <ul className="flex min-w-0 flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((s) => (
              <li key={tr(s, locale)} className="chip">{tr(s, locale)}</li>
            ))}
          </ul>
          <span className="flex shrink-0 items-center gap-2 text-muted">
            {project.github && <Icon name="github" size={16} />}
            <Icon name="arrow" size={18} className="text-accent transition group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  )
}
