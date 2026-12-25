'use client'

import Image from 'next/image'
import { useState } from 'react'
import AnimatedText from '../common/AnimatedText'
import GradientBackground from '../common/GradientBackground'
import ProjectModal, { type Project } from './ProjectModal'

const GITHUB = "https://github.com/yasmineben2211-max"

// ── Projets phares : 4 à 6 maximum, ceux qui collent à ton accroche ──
const featured: Project[] = [
  {
    id: "autoinsight",
    title: "AutoInsight — Diagnostic automobile par vision",
    description:
      "Détection de défauts visibles sur un véhicule (pneu dégonflé, phare endommagé) avec Raspberry Pi, caméras et YOLO, couplée à des capteurs de pression. Les alertes et rappels arrivent sur une application mobile React Native, avec des données gérées dans Firebase.",
    period: "Nov. 2023 – Janv. 2024",
    image: "/project/autoinsight.png",
    skills: ["YOLO", "OpenCV", "PyTorch", "Raspberry Pi", "React Native", "Firebase"],
  },
  {
    id: "smart-door",
    title: "Smart Door — Contrôle d'accès par reconnaissance faciale",
    description:
      "Système embarqué sur Raspberry Pi 4 qui n'ouvre la porte qu'aux visages enregistrés. Il combine traitement d'image et machine learning avec OpenCV et Python.",
    period: "Mai 2023 – Juin 2023",
    image: "/project/smart-door.jpg",
    skills: ["Raspberry Pi", "OpenCV", "Python", "Reconnaissance faciale"],
  },
  {
    id: "carte-mems",
    title: "Carte MEMS — Capteur inertiel autonome",
    description:
      "Conception complète d'une carte autour d'une IMU 9 axes MPU9250 et d'un ATmega32 : alimentation DC-DC + LDO, acquisition, traitement et affichage en temps réel. Schéma, routage et optimisation sous Altium Designer.",
    period: "Sept. 2023 – Oct. 2023",
    image: "/project/carte-mems.png",
    skills: ["MPU9250", "ATmega32", "Altium Designer", "PCB", "I2C / SPI", "C"],
  },
  {
    id: "neuromodulation",
    title: "Modélisation de la neuromodulation du système limbique",
    description:
      "Projet de recherche : modélisation des interactions dopamine / sérotonine et de leur effet sur les comportements émotionnels (peur, stress), avec de l'apprentissage par renforcement et des règles de plasticité de Hebb.",
    period: "Oct. 2024 – Avr. 2025",
    image: "/project/neuromodulation.png",
    skills: ["Apprentissage par renforcement", "Modélisation", "Plasticité synaptique", "Python"],
  },
  {
    id: "supfile",
    title: "SUPFile — Plateforme de stockage cloud",
    description:
      "Application full-stack inspirée de Google Drive, développée en binôme : upload chiffré, partage par lien protégé avec expiration, partage entre utilisateurs, prévisualisation et recherche en temps réel.",
    period: "Janv. 2026 – Juin 2026",
    image: "/project/supfile.png",
    skills: ["React", "TypeScript", "NestJS", "PostgreSQL", "Docker", "OAuth2"],
    link: `${GITHUB}/Supfile`,
    team: true,
  },
  {
    id: "meteo",
    title: "Météo France — Dashboard de données climatiques",
    description:
      "Tableau de bord interactif sur le climat en France avec Metabase : données Météo France et cartes GeoJSON par région et par département.",
    period: "Mai 2026 – Juin 2026",
    image: "/project/meteo-dashboard.png",
    skills: ["Metabase", "PostgreSQL", "Docker", "Python", "GeoJSON"],
    link: `${GITHUB}/meteo-france-metabase-dashboard`,
  },
]

