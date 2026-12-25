import Image from "next/image"
import { profile } from "@/content/profile"
import { tr, ui } from "@/lib/i18n"
import type { Locale } from "@/lib/types"
import Reveal from "../ui/Reveal"
import SignalLine from "../ui/SignalLine"
import Icon from "../ui/Icon"

export default function Hero({ locale }: { locale: Locale }) {
  const [first, ...rest] = profile.name.split(" ")
  const availability = tr(profile.availability, locale)

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* trame discrète */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(var(--line)/0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      <div className="relative mx-auto grid max-w-content items-center gap-14 px-5 pb-20 sm:px-8 md:grid-cols-[1.25fr_1fr] md:pb-28">
        <div>
          <Reveal>
            <p className="font-mono text-sm text-accent">{tr(profile.tagline, locale)}</p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-5 font-serif text-[2.9rem] leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[5.4rem]">
              {first}
              <br />
              <span className="italic text-accent">{rest.join(" ")}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-xl font-medium text-ink sm:text-2xl">{tr(profile.role, locale)}</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{tr(profile.pitch, locale)}</p>
          </Reveal>

          {availability && (
            <Reveal delay={0.15}>
              <p className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent-soft/60 px-4 py-2 text-sm text-ink">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {availability}
              </p>
            </Reveal>
          )}

          <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-3">
            <a href={encodeURI(profile.cv)} download={profile.cvDownloadName} className="btn-primary">
              <Icon name="download" size={16} />
              {tr(ui.hero.cv, locale)}
            </a>
            <a href="#contact" className="btn-ghost">
              {tr(ui.hero.contact, locale)}
              <Icon name="arrow" size={16} />
            </a>
          </Reveal>

          <Reveal delay={0.25} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="pin" size={15} /> {tr(profile.location, locale)}
            </span>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
              <Icon name="linkedin" size={15} /> LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
              <Icon name="github" size={15} /> GitHub
            </a>
          </Reveal>
        </div>

        {/* Portrait dans une arche, légendé comme une figure */}
        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[15rem] sm:max-w-[22rem] md:mx-0 md:justify-self-end">
          <div className="relative">
            <div aria-hidden className="absolute -inset-3 rounded-t-full border border-rose/40" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-accent-soft">
              <Image
                src={profile.portrait}
                alt={profile.name}
                fill
                priority
                sizes="(min-width: 768px) 352px, 80vw"
                className="object-cover object-top"
              />
            </div>
          </div>
          <p className="mt-4 flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
            <span>fig. 01</span>
            <span>{profile.shortName} · {locale === "fr" ? "ingénieure" : "engineer"}</span>
          </p>
        </Reveal>
      </div>

      <SignalLine className="relative mx-auto block h-8 w-full max-w-content px-5 text-rose/60 sm:px-8" />
    </section>
  )
}
