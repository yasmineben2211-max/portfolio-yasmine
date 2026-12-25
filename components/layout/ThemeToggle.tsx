'use client'

import { useSyncExternalStore } from "react"
import Icon from "../ui/Icon"

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb)
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  return () => obs.disconnect()
}
const isDark = () => document.documentElement.classList.contains("dark")

export default function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false)

  const toggle = () => {
    const next = !isDark()
    document.documentElement.classList.toggle("dark", next)
    try { localStorage.setItem("theme", next ? "dark" : "light") } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? toLight : toDark}
      title={dark ? toLight : toDark}
      className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-line/5 hover:text-ink"
    >
      <Icon name={dark ? "sun" : "moon"} size={17} />
    </button>
  )
}
