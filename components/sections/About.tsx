import { about } from "@/content/about"
import { tr, ui } from "@/lib/i18n"
import type { Locale } from "@/lib/types"
import Reveal from "../ui/Reveal"
import SectionHeader from "../ui/SectionHeader"

export default function About({ locale }: { locale: Locale }) {
  const title =
    locale === "fr" ? (
      <>Du capteur <em className="text-accent">au modèle</em>.</>
    ) : (
      <>From sensor <em className="text-accent">to model</em>.</>
    )

  return (
    <section id="about" className="mx-auto max-w-content px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeader number="01" eyebrow={tr(ui.sections.about, locale)} title={title} />

      <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className={`leading-relaxed ${i === 0 ? "text-xl text-ink first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-accent" : "text-lg text-muted"}`}>
                {tr(p, locale)}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="space-y-10">
          <Reveal>
            <h3 className="eyebrow mb-4">{locale === "fr" ? "Ma personnalité" : "Who I am"}</h3>
            <ul className="flex flex-wrap gap-2">
              {about.traits.map((t) => (
                <li key={t.fr} className="rounded-full bg-accent-soft/70 px-4 py-1.5 font-serif text-[0.95rem] italic text-ink">
                  {tr(t, locale)}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.05}>
            <h3 className="eyebrow mb-4">{locale === "fr" ? "Ce qui me passionne" : "What drives me"}</h3>
            <ul className="divide-y divide-line/10 border-y border-line/10">
              {about.interests.map((t, i) => (
                <li key={t.fr} className="flex items-baseline gap-4 py-3 text-ink">
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {tr(t, locale)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
