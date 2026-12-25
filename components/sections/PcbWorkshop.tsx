import Image from "next/image"
import { pcbWorkshop } from "@/content/projects"
import { tr } from "@/lib/i18n"
import type { Locale } from "@/lib/types"
import Reveal from "../ui/Reveal"

/** Bande de photos : les étapes de fabrication d'une carte, du schéma à la soudure. */
export default function PcbWorkshop({ locale }: { locale: Locale }) {
  if (!pcbWorkshop.length) return null
  return (
    <Reveal className="mt-24 sm:mt-32">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{locale === "fr" ? "Atelier" : "Workshop"}</p>
          <h3 className="mt-2 font-serif text-3xl text-ink">
            {locale === "fr" ? <>Du schéma <em className="text-accent">à la carte</em></> : <>From schematic <em className="text-accent">to board</em></>}
          </h3>
        </div>
        <p className="max-w-sm text-sm text-muted">
          {locale === "fr"
            ? "Fabriquer un circuit imprimé de A à Z : simulation, routage, typon, insolation, gravure, perçage et soudure."
            : "Making a printed circuit board from A to Z: simulation, layout, artwork, UV exposure, etching, drilling and soldering."}
        </p>
      </div>
      <ol className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 [scrollbar-width:thin]">
        {pcbWorkshop.map((step, i) => (
          <li key={step.src} className="w-52 shrink-0 snap-start sm:w-60">
            <figure>
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-line/10 bg-surface">
                <Image src={step.src} alt={tr(step.caption, locale)} fill sizes="240px" className="object-cover" />
              </div>
              <figcaption className="mt-3 flex items-baseline gap-2 text-sm text-ink">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                {tr(step.caption, locale)}
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
    </Reveal>
  )
}
