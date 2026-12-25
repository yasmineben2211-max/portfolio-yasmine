import { tr } from "@/lib/i18n"
import type { Locale, Term } from "@/lib/types"

/** Liste d'étiquettes techniques. */
export default function Terms({ items, locale, className = "" }: { items: Term[]; locale: Locale; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((t) => {
        const label = tr(t, locale)
        return (
          <li key={label} className="chip">
            {label}
          </li>
        )
      })}
    </ul>
  )
}
