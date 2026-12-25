import { profile } from "@/content/profile"
import { tr, ui } from "@/lib/i18n"
import type { Locale } from "@/lib/types"
import Reveal from "../ui/Reveal"
import Icon from "../ui/Icon"
import SignalLine from "../ui/SignalLine"

export default function Contact({ locale }: { locale: Locale }) {
  const rows = [
    { icon: "mail", label: "Email", value: profile.links.email, href: `mailto:${profile.links.email}` },
    { icon: "linkedin", label: "LinkedIn", value: profile.links.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.links.linkedin },
    { icon: "github", label: "GitHub", value: profile.links.github.replace(/^https?:\/\//, ""), href: profile.links.github },
  ]

  return (
    <section id="contact" className="px-5 pb-24 pt-8 sm:px-8 sm:pb-32">
      <Reveal className="relative mx-auto max-w-content overflow-hidden rounded-[2rem] bg-accent px-6 py-16 text-on-accent sm:px-14 sm:py-20">
        <SignalLine className="absolute inset-x-0 top-8 h-8 w-full text-on-accent/25" />
        <div className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-on-accent/70">07 — {tr(ui.nav.contact, locale)}</p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight sm:text-6xl">{tr(ui.sections.contact, locale)}</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-accent/85">{tr(ui.contact.lead, locale)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.links.email}`} className="inline-flex h-11 items-center gap-2 rounded-full bg-on-accent px-6 text-sm font-medium text-accent transition hover:opacity-90">
                <Icon name="mail" size={16} /> {tr(ui.contact.email, locale)}
              </a>
              <a href={encodeURI(profile.cv)} download={profile.cvDownloadName} className="inline-flex h-11 items-center gap-2 rounded-full border border-on-accent/40 px-6 text-sm font-medium transition hover:bg-on-accent/10">
                <Icon name="download" size={16} /> {tr(ui.hero.cv, locale)}
              </a>
            </div>
          </div>
          <ul className="divide-y divide-on-accent/20 border-y border-on-accent/20">
            {rows.map((r) => (
              <li key={r.label}>
                <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group flex items-center gap-4 py-4">
                  <Icon name={r.icon} size={20} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[0.68rem] uppercase tracking-wider text-on-accent/60">{r.label}</span>
                    <span className="block truncate">{r.value}</span>
                  </span>
                  <Icon name="arrow" size={18} className="transition group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
