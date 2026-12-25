import Reveal from "./Reveal"

/** En-tête de section façon carnet : numéro, sur-titre, titre éditorial, introduction. */
export default function SectionHeader({
  number,
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  number: string
  eyebrow: string
  title: React.ReactNode
  intro?: string
  align?: "left" | "center"
}) {
  const center = align === "center"
  return (
    <Reveal className={`mb-12 max-w-3xl sm:mb-16 ${center ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span>{number}</span>
        <span aria-hidden className="h-px w-8 bg-accent/50" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  )
}
