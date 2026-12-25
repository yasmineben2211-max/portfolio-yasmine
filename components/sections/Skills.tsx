import { skillGroups } from "@/content/skills"
import { tr, ui } from "@/lib/i18n"
import type { Locale } from "@/lib/types"
import Reveal from "../ui/Reveal"
import SectionHeader from "../ui/SectionHeader"

export default function Skills({ locale }: { locale: Locale }) {
  const title =
    locale === "fr" ? (
      <>Une double compétence <em className="text-accent">hardware & software</em>.</>
    ) : (
      <>A dual <em className="text-accent">hardware & software</em> skill set.</>
    )

  return (
    <section id="skills" className="border-y border-line/10 bg-surface/60">
      <div className="mx-auto max-w-content px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeader number="03" eyebrow={tr(ui.sections.skills, locale)} title={title} />
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line/10 bg-line/10 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 0.05} className="bg-surface p-6 sm:p-7">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-serif text-xl text-ink">{tr(g.title, locale)}</h3>
              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-[0.95rem] text-muted sm:block sm:space-y-2">
                {g.skills.map((s) => {
                  const label = tr(s, locale)
                  return (
                    <li key={label} className="flex items-center gap-2.5">
                      <span aria-hidden className="h-px w-3 bg-accent/60" />
                      {label}
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
