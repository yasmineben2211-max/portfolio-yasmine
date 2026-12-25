/* COMPÉTENCES — garde seulement ce que tu peux défendre en entretien. */
import type { L, Term } from "@/lib/types"

export type SkillGroup = { id: string; title: L; skills: Term[] }

export const skillGroups: SkillGroup[] = [
  {
    id: "robotics",
    title: { fr: "Robotique", en: "Robotics" },
    skills: ["ROS", "LiDAR 3D", "IMU", { fr: "Données multi-capteurs", en: "Multi-sensor data" }, { fr: "Séries temporelles", en: "Time series" }, { fr: "Détection d'anomalies", en: "Anomaly detection" }],
  },
  {
    id: "embedded",
    title: { fr: "Systèmes embarqués", en: "Embedded systems" },
    skills: ["C", "C++", "STM32 / ARM Cortex", "ESP32", "ATmega32", "Raspberry Pi", "FreeRTOS", "UART · SPI · I²C · CAN", "BLE"],
  },
  {
    id: "hardware",
    title: { fr: "Électronique & FPGA", en: "Electronics & FPGA" },
    skills: ["Altium Designer", { fr: "Schéma & routage PCB", en: "Schematic & PCB layout" }, "VHDL / Verilog", "SoC FPGA", "Oscilloscope", { fr: "Traitement du signal", en: "Signal processing" }],
  },
  {
    id: "ai",
    title: { fr: "IA & vision par ordinateur", en: "AI & computer vision" },
    skills: ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "OpenCV", "YOLO", "GANs", "CLIP"],
  },
  {
    id: "data",
    title: { fr: "Data", en: "Data" },
    skills: ["Pandas", "NumPy", "SQL / PostgreSQL", "PySpark", "Airflow", "Dagster", "dbt", "Power BI", "Metabase"],
  },
  {
    id: "software",
    title: { fr: "Logiciel & outils", en: "Software & tools" },
    skills: ["Linux", "Git", "Docker", "Kubernetes", "React / TypeScript", "NestJS", "Qt", "MATLAB / Simulink"],
  },
]
