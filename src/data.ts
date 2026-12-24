import {
  siNextdotjs,
  siReact,
  siTypescript,
  siPython,
  siFastapi,
  siPostgresql,
  siSupabase,
  siRust,
  siGithub,
  siTelegram,
  siX,
} from "simple-icons";

// Standard LinkedIn mark path (removed from simple-icons v16).
const LINKEDIN_ICON_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

// ─────────────────────────────────────────────────────────────
//  Edit everything personal here.
// ─────────────────────────────────────────────────────────────
export const profile = {
  name: "Mickeyas Andualem",
  monogram: "MA",
  email: "hello@mickeyasandualem.dev",
  location: "Addis Ababa, Ethiopia",
  coords: "9.03°N  38.74°E",
  timeZone: "Africa/Addis_Ababa",
  year: new Date().getFullYear(),
  socials: [
    { label: "GitHub", sub: "Code & repos", href: "https://github.com", path: siGithub.path },
    { label: "LinkedIn", sub: "Profile", href: "https://linkedin.com", path: LINKEDIN_ICON_PATH },
    { label: "Telegram", sub: "Channel", href: "https://t.me", path: siTelegram.path },
    { label: "X.com", sub: "Updates", href: "https://x.com", path: siX.path },
  ],
};

export const quotes = [
  { text: "We suffer more often in imagination than in reality.", author: "Seneca" },
  { text: "The unexamined life is not worth living.", author: "Socrates" },
  { text: "He who has a why to live can bear almost any how.", author: "Friedrich Nietzsche" },
  { text: "What stands in the way becomes the way.", author: "Marcus Aurelius" },
  { text: "Life can only be understood backwards; but it must be lived forwards.", author: "Søren Kierkegaard" },
  { text: "Waste no more time arguing what a good man should be. Be one.", author: "Marcus Aurelius" },
  { text: "One must imagine Sisyphus happy.", author: "Albert Camus" },
  { text: "It is not that we have a short time to live, but that we waste much of it.", author: "Seneca" },
];

export const interests = ["Software", "Artificial Intelligence", "Hardware"];

export type Tech = { name: string; kind: string; path: string };
export const tech: Tech[] = [
  { name: "Next.js", kind: "Framework", path: siNextdotjs.path },
  { name: "React", kind: "Interface", path: siReact.path },
  { name: "TypeScript", kind: "Language", path: siTypescript.path },
  { name: "Python", kind: "Language", path: siPython.path },
  { name: "FastAPI", kind: "Backend", path: siFastapi.path },
  { name: "PostgreSQL", kind: "Database", path: siPostgresql.path },
  { name: "Supabase", kind: "Platform", path: siSupabase.path },
  { name: "Rust", kind: "Systems", path: siRust.path },
];

export type ProjectKind = "docs" | "sensor" | "api" | "ocr" | "solar";
export type Project = {
  index: string;
  title: string;
  kind: ProjectKind;
  category: string;
  year: string;
  blurb: string;
  stack: string[];
  href: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Meridian",
    kind: "docs",
    category: "AI · Web platform",
    year: "2025",
    blurb:
      "Document intelligence for legal and finance teams: retrieval-augmented search over thousands of PDFs, with cited answers and an audit trail.",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "pgvector"],
    href: "#",
  },
  {
    index: "02",
    title: "Sensorium",
    kind: "sensor",
    category: "Hardware · Embedded",
    year: "2025",
    blurb:
      "A low-power environmental sensor mesh with custom Rust firmware, LoRa uplinks and a live dashboard for agricultural monitoring.",
    stack: ["Rust", "ESP32", "LoRa", "Supabase"],
    href: "#",
  },
  {
    index: "03",
    title: "Halcyon",
    kind: "api",
    category: "Backend · Infrastructure",
    year: "2024",
    blurb:
      "A realtime scheduling API that handles conflict resolution and fan-out to thousands of connected clients at sub-50ms latency.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis"],
    href: "#",
  },
  {
    index: "04",
    title: "Fidel",
    kind: "ocr",
    category: "AI · Language",
    year: "2024",
    blurb:
      "Open-source OCR and text tooling for Ge'ez script, trained on a hand-curated corpus of Amharic and Tigrinya documents.",
    stack: ["Python", "PyTorch", "TypeScript", "React"],
    href: "#",
  },
  {
    index: "05",
    title: "Lumen",
    kind: "solar",
    category: "Hardware · Control",
    year: "2023",
    blurb:
      "A closed-loop solar tracker controller: custom PCB, sun-position firmware and a companion app for off-grid installs.",
    stack: ["Rust", "KiCad", "React", "TypeScript"],
    href: "#",
  },
];

export const disciplines = [
  {
    no: "I",
    title: "Software",
    text: "Typed, observable, boring-in-production systems. Web interfaces and the services beneath them, designed to be maintained by someone else at 3 a.m.",
    items: ["Next.js · React", "TypeScript", "FastAPI · PostgreSQL"],
  },
  {
    no: "II",
    title: "Intelligence",
    text: "Applied machine learning with an engineer's scepticism: evaluation first, clear failure modes, and models only where they earn their place.",
    items: ["Retrieval & LLM systems", "Computer vision & OCR", "Evaluation pipelines"],
  },
  {
    no: "III",
    title: "Hardware",
    text: "Where code meets physics. Firmware, sensors and small boards built to run unattended in difficult environments.",
    items: ["Rust firmware", "PCB design", "Low-power networking"],
  },
];

export const timeline = [
  { when: "2024 — Now", what: "Senior Software Engineer", where: "Independent · Remote" },
  { when: "2022 — 2024", what: "Machine Learning Engineer", where: "Applied AI studio · Addis Ababa" },
  { when: "2020 — 2022", what: "Embedded & Full-stack Developer", where: "Hardware startup · Addis Ababa" },
  { when: "2015 — 2020", what: "B.Sc. Electrical & Computer Engineering", where: "Addis Ababa University" },
];
