/* ──────────────────────────────────────────────────────────
   PROJETS TERMINÉS — affichés dans la section « Projets ».
   Les projets prévus ou en cours vont dans content/now.ts.

   Pour ajouter un projet : copie un bloc { … }, change l'id,
   puis remplis les champs. Les champs marqués « facultatif »
   peuvent être supprimés : ils ne s'afficheront pas.
   ────────────────────────────────────────────────────────── */
import type { Domain, L, Term } from "@/lib/types"

export type Project = {
  id: string
  title: L
  start: string                 // "AAAA-MM", sert au tri
  period: L
  context: L                    // école, entreprise ou cadre du projet
  domains: Domain[]
  featured?: boolean            // affiché en premier (garde-en 4 à 6)
  team?: boolean                // projet réalisé en équipe
  summary: L                    // 1-2 phrases pour la carte
  overview: L                   // paragraphe de l'étude de cas
  highlights: { title: L; text: L }[]
  stack: Term[]
  results?: L[]                 // facultatif — résultats réels uniquement
  image?: string                // facultatif — image dans public/
  gallery?: { src: string; caption: L }[]  // facultatif
  github?: string               // facultatif
  demo?: string                 // facultatif
}

const GH = "https://github.com/yasminebenhajsalah2211-max"

export const domainLabels: Record<Domain, L> = {
  embedded: { fr: "Embarqué & électronique", en: "Embedded & electronics" },
  robotics: { fr: "Robotique", en: "Robotics" },
  "ai-vision": { fr: "IA & vision", en: "AI & vision" },
  data: { fr: "Data", en: "Data" },
  software: { fr: "Logiciel & cloud", en: "Software & cloud" },
  research: { fr: "Recherche", en: "Research" },
}

