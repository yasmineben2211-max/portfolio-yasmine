import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { notFound } from "next/navigation"
import "../globals.css"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { profile } from "@/content/profile"
import { isLocale, locales, tr } from "@/lib/i18n"

const serif = localFont({
  src: [
    { path: "../fonts/fraunces-latin-opsz-normal.woff2", style: "normal" },
    { path: "../fonts/fraunces-latin-opsz-italic.woff2", style: "italic" },
  ],
  variable: "--font-serif",
  weight: "100 900",
  display: "swap",
})
const sans = localFont({ src: "../fonts/inter-latin-wght-normal.woff2", variable: "--font-sans", weight: "100 900", display: "swap" })
const mono = localFont({ src: "../fonts/jetbrains-mono-latin-wght-normal.woff2", variable: "--font-mono", weight: "100 800", display: "swap" })

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F0E6" },
    { media: "(prefers-color-scheme: dark)", color: "#1A181C" },
  ],
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const title = `${profile.name} — ${tr(profile.role, locale)}`
  const description = tr(profile.pitch, locale)
  return {
    metadataBase: new URL(profile.siteUrl),
    title: { default: title, template: `%s · ${profile.name}` },
    description,
    alternates: { canonical: `/${locale}`, languages: { fr: "/fr", en: "/en" } },
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      title,
      description,
      url: `/${locale}`,
      siteName: profile.name,
      images: [{ url: profile.portrait, width: 864, height: 1360, alt: profile.name }],
    },
    twitter: { card: "summary", title, description, images: [profile.portrait] },
    authors: [{ name: profile.name }],
  }
}

// Applique le thème avant l'affichage pour éviter un flash de couleur
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark')}catch(e){}})()`

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: tr(profile.role, locale),
    url: `${profile.siteUrl}/${locale}`,
    image: `${profile.siteUrl}${profile.portrait}`,
    sameAs: [profile.links.linkedin, profile.links.github],
  }

  return (
    <html lang={locale} suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Navbar locale={locale} name={profile.name} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  )
}
