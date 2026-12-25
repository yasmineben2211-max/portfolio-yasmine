import { notFound } from "next/navigation"
import Hero from "@/components/sections/Hero"
import About from "@/components/sections/About"
import Journey from "@/components/sections/Journey"
import Skills from "@/components/sections/Skills"
import Projects from "@/components/sections/Projects"
import Research from "@/components/sections/Research"
import PcbWorkshop from "@/components/sections/PcbWorkshop"
import Now from "@/components/sections/Now"
import Beyond from "@/components/sections/Beyond"
import Contact from "@/components/sections/Contact"
import SectionHeader from "@/components/ui/SectionHeader"
import { isLocale, tr, ui } from "@/lib/i18n"
import { getAllPosts } from "@/lib/journal"

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  // Articles du Journal : ceux de la langue courante d'abord
  const posts = getAllPosts().sort((a, b) => Number(b.lang === locale) - Number(a.lang === locale) || (a.date < b.date ? 1 : -1))

  const fr = locale === "fr"

  return (
    <>
      <Hero locale={locale} />
      <About locale={locale} />
      <Journey
        locale={locale}
        header={
          <SectionHeader
            number="02"
            eyebrow={tr(ui.sections.journey, locale)}
            title={fr ? <>De Monastir <em className="text-accent">à Paris</em>.</> : <>From Monastir <em className="text-accent">to Paris</em>.</>}
          />
        }
      />
      <Skills locale={locale} />
      <Projects
        locale={locale}
        header={
          <SectionHeader
            number="04"
            eyebrow={tr(ui.sections.projects, locale)}
            title={fr ? <>Construire, tester, <em className="text-accent">comprendre</em>.</> : <>Build, test, <em className="text-accent">understand</em>.</>}
            intro={fr ? "Une sélection de projets terminés, de la carte électronique au pipeline de données. Cliquez sur un projet pour lire l'étude de cas." : "A selection of completed projects, from circuit boards to data pipelines. Click a project to read the case study."}
          />
        }
      >
        <PcbWorkshop locale={locale} />
        <Research locale={locale} />
      </Projects>
      <Now locale={locale} posts={posts} />
      <Beyond locale={locale} />
      <Contact locale={locale} />
    </>
  )
}
