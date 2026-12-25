/* ──────────────────────────────────────────────────────────
   MY ENGINEERING JOURNEY — la partie « vivante » du site.
   Mets à jour ce fichier au fil de l'année 2027 :
   - change le statut d'un projet : "planned" → "in-progress" → "completed"
   - coche une étape :   done: true
   - ajoute une entrée au carnet de bord (difficulté + solution)
   Voir GUIDE.md pour des exemples.
   ────────────────────────────────────────────────────────── */
import type { Domain, L, Status, Term } from "@/lib/types"

export type Milestone = { label: L; done: boolean }
export type LogEntry = { date: string; problem: L; solution: L }

export type RoadmapProject = {
  id: string
  title: L
  status: Status
  domains: Domain[]
  description: L
  skills: Term[]
  progress?: number           // facultatif, de 0 à 100
  milestones: Milestone[]
  log: LogEntry[]
  github?: string
  journalSlugs?: string[]     // articles du Journal liés à ce projet
}

export type LearningGoal = { id: string; title: L; status: Status; progress?: number; note?: L }
export type Course = { title: string; provider: string; status: Status; date?: string; url?: string; skills?: Term[] }
export type Certification = { title: string; issuer: string; detail?: L; date?: string; url?: string }

// Date de la dernière mise à jour affichée sur le site
export const lastUpdated = "2026-12-25"

export const roadmap: RoadmapProject[] = [
  {
    id: "amr-ros2",
    title: { fr: "Robot mobile autonome avec ROS 2 et Gazebo", en: "Autonomous mobile robot with ROS 2 and Gazebo" },
    status: "planned",
    domains: ["robotics"],
    description: {
      fr: "Concevoir et simuler un robot mobile autonome dans l'écosystème ROS 2, avec Gazebo pour la simulation.",
      en: "Design and simulate an autonomous mobile robot in the ROS 2 ecosystem, using Gazebo for simulation.",
    },
    skills: ["ROS 2", "Gazebo", "Python", "C++"],
    milestones: [],
    log: [],
  },
  {
    id: "realtime-detection",
    title: { fr: "Détection d'objets en temps réel", en: "Real-time object detection" },
    status: "planned",
    domains: ["ai-vision"],
    description: {
      fr: "Un système de détection d'objets en temps réel avec Python et OpenCV.",
      en: "A real-time object detection system with Python and OpenCV.",
    },
    skills: ["Python", "OpenCV"],
    milestones: [],
    log: [],
  },
  {
    id: "esp32-sensors",
    title: { fr: "Système de capteurs embarqué intelligent", en: "Intelligent embedded sensor system" },
    status: "planned",
    domains: ["embedded"],
    description: {
      fr: "Un système de capteurs embarqué basé sur ESP32, programmé en C++.",
      en: "An embedded sensor system based on the ESP32, programmed in C++.",
    },
    skills: ["ESP32", "C++", { fr: "Capteurs", en: "Sensors" }],
    milestones: [],
    log: [],
  },
  {
    id: "edge-ai",
    title: { fr: "Optimisation et déploiement d'un modèle d'Edge AI", en: "Edge AI model optimisation and deployment" },
    status: "planned",
    domains: ["ai-vision", "embedded"],
    description: {
      fr: "Optimiser un modèle d'IA et le déployer sur une cible embarquée.",
      en: "Optimise an AI model and deploy it on an embedded target.",
    },
    skills: ["Edge AI", { fr: "Optimisation de modèles", en: "Model optimisation" }],
    milestones: [],
    log: [],
  },
  {
    id: "robotic-arm",
    title: { fr: "Bras robotique intelligent avec MoveIt et ROS 2", en: "Intelligent robotic arm with MoveIt and ROS 2" },
    status: "planned",
    domains: ["robotics"],
    description: {
      fr: "Planifier et contrôler les mouvements d'un bras robotique avec MoveIt dans ROS 2.",
      en: "Plan and control the motion of a robotic arm with MoveIt in ROS 2.",
    },
    skills: ["ROS 2", "MoveIt"],
    milestones: [],
    log: [],
  },
  {
    id: "multidisciplinary-robot",
    title: { fr: "Système robotique autonome multidisciplinaire", en: "Multidisciplinary autonomous robotics system" },
    status: "planned",
    domains: ["robotics", "embedded", "ai-vision"],
    description: {
      fr: "Un projet de synthèse qui réunit électronique, logiciel embarqué, perception et robotique.",
      en: "A capstone project bringing together electronics, embedded software, perception and robotics.",
    },
    skills: ["ROS 2", { fr: "Embarqué", en: "Embedded" }, { fr: "Vision", en: "Vision" }],
    milestones: [],
    log: [],
  },
]

export const learningGoals: LearningGoal[] = [
  { id: "ros2", title: { fr: "ROS 2 et Gazebo", en: "ROS 2 and Gazebo" }, status: "in-progress" },
  { id: "python-cpp", title: { fr: "Python et C++ moderne", en: "Python and modern C++" }, status: "in-progress" },
  { id: "cv", title: { fr: "Vision par ordinateur", en: "Computer vision" }, status: "in-progress" },
  { id: "embedded-ai", title: { fr: "IA embarquée", en: "Embedded AI" }, status: "in-progress" },
  { id: "mcu", title: { fr: "Microcontrôleurs et capteurs", en: "Microcontrollers and sensors" }, status: "in-progress" },
  { id: "english", title: { fr: "Anglais technique", en: "Technical English" }, status: "in-progress" },
  { id: "github", title: { fr: "Portfolio GitHub", en: "GitHub portfolio" }, status: "in-progress" },
]

// Formations en ligne — exemple :
// { title: "ROS 2 for Beginners", provider: "Udemy", status: "in-progress", url: "https://…" },
export const courses: Course[] = []

// Certifications réellement obtenues (sources : ton CV)
export const certifications: Certification[] = [
  { title: "TOEIC", issuer: "ETS", detail: { fr: "949 / 990", en: "949 / 990" } },
  { title: "DELF", issuer: "France Éducation international", detail: { fr: "80 / 100", en: "80 / 100" } },
  { title: "Goethe-Zertifikat A2", issuer: "Goethe-Institut", detail: { fr: "Allemand, niveau A2", en: "German, level A2" } },
]
