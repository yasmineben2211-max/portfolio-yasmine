'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { tr, ui } from "@/lib/i18n"
import type { Locale } from "@/lib/types"
import ThemeToggle from "./ThemeToggle"
import Icon from "../ui/Icon"

const sections = ["about", "journey", "skills", "projects", "now", "beyond"] as const

export default function Navbar({ locale, name }: { locale: Locale; name: string }) {
  const pathname = usePathname() ?? `/${locale}`
  const isHome = pathname === `/${locale}`
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>("")
  const [scrolled, setScrolled] = useState(false)

  const other: Locale = locale === "fr" ? "en" : "fr"
  const switchHref = pathname.replace(/^\/(fr|en)/, `/${other}`)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!isHome) return
    const els = sections.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [isHome])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  const href = (id: string) => (isHome ? `#${id}` : `/${locale}#${id}`)
  const journalActive = pathname.startsWith(`/${locale}/journal`)

  const linkClass = (on: boolean) =>
    `relative py-1 text-sm transition-colors ${on ? "text-ink" : "text-muted hover:text-ink"} after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-accent after:transition-all ${on ? "after:w-full" : "after:w-0 hover:after:w-full"}`

  return (
    <>
      <a href="#main" className="sr-only z-[70] rounded bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {tr(ui.a11y.skip, locale)}
      </a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled || open ? "border-b border-line/10 bg-bg/85 backdrop-blur-md" : "bg-transparent"}`}>
        <nav aria-label={tr(ui.a11y.mainNav, locale)} className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:px-8">
          <Link href={`/${locale}`} className="font-serif text-lg tracking-tight text-ink">
            {name.split(" ")[0]}<span className="text-accent">.</span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {sections.map((id) => (
              <li key={id}>
                <a href={href(id)} className={linkClass(active === id)} aria-current={active === id ? "true" : undefined}>
                  {tr(ui.nav[id], locale)}
                </a>
              </li>
            ))}
            <li>
              <Link href={`/${locale}/journal`} className={linkClass(journalActive)} aria-current={journalActive ? "page" : undefined}>
                {tr(ui.nav.journal, locale)}
              </Link>
            </li>
          </ul>

          <div className="flex items-center gap-1">
            <Link
              href={switchHref}
              hrefLang={other}
              aria-label={tr(ui.a11y.switchLang, locale)}
              className="flex h-9 items-center rounded-full px-3 font-mono text-xs uppercase tracking-wider text-muted transition hover:bg-line/5 hover:text-ink"
            >
              <span className="text-ink">{locale}</span>
              <span className="mx-1 text-line/30">/</span>
              {other}
            </Link>
            <ThemeToggle toLight={tr(ui.a11y.themeToLight, locale)} toDark={tr(ui.a11y.themeToDark, locale)} />
            <a href={href("contact")} className="ml-2 hidden h-9 items-center rounded-full bg-accent px-4 text-sm font-medium text-on-accent transition hover:opacity-90 sm:inline-flex">
              {tr(ui.nav.contact, locale)}
            </a>
            <button
              type="button"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={tr(open ? ui.a11y.closeMenu : ui.a11y.menu, locale)}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? "close" : "menu"} size={20} />
            </button>
          </div>
        </nav>

        {open && (
          <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line/10 bg-bg px-6 pb-10 pt-6 lg:hidden">
            <ul className="space-y-1">
              {[...sections, "contact" as const].map((id, i) => (
                <li key={id}>
                  <a href={href(id)} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-line/10 py-4 font-serif text-2xl text-ink">
                    <span className="font-mono text-xs text-accent">0{i + 1}</span>
                    {tr(ui.nav[id], locale)}
                  </a>
                </li>
              ))}
              <li>
                <Link href={`/${locale}/journal`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4 font-serif text-2xl text-ink">
                  <span className="font-mono text-xs text-accent">✎</span>
                  {tr(ui.nav.journal, locale)}
                </Link>
              </li>
            </ul>
          </div>
        )}
      </header>
    </>
  )
}
