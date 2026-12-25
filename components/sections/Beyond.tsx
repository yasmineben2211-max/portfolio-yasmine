import { engagement, interests, languages } from "@/content/personal"
import { tr, ui } from "@/lib/i18n"
import type { Locale } from "@/lib/types"
import Reveal from "../ui/Reveal"
import SectionHeader from "../ui/SectionHeader"
import Icon from "../ui/Icon"

export default function Beyond({ locale }: { locale: Locale }) {
  const title =
    locale === "fr" ? (
      <>La curiosité <em className="text-accent">ne s’arrête pas</em> au labo.</>
    ) : (
      <>Curiosity <em className="text-accent">doesn’t stop</em> at the lab.</>
    )

  return (
    <section id="beyond" className="mx-auto max-w-content px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeader number="06" eyebrow={tr(ui.sections.beyond, locale)} title={title} />

      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-12">
          {engagement.length > 0 && (
            <Reveal>
              <h3 className="eyebrow mb-5">{tr(ui.beyond.engagement, locale)}</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {engagement.map((e) => (
                  <article key={e.title.fr} className="card p-6">
                    <h4 className="font-serif text-lg text-ink">{tr(e.title, locale)}</h4>
                    <p className="mt-2 leading-relaxed text-muted">{tr(e.text, locale)}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          )}

          {interests.length > 0 && (
            <Reveal delay={0.05}>
              <h3 className="eyebrow mb-5">{tr(ui.beyond.interests, locale)}</h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {interests.map((it) => (
                  <li key={it.title.fr} className="flex flex-col gap-3 rounded-2xl border border-line/10 p-4 transition hover:border-accent/30 hover:bg-accent-soft/30">
                    <Icon name={it.icon} size={22} className="text-accent" />
                    <span className="text-sm leading-snug text-ink">{tr(it.title, locale)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        {languages.length > 0 && (
          <Reveal delay={0.1}>
            <h3 className="eyebrow mb-5">{tr(ui.beyond.languages, locale)}</h3>
            <ul className="divide-y divide-line/10 border-y border-line/10">
              {languages.map((l) => (
                <li key={l.name.fr} className="flex items-baseline justify-between gap-4 py-4">
                  <span className="font-serif text-2xl text-ink">{tr(l.name, locale)}</span>
                  <span className="text-right font-mono text-xs uppercase tracking-wider text-muted">{tr(l.level, locale)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  )
}