export const projects: Project[] = [
  {
    id: "autoinsight",
    featured: true,
    title: { fr: "AutoInsight — diagnostic automobile par vision", en: "AutoInsight — vision-based car diagnostics" },
    start: "2023-11",
    period: { fr: "Nov. 2023 – janv. 2024", en: "Nov. 2023 – Jan. 2024" },
    context: { fr: "École Nationale d'Ingénieurs de Monastir", en: "National Engineering School of Monastir" },
    domains: ["ai-vision", "embedded"],
    summary: {
      fr: "Détection de défauts visibles sur un véhicule avec Raspberry Pi, caméras et YOLO, et alertes sur une application mobile.",
      en: "Detecting visible car defects with a Raspberry Pi, cameras and YOLO, with alerts in a mobile app.",
    },
    overview: {
      fr: "Système de diagnostic automobile qui combine vision par ordinateur, capteurs et application mobile. Des caméras reliées à un Raspberry Pi et un modèle YOLO repèrent des défaillances visibles — pneu dégonflé, phare endommagé — tandis que des capteurs surveillent la pression des pneus.",
      en: "A car diagnostics system combining computer vision, sensors and a mobile app. Cameras connected to a Raspberry Pi and a YOLO model spot visible failures — a flat tyre, a damaged headlight — while sensors monitor tyre pressure.",
    },
    highlights: [
      { title: { fr: "Détection visuelle", en: "Visual detection" }, text: { fr: "YOLO et caméras embarquées pour identifier des signes visibles de défaillance.", en: "YOLO and on-board cameras to identify visible signs of failure." } },
      { title: { fr: "Surveillance par capteurs", en: "Sensor monitoring" }, text: { fr: "Capteurs de pression et alertes déclenchées selon des seuils.", en: "Pressure sensors and threshold-based alerts." } },
      { title: { fr: "Application mobile", en: "Mobile app" }, text: { fr: "Application React Native pour les alertes et rappels d'entretien, données dans Firebase.", en: "React Native app for alerts and maintenance reminders, with data in Firebase." } },
    ],
    stack: ["YOLO", "OpenCV", "PyTorch", "Raspberry Pi", "Python", "React Native", "Firebase"],
    image: "/project/autoinsight.png",
  },
  {
    id: "smart-door",
    featured: true,
    title: { fr: "Smart Door — contrôle d'accès par reconnaissance faciale", en: "Smart Door — face-recognition access control" },
    start: "2023-05",
    period: { fr: "Mai – juin 2023", en: "May – June 2023" },
    context: { fr: "École Nationale d'Ingénieurs de Monastir", en: "National Engineering School of Monastir" },
    domains: ["ai-vision", "embedded"],
    summary: {
      fr: "Porte qui ne s'ouvre qu'aux visages enregistrés, avec traitement d'image embarqué sur Raspberry Pi 4.",
      en: "A door that only opens for registered faces, with on-device image processing on a Raspberry Pi 4.",
    },
    overview: {
      fr: "Système de contrôle d'accès embarqué sur Raspberry Pi 4. La caméra capture le visage, le traitement d'image et un modèle de machine learning l'identifient, et l'accès n'est accordé qu'aux visages enregistrés.",
      en: "An access-control system running on a Raspberry Pi 4. The camera captures the face, image processing and a machine learning model identify it, and access is only granted to registered faces.",
    },
    highlights: [
      { title: { fr: "Reconnaissance faciale", en: "Face recognition" }, text: { fr: "Détection et identification des visages autorisés.", en: "Detection and identification of authorised faces." } },
      { title: { fr: "Traitement d'image", en: "Image processing" }, text: { fr: "Chaîne de traitement en Python avec OpenCV.", en: "Python processing pipeline with OpenCV." } },
      { title: { fr: "Plateforme contrainte", en: "Constrained platform" }, text: { fr: "Solution légère, entièrement embarquée sur Raspberry Pi 4.", en: "Lightweight solution, fully embedded on a Raspberry Pi 4." } },
    ],
    stack: ["Python", "OpenCV", "Machine learning", "Raspberry Pi 4"],
    results: [{ fr: "Temps de réponse inférieur à 1 seconde.", en: "Response time under one second." }],
    image: "/project/smart-door.jpg",
    gallery: [{ src: "/project/yasmine.png", caption: { fr: "Reconnaissance en temps réel", en: "Real-time recognition" } }],
  },
  {
    id: "carte-mems",
    featured: true,
    title: { fr: "Carte MEMS — capteur inertiel 9 axes autonome", en: "MEMS board — standalone 9-axis inertial sensor" },
    start: "2023-09",
    period: { fr: "Sept. – oct. 2023", en: "Sept. – Oct. 2023" },
    context: { fr: "École Nationale d'Ingénieurs de Monastir", en: "National Engineering School of Monastir" },
    domains: ["embedded"],
    summary: {
      fr: "Conception complète d'une carte autour d'une IMU MPU-9250 et d'un ATmega32 : alimentation, acquisition et affichage temps réel.",
      en: "End-to-end design of a board around an MPU-9250 IMU and an ATmega32: power, acquisition and real-time display.",
    },
    overview: {
      fr: "Carte électronique portable qui mesure précisément les mouvements dans l'espace grâce au capteur MPU-9250 (accéléromètre, gyroscope, magnétomètre). Elle intègre sa propre chaîne d'alimentation et un microcontrôleur pour l'acquisition, le traitement et l'affichage des données.",
      en: "A portable electronic board that precisely measures motion in space with the MPU-9250 sensor (accelerometer, gyroscope, magnetometer). It includes its own power chain and a microcontroller for data acquisition, processing and display.",
    },
    highlights: [
      { title: { fr: "Conception PCB", en: "PCB design" }, text: { fr: "Schéma, routage et optimisation sous Altium Designer, remise des Gerbers.", en: "Schematic, layout and optimisation in Altium Designer, Gerber hand-off." } },
      { title: { fr: "Alimentation", en: "Power supply" }, text: { fr: "Convertisseur DC-DC suivi d'un régulateur LDO faible bruit.", en: "DC-DC converter followed by a low-noise LDO regulator." } },
      { title: { fr: "Firmware", en: "Firmware" }, text: { fr: "Pilotes I²C/SPI, acquisition, calibration et diffusion des données en C/C++.", en: "I²C/SPI drivers, acquisition, calibration and data streaming in C/C++." } },
      { title: { fr: "Mise en service", en: "Bring-up" }, text: { fr: "Bring-up et validation à l'oscilloscope, dossier de tests.", en: "Bring-up and oscilloscope validation, test report." } },
    ],
    stack: ["MPU-9250", "ATmega32", "C/C++", "I²C / SPI", "Altium Designer", "PCB"],
    image: "/project/carte-mems.png",
  },
  {
    id: "neuromodulation",
    featured: true,
    title: { fr: "Modélisation de la neuromodulation du système limbique", en: "Modelling neuromodulation in the limbic system" },
    start: "2024-10",
    period: { fr: "Oct. 2024 – avr. 2025", en: "Oct. 2024 – Apr. 2025" },
    context: { fr: "Projet de recherche · ENSEA / CY Cergy Paris Université", en: "Research project · ENSEA / CY Cergy Paris University" },
    domains: ["research", "ai-vision"],
    summary: {
      fr: "Modélisation des interactions dopamine / sérotonine et de leur influence sur les comportements émotionnels.",
      en: "Modelling dopamine / serotonin interactions and their influence on emotional behaviour.",
    },
    overview: {
      fr: "Projet de recherche sur les mécanismes de neuromodulation dans le système limbique, centré sur les interactions entre dopamine et sérotonine. L'objectif : mieux comprendre leur influence sur les comportements émotionnels et adaptatifs, notamment dans des contextes de peur, de dépression et de stress post-traumatique.",
      en: "A research project on neuromodulation mechanisms in the limbic system, focused on dopamine–serotonin interactions. The goal: better understand their influence on emotional and adaptive behaviour, especially in contexts of fear, depression and post-traumatic stress.",
    },
    highlights: [
      { title: { fr: "Dopamine & sérotonine", en: "Dopamine & serotonin" }, text: { fr: "Rôle de la dopamine dans les signaux de récompense et de la sérotonine dans la régulation émotionnelle.", en: "Role of dopamine in reward signals and of serotonin in emotional regulation." } },
      { title: { fr: "Apprentissage par renforcement", en: "Reinforcement learning" }, text: { fr: "Paradigmes de renforcement pour modéliser les réponses à des stimuli imprévus et stressants.", en: "Reinforcement paradigms to model responses to unexpected and stressful stimuli." } },
      { title: { fr: "Plasticité synaptique", en: "Synaptic plasticity" }, text: { fr: "Règles de Hebb pour simuler l'apprentissage adaptatif.", en: "Hebbian rules to simulate adaptive learning." } },
    ],
    stack: [{ fr: "Apprentissage par renforcement", en: "Reinforcement learning" }, { fr: "Plasticité de Hebb", en: "Hebbian plasticity" }, { fr: "Neurosciences computationnelles", en: "Computational neuroscience" }, "Python"],
    image: "/project/neuromodulation.png",
  },
  {
    id: "supfile",
    featured: true,
    team: true,
    title: { fr: "SUPFile — plateforme de stockage cloud", en: "SUPFile — cloud storage platform" },
    start: "2026-01",
    period: { fr: "Janv. – juin 2026", en: "Jan. – June 2026" },
    // ⚠️ L'ancien fichier indiquait « ENSEA » : vérifie l'école de ce projet
    context: { fr: "Projet académique en binôme", en: "Academic project, in pairs" },
    domains: ["software"],
    summary: {
      fr: "Application full-stack inspirée de Google Drive : upload chiffré, partage avancé, recherche en temps réel.",
      en: "Full-stack app inspired by Google Drive: encrypted uploads, advanced sharing, real-time search.",
    },
    overview: {
      fr: "Application web de stockage cloud développée en binôme, de l'authentification sécurisée à la gestion de fichiers chiffrés et au partage avancé, avec une interface soignée.",
      en: "A cloud storage web app built in pairs, from secure authentication to encrypted file management and advanced sharing, with a polished interface.",
    },
    highlights: [
      { title: { fr: "Gestion de fichiers", en: "File management" }, text: { fr: "Upload multi-fichiers par glisser-déposer, dossiers, corbeille, téléchargement ZIP à la volée.", en: "Drag-and-drop multi-file upload, folders, trash, on-the-fly ZIP download." } },
      { title: { fr: "Sécurité", en: "Security" }, text: { fr: "JWT, OAuth2 Google et GitHub, chiffrement des fichiers côté serveur.", en: "JWT, Google and GitHub OAuth2, server-side file encryption." } },
      { title: { fr: "Partage", en: "Sharing" }, text: { fr: "Liens publics avec expiration et mot de passe, partage interne entre utilisateurs.", en: "Public links with expiry and password, internal sharing between users." } },
      { title: { fr: "Expérience utilisateur", en: "User experience" }, text: { fr: "Chargement progressif, défilement infini, raccourcis clavier, mode sombre.", en: "Skeleton loading, infinite scroll, keyboard shortcuts, dark mode." } },
    ],
    stack: ["React", "TypeScript", "Vite", "NestJS", "PostgreSQL", "JWT", "OAuth2", "Docker"],
    image: "/project/Supfile.png",
    github: `${GH}/Supfile`,
  },
  {
    id: "meteo-dashboard",
    featured: true,
    title: { fr: "Météo France — dashboard de données climatiques", en: "Météo France — climate data dashboard" },
    start: "2026-05",
    period: { fr: "Mai – juin 2026", en: "May – June 2026" },
    context: { fr: "Projet académique · data visualisation", en: "Academic project · data visualisation" },
    domains: ["data"],
    summary: {
      fr: "Tableau de bord interactif sur le climat en France avec Metabase, données ouvertes Météo France et cartes GeoJSON.",
      en: "Interactive dashboard on France's climate with Metabase, Météo France open data and GeoJSON maps.",
    },
    overview: {
      fr: "Dashboard de visualisation des données climatiques françaises, construit avec Metabase à partir des données ouvertes de Météo France. Il combine cartes par région et département, storytelling analytique et déploiement conteneurisé.",
      en: "A dashboard visualising French climate data, built with Metabase from Météo France open data. It combines maps by region and department, analytical storytelling and a containerised deployment.",
    },
    highlights: [
      { title: { fr: "Visualisations interactives", en: "Interactive visualisations" }, text: { fr: "Températures, précipitations et tendances par région et département via GeoJSON.", en: "Temperatures, rainfall and trends by region and department using GeoJSON." } },
      { title: { fr: "Pipeline de données", en: "Data pipeline" }, text: { fr: "Prétraitement des CSV et de l'API open data, chargement dans PostgreSQL.", en: "Pre-processing of CSV files and the open-data API, loading into PostgreSQL." } },
      { title: { fr: "Storytelling", en: "Storytelling" }, text: { fr: "Récit structuré présenté en anglais lors de la soutenance.", en: "Structured narrative presented in English at the defence." } },
      { title: { fr: "Déploiement", en: "Deployment" }, text: { fr: "Metabase et PostgreSQL orchestrés avec Docker Compose.", en: "Metabase and PostgreSQL orchestrated with Docker Compose." } },
    ],
    stack: ["Metabase", "PostgreSQL", "Python", "GeoJSON", "Docker Compose"],
    image: "/project/meteo-dashboard.png",
    github: `${GH}/meteo-france-metabase-dashboard`,
  },
  {
    id: "crypto-pipeline",
    title: { fr: "Crypto Data Pipeline & dashboard BI", en: "Crypto data pipeline & BI dashboard" },
    start: "2026-03",
    period: { fr: "2026", en: "2026" },
    context: { fr: "Projet académique · data engineering", en: "Academic project · data engineering" },
    domains: ["data"],
    summary: {
      fr: "Pipeline ELT orchestré pour l'analyse de cryptomonnaies, avec dashboard et prédiction de tendances.",
      en: "Orchestrated ELT pipeline for cryptocurrency analysis, with a dashboard and trend prediction.",
    },
    overview: {
      fr: "Pipeline complète qui transforme les données brutes d'une API crypto en indicateurs, visualisations interactives et prédictions, en temps quasi réel.",
      en: "An end-to-end pipeline turning raw crypto-API data into indicators, interactive visualisations and predictions, in near real time.",
    },
    highlights: [
      { title: { fr: "Extraction", en: "Extraction" }, text: { fr: "Collecte via l'API CoinGecko, architecture ELT modulaire.", en: "Collection from the CoinGecko API, modular ELT architecture." } },
      { title: { fr: "Orchestration", en: "Orchestration" }, text: { fr: "Dagster pour orchestrer, suivre les exécutions et gérer les erreurs.", en: "Dagster to orchestrate, monitor runs and handle errors." } },
      { title: { fr: "Qualité des données", en: "Data quality" }, text: { fr: "Modèles dbt, KPI, moyennes mobiles et tests avec dbt et pytest.", en: "dbt models, KPIs, moving averages and tests with dbt and pytest." } },
      { title: { fr: "BI & prédiction", en: "BI & prediction" }, text: { fr: "Dashboard Streamlit et modèle scikit-learn de prédiction de tendances.", en: "Streamlit dashboard and a scikit-learn trend-prediction model." } },
    ],
    stack: ["Dagster", "DuckDB", "dbt", "SQL", "Streamlit", "Scikit-learn", "Docker", "pytest"],
    image: "/project/crypto-pipeline.png",
  },
  {
    id: "taxi-weather",
    team: true,
    title: { fr: "Taxi & Weather — pipeline de données distribué", en: "Taxi & Weather — distributed data pipeline" },
    start: "2026-02",
    period: { fr: "2026", en: "2026" },
    context: { fr: "Projet data engineering en équipe", en: "Team data engineering project" },
    domains: ["data"],
    summary: {
      fr: "Ingestion, transformation et orchestration des données Taxi NYC et météo avec PySpark et Airflow.",
      en: "Ingesting, transforming and orchestrating NYC taxi and weather data with PySpark and Airflow.",
    },
    overview: {
      fr: "Pipeline ETL automatisé qui croise les trajets de taxi new-yorkais avec les données météo, de l'ingestion au stockage analytique.",
      en: "An automated ETL pipeline that joins New York taxi trips with weather data, from ingestion to analytical storage.",
    },
    highlights: [
      { title: { fr: "ETL distribué", en: "Distributed ETL" }, text: { fr: "Traitement et transformation avec PySpark.", en: "Processing and transformation with PySpark." } },
      { title: { fr: "Orchestration", en: "Orchestration" }, text: { fr: "Workflows automatisés et supervisés avec Apache Airflow.", en: "Automated, monitored workflows with Apache Airflow." } },
      { title: { fr: "Stockage analytique", en: "Analytical storage" }, text: { fr: "Données transformées et métriques dans PostgreSQL.", en: "Transformed data and metrics in PostgreSQL." } },
    ],
    stack: ["PySpark", "Apache Airflow", "PostgreSQL", "SQL", "Docker"],
    results: [{ fr: "Plus de 47 000 trajets traités.", en: "Over 47,000 trips processed." }],
    github: "https://github.com/chifa376/taxi-weather-pipeline",
  },
  {
    id: "sportconnect",
    title: { fr: "SportConnect — architecture data cloud-native", en: "SportConnect — cloud-native data architecture" },
    start: "2026-01",
    period: { fr: "2026", en: "2026" },
    context: { fr: "Projet académique · data engineering", en: "Academic project · data engineering" },
    domains: ["data"],
    summary: {
      fr: "Architecture polyglotte pour une plateforme sociale sportive : relationnel, séries temporelles et stockage objet.",
      en: "Polyglot architecture for a sports social platform: relational, time-series and object storage.",
    },
    overview: {
      fr: "Conception d'une architecture de données évolutive et d'une preuve de concept conteneurisée, avec une base adaptée à chaque type de données.",
      en: "Design of a scalable data architecture and a containerised proof of concept, with a store suited to each data type.",
    },
    highlights: [
      { title: { fr: "Architecture polyglotte", en: "Polyglot architecture" }, text: { fr: "PostgreSQL pour le relationnel, InfluxDB pour les capteurs, MinIO pour les médias.", en: "PostgreSQL for relational data, InfluxDB for sensors, MinIO for media." } },
      { title: { fr: "Modélisation SQL", en: "SQL modelling" }, text: { fr: "Modèle de données, requêtes analytiques et optimisation.", en: "Data model, analytical queries and optimisation." } },
      { title: { fr: "Exploitation", en: "Operations" }, text: { fr: "Sécurité, sauvegarde, réplication et préparation à la montée en charge.", en: "Security, backup, replication and scaling readiness." } },
    ],
    stack: ["PostgreSQL", "InfluxDB", "MinIO", "SQL", "Docker Compose"],
    image: "/project/sportconnect.png",
  },
  {
    id: "kubernetes",
    title: { fr: "Microservices sur Kubernetes", en: "Microservices on Kubernetes" },
    start: "2026-01",
    period: { fr: "2026", en: "2026" },
    context: { fr: "Projet DevOps & cloud", en: "DevOps & cloud project" },
    domains: ["software"],
    summary: {
      fr: "Déploiement d'une application distribuée de suivi de flotte sur un cluster Kubernetes multi-nœuds.",
      en: "Deploying a distributed fleet-tracking application on a multi-node Kubernetes cluster.",
    },
    overview: {
      fr: "Mini-projet pour maîtriser les principes de Kubernetes appliqués à une architecture microservices, avec l'application de suivi de véhicules Fleetman.",
      en: "A mini-project to master Kubernetes principles applied to a microservices architecture, using the Fleetman vehicle-tracking application.",
    },
    highlights: [
      { title: { fr: "Déploiement", en: "Deployment" }, text: { fr: "Services interconnectés déployés sur un cluster de 3 nœuds.", en: "Interconnected services deployed on a 3-node cluster." } },
      { title: { fr: "Communication", en: "Communication" }, text: { fr: "API REST et file de messages ActiveMQ.", en: "REST APIs and an ActiveMQ message queue." } },
      { title: { fr: "Persistance & réseau", en: "Storage & networking" }, text: { fr: "PersistentVolumeClaim, ClusterIP et NodePort.", en: "PersistentVolumeClaim, ClusterIP and NodePort." } },
    ],
    stack: ["Kubernetes", "Docker", "Spring Boot", "ActiveMQ", "MongoDB", "Linux"],
    image: "/project/kubernetes.png",
  },
  {
    id: "data-pipeline-rgpd",
    title: { fr: "Pipeline de données conforme RGPD", en: "GDPR-compliant data pipeline" },
    start: "2025-12",
    period: { fr: "2026", en: "2026" },
    context: { fr: "Projet data engineering", en: "Data engineering project" },
    domains: ["data"],
    summary: {
      fr: "Anonymisation, nettoyage, transformation et visualisation de données e-commerce dans le respect du RGPD.",
      en: "Anonymising, cleaning, transforming and visualising e-commerce data in line with GDPR.",
    },
    overview: {
      fr: "Pipeline automatisé appliqué à un jeu de données e-commerce, avec un objectif fort de protection des données personnelles.",
      en: "An automated pipeline applied to an e-commerce dataset, with a strong focus on personal data protection.",
    },
    highlights: [
      { title: { fr: "Anonymisation", en: "Anonymisation" }, text: { fr: "Hachage SHA-256 des informations personnelles.", en: "SHA-256 hashing of personal information." } },
      { title: { fr: "Nettoyage", en: "Cleaning" }, text: { fr: "Valeurs manquantes, doublons et valeurs aberrantes.", en: "Missing values, duplicates and outliers." } },
      { title: { fr: "Automatisation & BI", en: "Automation & BI" }, text: { fr: "Flux Apache NiFi et dashboard Power BI.", en: "Apache NiFi flow and Power BI dashboard." } },
    ],
    stack: ["Python", "Pandas", "Apache NiFi", "Power BI"],
    image: "/project/datapipeline.png",
  },
  {
    id: "audio-amplifier",
    title: { fr: "Carte amplificateur audio", en: "Audio amplifier board" },
    start: "2023-02",
    period: { fr: "Févr. – mars 2023", en: "Feb. – Mar. 2023" },
    context: { fr: "École Nationale d'Ingénieurs de Monastir", en: "National Engineering School of Monastir" },
    domains: ["embedded"],
    summary: {
      fr: "Amplification d'un signal casque faible, configurable par cavaliers, compatible mobile, PC et radio FM.",
      en: "Boosting a weak headphone signal, jumper-configurable, compatible with phones, PCs and FM radios.",
    },
    overview: {
      fr: "Carte qui renforce un signal audio faible pour casque, et peut aussi servir d'amplificateur pour haut-parleurs.",
      en: "A board that boosts a weak headphone audio signal and can also drive speakers.",
    },
    highlights: [
      { title: { fr: "Amplification", en: "Amplification" }, text: { fr: "Circuit d'amplification du signal casque.", en: "Headphone signal amplification circuit." } },
      { title: { fr: "Configuration", en: "Configuration" }, text: { fr: "Modes sélectionnables par cavaliers.", en: "Jumper-selectable modes." } },
    ],
    stack: ["Altium Designer", "PIC", { fr: "Électronique analogique", en: "Analog electronics" }, "PCB"],
    image: "/project/audio-amplifier.jpg",
  },
  {
    id: "smart-parking",
    title: { fr: "Parking intelligent", en: "Smart parking" },
    start: "2023-03",
    period: { fr: "Mars 2023", en: "March 2023" },
    context: { fr: "École Nationale d'Ingénieurs de Monastir", en: "National Engineering School of Monastir" },
    domains: ["embedded"],
    summary: {
      fr: "Gestion du stationnement et du trafic avec Arduino, Raspberry Pi, Bluetooth, Wi-Fi et application mobile.",
      en: "Parking and traffic management with Arduino, Raspberry Pi, Bluetooth, Wi-Fi and a mobile app.",
    },
    overview: {
      fr: "Solution connectée pour suivre l'occupation des places et fluidifier la circulation, avec une interface et une application mobile.",
      en: "A connected solution to track parking occupancy and ease traffic, with an interface and a mobile app.",
    },
    highlights: [
      { title: { fr: "Suivi des places", en: "Space tracking" }, text: { fr: "Occupation des places en environnement connecté.", en: "Parking occupancy in a connected environment." } },
      { title: { fr: "Communication", en: "Communication" }, text: { fr: "Bluetooth et Wi-Fi entre Arduino et Raspberry Pi.", en: "Bluetooth and Wi-Fi between Arduino and Raspberry Pi." } },
    ],
    stack: ["Arduino", "Raspberry Pi", "Bluetooth", "Wi-Fi", "IoT"],
    image: "/project/parking-intelligent.png",
  },
  {
    id: "smart-home",
    title: { fr: "Maison intelligente", en: "Smart home" },
    start: "2022-12",
    period: { fr: "Déc. 2022", en: "Dec. 2022" },
    context: { fr: "École Nationale d'Ingénieurs de Monastir", en: "National Engineering School of Monastir" },
    domains: ["embedded"],
    summary: {
      fr: "Pilotage à distance, optimisation énergétique et sécurité pour une maison connectée.",
      en: "Remote control, energy optimisation and security for a connected home.",
    },
    overview: {
      fr: "Maison connectée pilotée depuis une application mobile, avec analyse des données pour mieux utiliser l'énergie et des mécanismes de sécurité.",
      en: "A connected home controlled from a mobile app, using data analysis to optimise energy use, with security mechanisms.",
    },
    highlights: [
      { title: { fr: "Contrôle à distance", en: "Remote control" }, text: { fr: "Pilotage depuis une application mobile.", en: "Control from a mobile app." } },
      { title: { fr: "Énergie", en: "Energy" }, text: { fr: "Analyse des données pour optimiser la consommation.", en: "Data analysis to optimise consumption." } },
    ],
    stack: ["IoT", "ZigBee", { fr: "Capteurs", en: "Sensors" }, { fr: "Application mobile", en: "Mobile app" }],
    image: "/project/smart-home.png",
  },
  {
    id: "thermal-board",
    title: { fr: "Carte de gestion thermique", en: "Thermal management board" },
    start: "2022-11",
    period: { fr: "Nov. 2022", en: "Nov. 2022" },
    context: { fr: "École Nationale d'Ingénieurs de Monastir", en: "National Engineering School of Monastir" },
    domains: ["embedded"],
    summary: {
      fr: "Ventilateur piloté selon la température, affichage LCD et protection thermique.",
      en: "Temperature-driven fan control, LCD display and thermal protection.",
    },
    overview: {
      fr: "Système qui ajuste la vitesse d'un ventilateur selon la température, affiche les mesures et protège le circuit en cas de surchauffe.",
      en: "A system that adjusts fan speed based on temperature, displays measurements and protects the circuit against overheating.",
    },
    highlights: [
      { title: { fr: "Régulation", en: "Control" }, text: { fr: "Vitesse du ventilateur asservie à la température.", en: "Fan speed driven by temperature." } },
      { title: { fr: "Affichage & sécurité", en: "Display & safety" }, text: { fr: "LCD temps réel, réglages et protection thermique.", en: "Real-time LCD, settings and thermal protection." } },
    ],
    stack: ["Altium Designer", { fr: "Capteurs", en: "Sensors" }, "LCD"],
    image: "/project/gestion-thermique.png",
  },
  {
    id: "dc-motor",
    title: { fr: "Régulation de vitesse d'un moteur DC", en: "DC motor speed control" },
    start: "2021-01",
    period: { fr: "Janv. 2021", en: "Jan. 2021" },
    context: { fr: "Projet académique", en: "Academic project" },
    domains: ["embedded"],
    summary: {
      fr: "Carte de régulation à base de NE555, simulée et validée sous Proteus 8.",
      en: "NE555-based control board, simulated and validated in Proteus 8.",
    },
    overview: {
      fr: "Carte simple et réutilisable pour réguler la vitesse d'un moteur à courant continu.",
      en: "A simple, reusable board to control the speed of a DC motor.",
    },
    highlights: [
      { title: { fr: "Commande", en: "Control" }, text: { fr: "Régulation de vitesse par NE555.", en: "Speed control with an NE555." } },
      { title: { fr: "Simulation", en: "Simulation" }, text: { fr: "Validation du comportement sous Proteus 8.", en: "Behaviour validated in Proteus 8." } },
    ],
    stack: ["NE555", "Proteus 8", { fr: "Moteur DC", en: "DC motor" }],
    image: "/project/regulation-vitesse.png",
  },
]

/* Atelier PCB — photos des étapes de fabrication (dossier public/project/).
   ⚠️ Dis-moi de quel projet il s'agit si tu veux les rattacher à une carte précise. */
export const pcbWorkshop: { src: string; caption: L }[] = [
  { src: "/project/simulation.jpg", caption: { fr: "Schéma & simulation", en: "Schematic & simulation" } },
  { src: "/project/routage.jpg", caption: { fr: "Routage", en: "Layout" } },
  { src: "/project/carte3d.jpg", caption: { fr: "Vue 3D", en: "3D view" } },
  { src: "/project/typonpdf.jpg", caption: { fr: "Typon", en: "Artwork" } },
  { src: "/project/mach.jpg", caption: { fr: "Insolation", en: "UV exposure" } },
  { src: "/project/316699311_523148832854882_9064977499246622741_n.jpg", caption: { fr: "Gravure", en: "Etching" } },
  { src: "/project/percage.jpg", caption: { fr: "Perçage", en: "Drilling" } },
  { src: "/project/317546564_3390367857862215_5110115519462456117_n.jpg", caption: { fr: "Soudure", en: "Soldering" } },
]
