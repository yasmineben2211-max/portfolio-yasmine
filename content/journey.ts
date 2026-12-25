/* ──────────────────────────────────────────────────────────
   PARCOURS — formations et expériences professionnelles.
   La frise les trie automatiquement par date (champ "start").
   ────────────────────────────────────────────────────────── */
import type { L, Term } from "@/lib/types"

export type JourneyItem = {
  id: string
  kind: "education" | "experience"
  start: string            // "AAAA-MM", sert au tri
  period: L                // texte affiché
  title: L                 // diplôme ou poste
  org: string              // école ou entreprise
  place: L
  logo?: string            // chemin dans public/ (facultatif)
  summary: L
  missions?: L[]
  results?: L[]            // résultats chiffrés vérifiés uniquement
  skills?: Term[]
}

export const journey: JourneyItem[] = [
  // ── Expériences ──────────────────────────────────────
  {
    id: "enova",
    kind: "experience",
    start: "2026-06",
    // ⚠️ Si le stage est terminé, remplace « aujourd'hui » par la date de fin
    period: { fr: "Juin 2026 – aujourd'hui", en: "June 2026 – present" },
    title: { fr: "Stagiaire ingénieure Robotique & IA", en: "Robotics & AI engineering intern" },
    org: "Enova Robotics",
    place: { fr: "Sousse, Tunisie · hybride", en: "Sousse, Tunisia · hybrid" },
    logo: "/companyicon/enova.png",
    summary: {
      fr: "Détection prédictive d'anomalies pour un robot mobile autonome d'extérieur, à partir de données LiDAR 3D, IMU, actionneurs et diagnostics système dans une architecture ROS.",
      en: "Predictive anomaly detection for an autonomous outdoor mobile robot, using 3D LiDAR, IMU, actuator and system diagnostic data within a ROS architecture.",
    },
    missions: [
      { fr: "Prétraitement et synchronisation de séries temporelles multi-capteurs.", en: "Pre-processing and synchronisation of multi-sensor time series." },
      { fr: "Détection des incohérences, valeurs aberrantes et anomalies.", en: "Detection of inconsistencies, outliers and anomalies." },
      { fr: "Comparaison de méthodes statistiques et de modèles de machine learning.", en: "Comparison of statistical methods and machine learning models." },
      { fr: "Étude d'une approche hybride intégrant des autoencodeurs.", en: "Study of a hybrid approach using autoencoders." },
      { fr: "Pipeline utilisant un LLM via API pour interpréter les anomalies.", en: "Pipeline using an LLM through an API to interpret anomalies." },
      { fr: "Dashboard interactif pour comparer les modèles.", en: "Interactive dashboard to compare models." },
    ],
    skills: ["Python", "ROS", "Linux", "Pandas", "NumPy", "Scikit-learn", "Pydantic", { fr: "Séries temporelles", en: "Time series" }, "Git"],
  },
  {
    id: "inediia",
    kind: "experience",
    start: "2024-05",
    // ⚠️ Ton CV indique « mars 2024 », l'ancien site « mai 2024 » : garde la bonne date
    period: { fr: "Mai 2024 – sept. 2024", en: "May 2024 – Sept. 2024" },
    title: { fr: "Ingénieure R&D stagiaire — IA générative 3D", en: "R&D engineering intern — generative 3D AI" },
    org: "INEDIIA",
    place: { fr: "Lille, France · startup DeepTech", en: "Lille, France · DeepTech startup" },
    logo: "/companyicon/inediia.png",
    summary: {
      fr: "Amélioration de la cohérence visuelle et sémantique d'objets 3D générés à partir de descriptions textuelles.",
      en: "Improving the visual and semantic consistency of 3D objects generated from text descriptions.",
    },
    missions: [
      { fr: "Pipelines IA pour la génération d'objets 3D.", en: "AI pipelines for 3D object generation." },
      { fr: "Gestion des contraintes de profondeur, de perspective et de cohérence des détails.", en: "Handling depth, perspective and detail-consistency constraints." },
      { fr: "Intégration de Point-E et CLIP.", en: "Integration of Point-E and CLIP." },
      { fr: "Pipelines de calcul haute performance sous TensorFlow et PyTorch.", en: "High-performance compute pipelines with TensorFlow and PyTorch." },
      { fr: "Validation des modèles dans Blender et Unity.", en: "Model validation in Blender and Unity." },
    ],
    results: [
      { fr: "+40 % de vitesse de traitement des GANs grâce à la co-conception matériel–logiciel.", en: "+40% GAN processing speed through hardware–software co-design." },
    ],
    skills: ["Python", "PyTorch", "TensorFlow", "GANs", "CLIP", "Point-E", "Blender", "Unity"],
  },
  {
    id: "actia",
    kind: "experience",
    start: "2022-09",
    period: { fr: "Sept. 2022 – août 2023", en: "Sept. 2022 – Aug. 2023" },
    title: { fr: "Ingénieure systèmes embarqués (alternance) — radar biomédical", en: "Embedded systems engineer (work-study) — biomedical radar" },
    org: "ACTIA Engineering Services",
    place: { fr: "Tunis, Tunisie", en: "Tunis, Tunisia" },
    logo: "/companyicon/actia.png",
    summary: {
      fr: "Radar biomédical embarqué qui mesure le rythme cardiaque et la fréquence respiratoire en temps réel, sans contact.",
      en: "Embedded biomedical radar measuring heart rate and breathing rate in real time, without contact.",
    },
    missions: [
      { fr: "Algorithmes de traitement du signal temps réel sur microcontrôleur STM32.", en: "Real-time signal-processing algorithms on an STM32 microcontroller." },
      { fr: "Transmission des données par UART et communication BLE avec un module nRF52.", en: "Data transmission over UART and BLE communication with an nRF52 module." },
      { fr: "Application Qt de visualisation en temps réel.", en: "Qt application for real-time visualisation." },
      { fr: "Tests fonctionnels, mise au point et validation sur banc.", en: "Functional testing, debugging and bench validation." },
    ],
    skills: ["C", "C++", "STM32", "UART", "BLE", "nRF52", "Qt", "TCP/IP", { fr: "Traitement du signal", en: "Signal processing" }],
  },
  {
    id: "smarttech",
    kind: "experience",
    start: "2022-03",
    period: { fr: "Mars 2022 – août 2022", en: "March 2022 – Aug. 2022" },
    title: { fr: "Stagiaire en systèmes embarqués", en: "Embedded systems intern" },
    org: "SmartTech",
    place: { fr: "Tunisie", en: "Tunisia" },
    summary: {
      fr: "Développement d'un prototype de système embarqué connecté basé sur un microcontrôleur STM32.",
      en: "Development of a connected embedded system prototype based on an STM32 microcontroller.",
    },
    missions: [
      { fr: "Conception et simulation d'une carte d'acquisition intégrant capteurs analogiques et numériques.", en: "Design and simulation of an acquisition board with analog and digital sensors." },
      { fr: "Drivers et protocoles de communication (UART, SPI, I²C).", en: "Drivers and communication protocols (UART, SPI, I²C)." },
      { fr: "Tests unitaires et validation sur banc d'essai.", en: "Unit tests and bench validation." },
    ],
    skills: ["STM32CubeIDE", "C/C++", "FreeRTOS", "Altium Designer", "MATLAB/Simulink"],
  },
  {
    id: "kodji",
    kind: "experience",
    start: "2022-07",
    period: { fr: "Juillet 2022", en: "July 2022" },
    title: { fr: "Stagiaire — conception de carte électronique", en: "Intern — PCB design" },
    org: "Kodji Robot",
    place: { fr: "Sousse, Tunisie", en: "Sousse, Tunisia" },
    logo: "/companyicon/kodji.png",
    summary: {
      fr: "Conception d'une carte de commande électronique basée sur un microcontrôleur ATmega32.",
      en: "Design of an electronic control board based on an ATmega32 microcontroller.",
    },
    missions: [
      { fr: "Schéma électronique et routage du circuit imprimé sous Altium Designer.", en: "Schematic and PCB layout in Altium Designer." },
      { fr: "Rédaction de la documentation technique.", en: "Technical documentation." },
    ],
    skills: ["Altium Designer", "ATmega32", "PCB", "Arduino"],
  },

  // ── Formation ────────────────────────────────────────
  {
    id: "supinfo",
    kind: "education",
    start: "2026-02",
    // ⚠️ Vérifie la période et ce que tu veux afficher pour SUPINFO
    period: { fr: "2026", en: "2026" },
    title: { fr: "Expert en informatique et systèmes d'information (titre RNCP niveau 7)", en: "IT & Information Systems Expert (RNCP level 7)" },
    org: "SUPINFO Paris",
    place: { fr: "Paris, France", en: "Paris, France" },
    summary: {
      fr: "Data appliquée, systèmes informatiques, automatisation et architectures logicielles.",
      en: "Applied data, computer systems, automation and software architecture.",
    },
  },
  {
    id: "ensea",
    kind: "education",
    start: "2024-09",
    period: { fr: "Sept. 2024 – sept. 2025", en: "Sept. 2024 – Sept. 2025" },
    title: { fr: "Parcours IA & Robotique — systèmes intelligents et communications", en: "AI & Robotics track — intelligent systems and communications" },
    org: "ENSEA · CY Cergy Paris Université",
    place: { fr: "Cergy, France", en: "Cergy, France" },
    summary: {
      fr: "Deep learning, vision par ordinateur, robotique, SLAM, bases de données SQL et NoSQL.",
      en: "Deep learning, computer vision, robotics, SLAM, SQL and NoSQL databases.",
    },
  },
  {
    id: "enim",
    kind: "education",
    start: "2021-09",
    period: { fr: "2021 – 2024", en: "2021 – 2024" },
    title: { fr: "Diplôme d'ingénieure en électronique embarquée et robotique — mention Très Bien", en: "Engineering degree in embedded electronics and robotics — highest honours" },
    org: "École Nationale d'Ingénieurs de Monastir (ENIM)",
    place: { fr: "Monastir, Tunisie", en: "Monastir, Tunisia" },
    summary: {
      fr: "Circuits intégrés, systèmes embarqués (RTOS, SoC, FPGA), capteurs intelligents, traitement du signal, automatisation industrielle.",
      en: "Integrated circuits, embedded systems (RTOS, SoC, FPGA), smart sensors, signal processing, industrial automation.",
    },
  },
  {
    id: "prepa",
    kind: "education",
    start: "2019-09",
    period: { fr: "2019 – 2021", en: "2019 – 2021" },
    title: { fr: "Cycle préparatoire Physique-Chimie", en: "Preparatory classes in Physics & Chemistry" },
    org: "Institut préparatoire aux études d'ingénieurs de Monastir",
    place: { fr: "Monastir, Tunisie", en: "Monastir, Tunisia" },
    summary: {
      fr: "Mathématiques, physique, chimie et résolution de problèmes.",
      en: "Mathematics, physics, chemistry and problem solving.",
    },
  },
]