// ── Autres projets : affichés en cartes quand on clique sur « Voir les autres projets » ──
const others: Project[] = [
  {
    id: "crypto",
    title: "Crypto Data Pipeline & BI Dashboard",
    description:
      "Pipeline de données complète pour l'analyse de cryptomonnaies en temps quasi réel, avec orchestration, transformations SQL, dashboard BI et prédiction des tendances.",
    period: "2026",
    image: "/project/crypto-pipeline.png",
    skills: ["Dagster", "DuckDB", "dbt", "Streamlit", "Scikit-learn", "Docker"],
  },
  {
    id: "taxi",
    title: "Taxi & Weather Data Pipeline",
    description:
      "Pipeline de données distribué pour l'ingestion, la transformation et l'orchestration de données Taxi NYC et météo avec PySpark et Airflow.",
    period: "2026",
    image: "/project/taxi-pipeline.png",
    skills: ["PySpark", "Apache Airflow", "PostgreSQL", "Docker", "SQL", "ETL"],
    link: "https://github.com/chifa376/taxi-weather-pipeline",
    team: true,
  },
  {
    id: "sportconnect",
    title: "SportConnect — Architecture data & POC cloud-native",
    description:
      "Conception d'une architecture de données scalable pour une plateforme sociale sportive, combinant bases relationnelles, séries temporelles et stockage objet.",
    period: "2026",
    image: "/project/sportconnect.png",
    skills: ["PostgreSQL", "InfluxDB", "MinIO", "Docker", "SQL"],
  },
  {
    id: "kubernetes",
    title: "Déploiement de microservices sur Kubernetes",
    description:
      "Déploiement d'une application distribuée de suivi de flotte sur un cluster Kubernetes multi-nœuds, avec une architecture microservices.",
    period: "2026",
    image: "/project/kubernetes.png",
    skills: ["Kubernetes", "Docker", "Spring Boot", "MongoDB", "Microservices"],
  },
  {
    id: "nifi",
    title: "Data Pipeline — Traitement et visualisation",
    description:
      "Pipeline automatisé pour anonymiser, nettoyer, transformer et analyser des données e-commerce dans le respect du RGPD.",
    period: "2026",
    image: "/project/datapipeline.png",
    skills: ["Python", "Pandas", "Apache NiFi", "Power BI"],
  },
  {
    id: "audio",
    title: "Carte amplificateur audio / casque",
    description:
      "Conception d'une carte amplificateur de casque pour renforcer un signal audio faible. Sélection des configurations par jumpers, compatible mobiles, PC et radio FM. Elle peut aussi servir d'amplificateur pour haut-parleurs.",
    period: "Févr. 2023 – Mars 2023",
    image: "/project/audio-amplifier.jpg",
    skills: ["Altium Designer", "PIC", "Audio", "Électronique analogique", "PCB"],
  },
  {
    id: "parking",
    title: "Parking intelligent — Stationnement & embouteillages",
    description:
      "Solution de parking intelligent et de gestion du trafic avec Bluetooth / Wi-Fi, cartes Arduino et Raspberry Pi. Interface utilisateur et application mobile pour fluidifier la circulation et réduire les embouteillages.",
    period: "Mars 2023",
    image: "/project/parking-intelligent.png",
    skills: ["Arduino", "Raspberry Pi", "Bluetooth", "Wi-Fi", "Application mobile", "IoT"],
  },
  {
    id: "smart-home",
    title: "Maison intelligente (Smart Home)",
    description:
      "Contrôle à distance via application mobile, optimisation énergétique grâce à l'analyse de données et mesures de sécurité pour une maison connectée.",
    period: "Déc. 2022",
    image: "/project/smart-home.png",
    skills: ["IoT", "ZigBee", "Capteurs", "Application mobile", "Analyse de données"],
  },
  {
    id: "thermique",
    title: "Carte de gestion thermique intelligente",
    description:
      "Système de gestion thermique : ventilateur commandé selon la température, capteur intégré, affichage LCD, réglages personnalisables et protection thermique.",
    period: "Nov. 2022",
    image: "/project/gestion-thermique.png",
    skills: ["Altium Designer", "Capteurs", "LCD", "Électronique"],
  },
  {
    id: "moteur",
    title: "Carte de régulation de vitesse (moteur DC)",
    description:
      "Carte de régulation de vitesse d'un moteur à courant continu basée sur un NE555, simulée et validée sous Proteus 8. Contrôle simple et intégrable à d'autres systèmes.",
    period: "Janv. 2021",
    image: "/project/regulation-vitesse.png",
    skills: ["NE555", "Proteus 8", "Électronique", "Moteur DC", "Simulation"],
  },
]

// Carte cliquable d'un projet (photo, date, titre, résumé, technos)
function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex h-full w-full flex-col rounded-2xl border border-black/10 bg-white/70 p-5 text-left backdrop-blur-[20px] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-neutral-900/70"
    >
      {project.image && (
        <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl md:h-60">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}

      <p className="mb-1 text-sm text-foreground/60">
        {project.period}
        {project.team && " • en équipe"}
      </p>
      <h3 className="mb-2 text-xl font-semibold leading-snug">{project.title}</h3>
      <p className="mb-4 line-clamp-3 leading-relaxed text-foreground/75">{project.description}</p>

      <ul className="mt-auto flex flex-wrap gap-2">
        {project.skills.map((skill) => (
          <li key={skill} className="rounded-full border border-black/10 px-3 py-1 text-sm text-foreground/70 dark:border-white/10">
            {skill}
          </li>
        ))}
      </ul>
    </button>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [showOthers, setShowOthers] = useState(false)

  return (
    <section id="projects" className="relative mx-auto w-full max-w-6xl px-4 py-24 sm:px-8 md:px-12">
      <GradientBackground sectionId="projects" gradientColors={{ start: '#D7897F', end: '#F9B95C' }} />

      <AnimatedText>
        <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">Projets</h2>
      </AnimatedText>

      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {featured.map((project, i) => (
          <AnimatedText key={project.id} delay={(i % 2) * 0.1}>
            <ProjectCard project={project} onOpen={() => setSelected(project)} />
          </AnimatedText>
        ))}
      </div>

      {showOthers && (
        <div className="mt-6 grid w-full grid-cols-1 gap-6 md:mt-8 md:grid-cols-2 md:gap-8">
          {others.map((project, i) => (
            <AnimatedText key={project.id} delay={(i % 2) * 0.1}>
              <ProjectCard project={project} onOpen={() => setSelected(project)} />
            </AnimatedText>
          ))}
        </div>
      )}

      <div className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={() => setShowOthers((v) => !v)}
          aria-expanded={showOthers}
          className="flex items-center gap-2 rounded-full border border-black/10 px-5 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/5"
        >
          {showOthers ? "Masquer les autres projets" : `Voir les autres projets (${others.length})`}
          <svg className={`h-4 w-4 transition-transform ${showOthers ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}