import { profile } from "@/content/profile"
import { tr, ui } from "@/lib/i18n"
import type { Locale } from "@/lib/types"
import SignalLine from "../ui/SignalLine"

export default function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-line/10">
      <div className="mx-auto max-w-content px-5 py-10 sm:px-8">
        <SignalLine className="mb-8 h-6 w-full text-rose/50" />
        <div className="flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="max-w-md sm:text-right">{tr(ui.footer.built, locale)}</p>
        </div>
      </div>
    </footer>
  )
}
