import { tr, ui } from "@/lib/i18n"
import type { Locale, Status } from "@/lib/types"

const styles: Record<Status, string> = {
  planned: "border-line/20 text-muted",
  "in-progress": "border-amber/40 bg-amber/10 text-amber",
  completed: "border-sage/40 bg-sage/10 text-sage",
}
const dots: Record<Status, string> = {
  planned: "border border-muted bg-transparent",
  "in-progress": "bg-amber animate-pulse",
  completed: "bg-sage",
}

export default function StatusBadge({ status, locale }: { status: Status; locale: Locale }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider ${styles[status]}`}>
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${dots[status]}`} />
      {tr(ui.status[status], locale)}
    </span>
  )
}
