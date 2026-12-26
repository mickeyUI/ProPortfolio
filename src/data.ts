import {
  siNextdotjs,
  siReact,
  siTypescript,
  siPython,
  siFastapi,
  siPostgresql,
  siSupabase,
  siRust,
  siTailwindcss,
  siGooglegemini,
  siVercel,
  siVite,
  siLeaflet,
  siDocker,
  siRender,
  siReactquery,
  siFramer,
  siJavascript,
  siChromewebstore,
  siZod,
  siVitest,
  siGooglechrome,
  siTanstack,
  siGithub,
  siTelegram,
  siX,
  siSqlalchemy,
  siNeon,
  siRailway,
  siFirebase,
  siExpo,
  siTauri,
  siSqlite,
  siNodedotjs,
  siSolana,
  siStreamlit,
} from "simple-icons";

// Minimal Playwright-style mask mark (not included in simple-icons v16).
const PLAYWRIGHT_ICON_PATH =
  "M5.2 4.4c-1.8 0-3.2 1.1-3.2 2.9 0 4.6 2.1 9.8 6.4 9.8 1.5 0 2.7-.6 3.6-1.6.9 1 2.1 1.6 3.6 1.6 4.3 0 6.4-5.2 6.4-9.8 0-1.8-1.4-2.9-3.2-2.9-2.2 0-4.4 1.3-6.8 1.3s-4.6-1.3-6.8-1.3Zm2.3 5.2a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Zm9 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Zm-7.6 4.6h6.2c-.6 1.1-1.7 1.7-3.1 1.7s-2.5-.6-3.1-1.7Z";

// Classic steaming Java coffee cup silhouette (replaces siOpenjdk emblem).
const JAVA_ICON_PATH =
  "M8.6 11.4h7.1v4.1a3.2 3.2 0 0 1-3.2 3.2h-.7a3.2 3.2 0 0 1-3.2-3.2v-4.1Zm7.1.8h1.5a2 2 0 0 1 0 4h-1.5v-1.2h1.4a.8.8 0 0 0 0-1.6h-1.4v-1.2ZM6.2 19.7c0-.45.45-.8 1.1-.8h9.2c.65 0 1.1.35 1.1.8 0 .55-2.55 1.25-5.7 1.25s-5.7-.7-5.7-1.25ZM10.4 9.9c-.8-.9-.8-2 .1-2.9.6-.6.6-1.2.1-1.9-.25-.35-.15-.8.2-1 .35-.2.8-.1 1 .25.85 1.2.8 2.6-.2 3.6-.45.45-.45.95 0 1.45.25.3.2.75-.1 1-.3.25-.75.2-1-.1l-.1-.4Zm3.2-.2c-.65-.75-.65-1.7.1-2.45.45-.45.45-.9.05-1.4-.25-.3-.2-.75.1-1 .3-.25.75-.2 1 .1.75.95.75 2.15-.1 3-.35.35-.35.75-.05 1.15.25.3.2.75-.1 1-.3.25-.75.2-1-.1l-.05-.3Z";

// Groq circle with lightning bolt cutout matching the official badge mark.
const GROQ_ICON_PATH =
  "M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 1 0 0-21Zm1.7 3.7-1.6 5.7h4.2l-6 7.9 1.6-5.7H7.7l6-7.9Z";

// Microsoft Azure A-ribbon mark (not included in simple-icons v16).
const AZURE_ICON_PATH =
  "M13.05 4.24 6.56 18.05 2 18l5.09-8.76 5.96-5Zm.89 1.61 7.06 12.16L8.24 19.8l8.16-1.48-3.82-7.03 1.36-5.44Z";

// Classic 4-pane Windows logo for Windows Filtering Platform (WFP).
const WINDOWS_ICON_PATH =
  "M3 5.5 10.5 4.4v7.1H3v-6Zm8.5-1.25L21 3v8.5h-9.5V4.25ZM3 12.5h7.5v7.1L3 18.5v-6Zm8.5 0H21V21l-9.5-1.25V12.5Z";

// Geospatial map pin mark for PostGIS.
const POSTGIS_ICON_PATH =
  "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z";

// Erlenmeyer distillation flask mark for Alembic database migrations.
const ALEMBIC_ICON_PATH =
  "M9 2v2h1v4.4L4.7 17.6A3 3 0 0 0 7.3 22h9.4a3 3 0 0 0 2.6-4.4L14 8.4V4h1V2H9Zm3 8.2 3.7 6.5a1 1 0 0 1-.86 1.5H9.16a1 1 0 0 1-.86-1.5L12 10.2Z";

// Coordinate axes with diagonal vector arrow for pgvector.
const VECTOR_ICON_PATH =
  "M4 20V5H2.5v16.5H19V20H4Zm2.4-2.1 10.8-10.8v3.6h1.8V4h-6.7v1.8h3.6L5.1 16.6l1.3 1.3Z";

// Standard LinkedIn mark path (removed from simple-icons v16).
const LINKEDIN_ICON_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

// ─────────────────────────────────────────────────────────────
//  Edit everything personal here.
// ─────────────────────────────────────────────────────────────
export const profile = {
  name: "Mickeyas Andualem",
  monogram: "MA",
  email: "mickeyandualem@gmail.com",
  location: "Addis Ababa, Ethiopia",
  coords: "9.03°N  38.74°E",
  timeZone: "Africa/Addis_Ababa",
  year: new Date().getFullYear(),
  socials: [
    {
      label: "GitHub",
      sub: "Code & repos",
      href: "https://github.com/Mickeyui",
      path: siGithub.path,
    },
    {
      label: "LinkedIn",
      sub: "Profile",
      href: "https://www.linkedin.com/in/mickeyas-andualem-4000b5285",
      path: LINKEDIN_ICON_PATH,
    },
    {
      label: "Telegram",
      sub: "Personal",
      href: "https://t.me/mickeyas_a",
      path: siTelegram.path,
    },
    {
      label: "OraCoder",
      sub: "Telegram channel",
      href: "https://t.me/oracoder",
      path: siTelegram.path,
    },
    {
      label: "X.com",
      sub: "Updates",
      href: "https://x.com/Manjro_Sanoo",
      path: siX.path,
    },
  ],
};

export const quotes = [
  {
    text: "An intersting thing about being alive is that you're all in, this is gonna kill you",
    author: "Jordan B Peterson",
  },
  {
    text: "Immediately Jesus reached out his hand and caught him. “You of little faith,” he said, “why did you doubt?”",
    author: "Matthew 14:31",
  },
  {
    text: "In a little while you will have forgotten everything, In a little while everything will have forgotten you.",
    author: "Marcus Aurelius",
  },
  // { text: "", author: "" },
];

export const interests = ["Software", "Artificial Intelligence", "Hardware"];

export type MoonTech = {
  name: string;
  kind: string;
  path: string;
  color: string;
};
export type Tech = {
  name: string;
  kind: string;
  path: string;
  color: string;
  moons?: MoonTech[];
};
// Interleaved so standalone planets (Rust, Java) separate the heavier moon systems.
export const tech: Tech[] = [
  {
    name: "JavaScript",
    kind: "Language",
    path: siJavascript.path,
    color: `#${siJavascript.hex}`,
    moons: [
      {
        name: "React",
        kind: "Interface",
        path: siReact.path,
        color: `#${siReact.hex}`,
      },
      {
        name: "Next.js",
        kind: "Framework",
        path: siNextdotjs.path,
        color: "#ffffff",
      },
      {
        name: "TypeScript",
        kind: "Language",
        path: siTypescript.path,
        color: `#${siTypescript.hex}`,
      },
      {
        name: "Tailwind CSS",
        kind: "Styling",
        path: siTailwindcss.path,
        color: `#${siTailwindcss.hex}`,
      },
    ],
  },
  { name: "Rust", kind: "Systems", path: siRust.path, color: "#DEA584" },
  {
    name: "Python",
    kind: "Language",
    path: siPython.path,
    color: `#${siPython.hex}`,
    moons: [
      {
        name: "FastAPI",
        kind: "Backend",
        path: siFastapi.path,
        color: `#${siFastapi.hex}`,
      },
      {
        name: "SQLAlchemy",
        kind: "ORM",
        path: siSqlalchemy.path,
        color: `#${siSqlalchemy.hex}`,
      },
      {
        name: "Playwright",
        kind: "Automation",
        path: PLAYWRIGHT_ICON_PATH,
        color: "#2EAD33",
      },
    ],
  },
  {
    name: "PostgreSQL",
    kind: "Database",
    path: siPostgresql.path,
    color: `#${siPostgresql.hex}`,
    moons: [
      {
        name: "Supabase",
        kind: "Platform",
        path: siSupabase.path,
        color: `#${siSupabase.hex}`,
      },
      {
        name: "Neon",
        kind: "Serverless",
        path: siNeon.path,
        color: `#${siNeon.hex}`,
      },
    ],
  },
  { name: "Java", kind: "Language", path: JAVA_ICON_PATH, color: "#F89820" },
  {
    name: "React Native",
    kind: "Mobile",
    path: siReact.path,
    color: `#${siReact.hex}`,
    moons: [
      {
        name: "Firebase",
        kind: "Backend",
        path: siFirebase.path,
        color: "#FFCA28",
      },
      { name: "Expo", kind: "Platform", path: siExpo.path, color: "#ffffff" },
    ],
  },
  {
    name: "Docker",
    kind: "Deploy",
    path: siDocker.path,
    color: `#${siDocker.hex}`,
    moons: [
      {
        name: "Render",
        kind: "Hosting",
        path: siRender.path,
        color: "#46E3B7",
      },
      {
        name: "Vercel",
        kind: "Hosting",
        path: siVercel.path,
        color: "#ffffff",
      },
      {
        name: "Railway",
        kind: "Hosting",
        path: siRailway.path,
        color: "#c084fc",
      },
    ],
  },
];

export type ProjectTechnology = Pick<Tech, "name" | "path" | "color">;

const genericTechnologyPath =
  "M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21Zm0 2.2a8.3 8.3 0 1 1 0 16.6 8.3 8.3 0 0 1 0-16.6Zm-3.7 4.1h7.4v2.1H8.3V7.8Zm0 4.1h7.4V14H8.3v-2.1Zm0 4.1h4.8v2.1H8.3V16Z";
const technologyPaths: Record<string, string> = {
  "Next.js": siNextdotjs.path,
  React: siReact.path,
  TypeScript: siTypescript.path,
  "Tailwind CSS": siTailwindcss.path,
  Supabase: siSupabase.path,
  Python: siPython.path,
  FastAPI: siFastapi.path,
  Playwright: PLAYWRIGHT_ICON_PATH,
  "Gemini API": siGooglegemini.path,
  "Groq API": GROQ_ICON_PATH,
  "Azure Speech": AZURE_ICON_PATH,
  "Windows Filtering Platform (WFP)": WINDOWS_ICON_PATH,
  PostGIS: POSTGIS_ICON_PATH,
  Alembic: ALEMBIC_ICON_PATH,
  pgvector: VECTOR_ICON_PATH,
  Vercel: siVercel.path,
  Vite: siVite.path,
  Leaflet: siLeaflet.path,
  PostgreSQL: siPostgresql.path,
  Docker: siDocker.path,
  Render: siRender.path,
  "TanStack Query": siReactquery.path,
  "Framer Motion": siFramer.path,
  JavaScript: siJavascript.path,
  "Chrome Extensions (MV3)": siChromewebstore.path,
  Zod: siZod.path,
  Vitest: siVitest.path,
  "Google Chrome": siGooglechrome.path,
  TanStack: siTanstack.path,
  Rust: siRust.path,
  "Tauri 2": siTauri.path,
  SQLite: siSqlite.path,
  SQLAlchemy: siSqlalchemy.path,
  Firebase: siFirebase.path,
  Expo: siExpo.path,
  "React Native": siReact.path,
  "Node.js": siNodedotjs.path,
  Solana: siSolana.path,
  Streamlit: siStreamlit.path,
};

const technologyColors: Record<string, string> = {
  "Next.js": "#e8e8ea",
  React: `#${siReact.hex}`,
  TypeScript: `#${siTypescript.hex}`,
  "Tailwind CSS": `#${siTailwindcss.hex}`,
  Supabase: `#${siSupabase.hex}`,
  Python: `#${siPython.hex}`,
  FastAPI: `#${siFastapi.hex}`,
  Playwright: "#2EAD33",
  "Gemini API": `#${siGooglegemini.hex}`,
  "Groq API": "#F55036",
  "Azure Speech": "#38BDF8",
  "Windows Filtering Platform (WFP)": "#60A5FA",
  PostGIS: "#4169E1",
  Alembic: "#F59E0B",
  pgvector: "#34D59A",
  Vercel: "#e8e8ea",
  Vite: `#${siVite.hex}`,
  Leaflet: `#${siLeaflet.hex}`,
  PostgreSQL: `#${siPostgresql.hex}`,
  Docker: `#${siDocker.hex}`,
  Render: "#46E3B7",
  "TanStack Query": `#${siReactquery.hex}`,
  "Framer Motion": `#${siFramer.hex}`,
  JavaScript: `#${siJavascript.hex}`,
  "Chrome Extensions (MV3)": `#${siChromewebstore.hex}`,
  Zod: `#${siZod.hex}`,
  Vitest: `#${siVitest.hex}`,
  "Google Chrome": `#${siGooglechrome.hex}`,
  TanStack: `#${siTanstack.hex}`,
  Rust: "#DEA584",
  "Tauri 2": `#${siTauri.hex}`,
  SQLite: "#5CA4D6",
  SQLAlchemy: `#${siSqlalchemy.hex}`,
  Firebase: "#FFCA28",
  Expo: "#e8e8ea",
  "React Native": `#${siReact.hex}`,
  "Node.js": `#${siNodedotjs.hex}`,
  Solana: `#${siSolana.hex}`,
  Streamlit: `#${siStreamlit.hex}`,
};

/** Resolves project technology names into icon paths and brand colors. */
const projectTechnologies = (...names: string[]): ProjectTechnology[] =>
  names.map((name) => ({
    name,
    path: technologyPaths[name] || genericTechnologyPath,
    color: technologyColors[name] || "#a3a3a3",
  }));

export type ProjectCategory =
  | "LLM & AI Agents"
  | "Desktop Development"
  | "Mobile Development"
  | "Extensions"
  | "Web Apps"
  | "Dev Tools";

export const projectCategories: ProjectCategory[] = [
  "LLM & AI Agents",
  "Desktop Development",
  "Mobile Development",
  "Extensions",
  "Web Apps",
  "Dev Tools",
];

// Ordered list of projects featured on the home page.
export const featuredProjectIds = ["lore", "unigress", "fillom", "ephemeter"];

export type Project = {
  id: string;
  name: string;
  image?: string;
  gallery?: string[];
  icon?: string;
  description: string;
  problem: string;
  technologies: ProjectTechnology[];
  role: string;
  contributions: string[];
  keyFeatures: string[];
  challenges: string[];
  liveUrl?: string;
  githubUrl?: string;
  year?: string;
  startedAt?: string;
  category: ProjectCategory;
};

export const projects: Project[] = [
  {
    id: "unigress",
    name: "Unigress",
    category: "Web Apps",
    startedAt: "Oct 21, 2026",
    image: "/project-preview/unigress-preview.png",
    icon: "/project-icons/unigress-icon.jpeg",
    description:
      "An AI-powered university and scholarship discovery platform that pairs a Next.js discovery web app with a Python/FastAPI web-research agent to surface structured admissions, deadline, and funding data with inline source citations.",
    problem:
      "Information about studying abroad—admissions requirements, tuition, testing policies, and application deadlines—is fragmented across hundreds of university sites and scholarship portals. Unigress centralizes and verifies that data in one searchable, filterable interface.",
    technologies: projectTechnologies(
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Python",
      "FastAPI",
      "Playwright",
      "Groq API",
      "Gemini API",
      "Vercel",
    ),
    role: "Full-Stack & AI Engineer — Solo / Lead",
    contributions: [
      "Built the Next.js App Router frontend, including discovery pages, filter bars, search autocomplete, university/scholarship cards, dashboard, AI assistant view, and an admin ingestion console.",
      "Wired Supabase authentication, including Google sign-in, and database tables for universities and deadlines.",
      "Integrated Next.js API routes with the Python/FastAPI research backend, including health checks, cancellation, and result ingestion endpoints.",
      "Implemented inline citation rendering and a fallback view for freshly researched entries.",
    ],
    keyFeatures: [
      "Searchable and filterable catalog of universities and scholarships with autocomplete.",
      "Automated AI web-research pipeline using Playwright/Browserbase and LLMs to crawl admissions portals.",
      "Admin verification workflow bridging raw crawler JSON into structured Supabase records.",
      "Inline source citations linking displayed facts back to original pages.",
      "Auth-gated user dashboard and AI assistant experience.",
    ],
    challenges: [
      "Conflating universities and scholarships in the data model: refactored toward a clear university-centric type system with mappers and backward-compatible API aliasing.",
      "Unreliable backend API responses during long-running research jobs: added dedicated health, results, and cancel endpoints plus graceful UI fallbacks.",
    ],
    liveUrl: "https://unigress.ethiodeploy.app",
    githubUrl: "https://github.com/mickeyui/unigress",
  },
  {
    id: "saferoute",
    name: "SafeRoute",
    category: "Web Apps",
    startedAt: "Nov 21, 2026",
    image: "/project-preview/saferoute-preview.png",
    icon: "/project-icons/saferoute-icon.png",
    description:
      "A safety-aware navigation web application built for a H.E.R-organized hackathon that compares candidate routes by both travel time and perceived safety, powered by community incident reports, verified safe locations, and nearby SOS alerts.",
    problem:
      "Standard map apps optimize almost exclusively for speed or distance, ignoring street-level safety context. SafeRoute lets commuters factor in real-time community reports and verified safe spaces before choosing a route.",
    technologies: projectTechnologies(
      "React",
      "TypeScript",
      "Vite",
      "Leaflet",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "PostGIS",
      "SQLAlchemy",
      "Alembic",
      "Docker",
      "Render",
    ),
    role: "Cofounder, Full-Stack Developer — H.E.R Hackathon",
    contributions: [
      "Replaced mock frontend views with a live React + TypeScript + Leaflet interface connected to a FastAPI backend.",
      "Built geospatial persistence and migrations using PostgreSQL, PostGIS, GeoAlchemy2, Shapely, and Alembic.",
      "Implemented JWT/bcrypt authentication, community incident reporting, and nearby SOS broadcast endpoints.",
      "Redesigned the mobile map UI layout and configured backend deployment on Render.",
    ],
    keyFeatures: [
      "Side-by-side route comparison balancing travel time against safety scores.",
      "Interactive Leaflet map with incident overlays, safe-location markers, and route polylines.",
      "Community incident reporting backed by PostGIS spatial queries.",
      "Nearby SOS alert broadcasting and discovery for users in proximity.",
      "Responsive, mobile-first layout with quick-access controls.",
    ],
    challenges: [
      "Map overlay and route line alignment issues: fixed coordinate, projection, and overlay rendering mismatches between backend geometry and Leaflet layers.",
      "Map styling API key and environment configuration: isolated configuration via pydantic-settings and .env.example placeholders for clean local and Render deployments.",
      "Keeping frontend and backend API contracts in sync: documented API contracts and ADRs and clearly called out older deployments without SOS endpoints.",
    ],
    liveUrl: "https://frontend-flame-one-52.vercel.app/",
    githubUrl: "https://github.com/mickeyUI/SafeRoute",
  },
  {
    id: "lore",
    name: "Lore",
    category: "Web Apps",
    startedAt: "May 4, 2026",
    image: "/project-preview/lore-preview.png",
    icon: "/project-icons/lore-icon.png",
    description:
      "An AI-powered, offline-first personal knowledge and link manager that lets users capture notes, links, voice memos, and images, then automatically organizes them into semantic clusters using vector embeddings.",
    problem:
      "Saved links, quick thoughts, and media quickly pile up in unorganized feeds and browser tabs. Lore reduces manual sorting by pairing structured folder/link separation with automatic semantic grouping.",
    technologies: projectTechnologies(
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Supabase",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "SQLAlchemy",
      "Alembic",
      "Groq API",
      "Gemini API",
      "Docker",
    ),
    role: "Full-Stack & AI Engineer",
    contributions: [
      "Built the React 19 + Vite frontend using Framer Motion, shadcn/ui, and Markdown rendering.",
      "Architected the FastAPI backend with SQLAlchemy, Alembic migrations, pgvector embeddings, and HDBSCAN clustering for automated note grouping.",
      "Integrated Groq and Google Gemini APIs, BeautifulSoup link-preview extraction, rate limiting, and caching.",
      "Added offline-capable authentication flows and offline voice/image preview handling.",
    ],
    keyFeatures: [
      "Unified capture feed for notes, web links, voice notes, and images.",
      "Automatic AI-assisted note grouping using embeddings and HDBSCAN clustering.",
      "Rich link preview extraction scraped server-side with BeautifulSoup.",
      "Dedicated database separation between links and notes for cleaner querying and organization.",
      "Persistent offline authentication plus offline voice and image previews.",
      "Rate-limited, containerized FastAPI backend with automated pytest coverage.",
    ],
    challenges: [
      "Preventing auto-grouping from shuffling already-organized notes: adjusted backend grouping logic to respect existing user folder assignments.",
      "Offline reliability and media previews: designed persistent offline auth state and local preview handling for voice memos and images.",
      "Dependency compatibility in Docker: pinned FastAPI to avoid telemetry/OpenTelemetry incompatibilities inside container builds.",
    ],
    liveUrl: "https://note-ki-ai.vercel.app/",
    githubUrl: "https://github.com/mickeyUI/NoteKI-AI",
  },
  {
    id: "fillom",
    name: "Fillom",
    category: "Extensions",
    startedAt: "Dec 3, 2026",
    image: "/project-preview/fillom-preview.png",
    icon: "/project-icons/fillom-icon.png",
    description:
      "A local-first, AI-powered Chrome Manifest V3 autofill agent that parses your resume, inspects web forms, matches fields against your saved profile, and fills approved inputs without auto-submitting or ticking consent boxes.",
    problem:
      "Applying to jobs, scholarships, and grants requires repeatedly re-typing the same personal, education, and work history into inconsistent forms. Fillom automates repetitive matching and drafting while keeping the user in control.",
    technologies: projectTechnologies(
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Chrome Extensions (MV3)",
      "Groq API",
      "Vitest",
    ),
    role: "Creator & Engineer",
    contributions: [
      "Built the Chrome MV3 extension architecture, popup UI, background service worker, and content-script autofill engine.",
      "Implemented local-first IndexedDB storage with separate blob storage for resumes, transcripts, certificates, and profile images.",
      "Engineered local PDF/DOCX text extraction and structured LLM parsing with duplicate detection and Zod schema validation.",
      "Wrote automated test coverage with Vitest, Testing Library, jsdom, and fake-indexeddb.",
    ],
    keyFeatures: [
      "Local-first profile management for personal info, education, skills, work experience, projects, and certifications.",
      "CV import for PDF and DOCX with AI-assisted structured extraction and side-by-side review.",
      "Built-in Document Library with blob previews, renaming, and categorization.",
      "Read-only DOM inspection, including open Shadow DOM, with deterministic matching and optional AI field classification.",
      "Safe review-before-fill flow supporting complex controls, file uploads, and AI-drafted answers.",
      "Privacy-first guardrails: explicit AI consent toggle, never auto-checks legal boxes, never auto-submits forms.",
    ],
    challenges: [
      "Complex modern web forms: built dedicated Shadow DOM, custom select, tag input, and DataTransfer-based file upload handlers with manual fallbacks.",
      "Recovering multi-step workflows in MV3 service workers: persisted workflow state in chrome.storage.local so restarts do not drop progress.",
      "Separating content-script bundling from the popup app: used a dual Vite build to satisfy Chrome MV3 constraints.",
    ],
    githubUrl: "https://github.com/mickeyUI/fillom",
  },
  {
    id: "blocksave",
    name: "BlockSave",
    category: "Extensions",
    startedAt: "Nov 3, 2026",
    image: "/project-preview/blocksave-preview.png.png",
    icon: "/project-icons/blocksave-icon.png",
    description:
      "A minimalist Chrome Manifest V3 side-panel extension for organizing links and notes into color-coded folders, complete with instant omnibox search and background website title/favicon fetching.",
    problem:
      "Browser bookmarks are cluttered and slow to search, while heavy note apps take you out of your browsing flow. BlockSave lives in Chrome's side panel for fast, distraction-free capture and retrieval.",
    technologies: projectTechnologies(
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "Chrome Extensions (MV3)",
    ),
    role: "Creator & Frontend Developer",
    contributions: [
      "Designed and built the minimalist monochrome side-panel UI with an 8-color folder picker.",
      "Implemented Chrome MV3 Side Panel, Tabs, Storage, and Omnibox integration via the background service worker.",
      "Built modular React components for folders, link cards, note cards, modals, color selection, and favicon badges.",
    ],
    keyFeatures: [
      "Folder-first organization with customizable 8-color tags.",
      "Chrome Side Panel UI that stays accessible alongside any tab.",
      "Omnibox quick-search powered by the bs keyword.",
      "Instant, non-blocking link saving with background metadata fetching.",
      "Automatic website logo/favicon badges with graceful icon fallback.",
    ],
    challenges: [
      "Slow or blocking saves: implemented optimistic saves using the hostname as a temporary title, updating once background metadata resolves.",
      "Missing or broken favicons: paired domain favicon lookup with a clean LinkIcon fallback on image load errors.",
    ],
    githubUrl: "https://github.com/mickeyUI/BlockSave",
  },
  {
    id: "ephemeter",
    name: "Ephemeter",
    category: "Desktop Development",
    startedAt: "Dec 24, 2026",
    image: "/project-preview/Ephemeter.png",
    description:
      "A Windows desktop application for intelligent network and data control — combining application-level network permissions, traffic monitoring, and data budgeting so internet consumption stays visible, intentional, and predictable.",
    problem:
      "Modern operating systems and desktop applications constantly communicate in the background, consuming significant bandwidth without clear visibility. Existing firewalls focus on blunt allow/block rules with limited insight into individual connections and per-app consumption.",
    technologies: projectTechnologies(
      "Rust",
      "Tauri 2",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "SQLite",
      "Windows Filtering Platform (WFP)",
    ),
    role: "Solo Developer | System Architecture & Development",
    contributions: [
      "Designed the application architecture around a Rust-based network management engine.",
      "Developed the desktop interface using Tauri 2, React, and TypeScript.",
      "Designed the application-level network permission system.",
      "Explored Windows Filtering Platform (WFP) for OS-level network enforcement.",
      "Designed the traffic accounting and data allocation architecture.",
      "Planned configurable network policies for different usage scenarios.",
    ],
    keyFeatures: [
      "Application-level network control to allow or block internet access per desktop app.",
      "Domain filtering to restrict applications to explicitly permitted domains.",
      "Traffic monitoring to track network consumption and active connections by application.",
      "Data allocation with individual per-app data budgets and usage tracking.",
      "Usage predictions estimating how long the remaining internet allowance will last.",
      "Network operating modes: Ultimate Lockdown, Controlled, Auto, and Custom.",
      "Foreground-only access to restrict network usage for background applications.",
      "Bandwidth monitoring to surface unusual consumption patterns and data spikes.",
    ],
    challenges: [
      "OS-level network control: investigating Windows Filtering Platform (WFP) and Rust native integration to enforce network policies independently of the UI.",
      "Network traffic attribution: designing a layered monitoring architecture combining process identification, connection tracking, and app-specific integrations.",
      "Balancing security and reliability: designing persistent policy management, safe recovery mechanisms, and controlled permission restoration so essential services aren't disrupted.",
    ],
    githubUrl: "https://github.com/mickeyUI/Ephemeter",
  },
  {
    id: "ocea-scraper",
    name: "Ocea Scraper",
    category: "LLM & AI Agents",
    startedAt: "Sep 1, 2026",
    image: "/project-preview/Ocea_Scraper.png",
    description:
      "A Telegram channel scraper and AI-assisted news curation platform with a minimalist React dashboard for reviewing, editing, categorizing, translating, and publishing posts to your backend.",
    problem:
      "Curating timely news across multiple Telegram channels manually is slow and noisy — posts vary in language, quality, and relevance. Ocea Scraper automates fetching, filtering, scoring, and drafting so editors only review what matters.",
    technologies: projectTechnologies(
      "Python",
      "FastAPI",
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Gemini API",
      "Groq API",
      "Firebase",
      "Supabase",
    ),
    role: "Full-Stack & AI Pipeline Developer",
    contributions: [
      "Built the Telethon-based Telegram channel scraper and autonomous background worker with lock-file protection.",
      "Implemented the FastAPI backend exposing health, scraping trigger, queue, and category management APIs.",
      "Integrated Google Gemini and Groq with language detection for AI editing, categorization, and translation.",
      "Designed the policy-driven YAML scoring engine supporting review and auto publishing modes.",
      "Created the React 19 + Tailwind CSS v4 curation dashboard with unprocessed, queue, and processed panels.",
    ],
    keyFeatures: [
      "Automated Telegram channel scraping via Telethon.",
      "AI-assisted editing, categorization, and translation using Gemini and Groq.",
      "Configurable policy.yaml rules with Ethiopia-first relevance scoring and duplicate/noise prefilters.",
      "Autonomous worker with retry/backoff limits and status tracking.",
      "Minimalist review dashboard for approving, dropping, and recategorizing posts.",
      "Backend sync with Firebase Admin and Supabase plus Telegram status/crash alerts.",
    ],
    challenges: [
      "Filtering noisy channel feeds: built configurable prefilters (min/max length, link-only/emoji-only drops, duplicate window) and relevance thresholds in policy.yaml.",
      "Keeping autonomous runs safe: added lock-file protection, cycle caps, and exponential backoff for editor failures.",
    ],
    githubUrl: "https://github.com/mickeyUI/Ocea_Scraper",
  },
  {
    id: "amharic-voice-agent",
    name: "Amharic Voice Agent",
    category: "LLM & AI Agents",
    startedAt: "Jul 22, 2026",
    image: "/project-preview/amharic-voice-agent.png",
    description:
      "An AI voice agent acting as a hospital receptionist that communicates entirely in Amharic — patients press and hold to speak, and the agent transcribes, queries a real SQLite database via tool calls, and replies with spoken Amharic audio.",
    problem:
      "Most voice AI systems focus on English and lack native Amharic speech workflows backed by live data. This project demonstrates an end-to-end Amharic STT → LLM tool-calling → TTS pipeline for real appointment scheduling.",
    technologies: projectTechnologies(
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "Groq API",
      "Azure Speech",
    ),
    role: "Solo Developer | AI & Backend Engineer",
    contributions: [
      "Architected the full voice pipeline connecting browser MediaRecorder capture to FastAPI /chat audio endpoints.",
      "Integrated Groq Whisper (whisper-large-v3) for Amharic speech-to-text transcription.",
      "Implemented the Groq Llama 3.3 70B tool-calling loop with 7 database-backed hospital receptionist tools.",
      "Integrated Azure Speech (am-ET-MekdesNeural) for natural Amharic WAV text-to-speech responses.",
      "Modeled and seeded doctors, patients, and appointments in SQLAlchemy/SQLite with in-memory session history.",
    ],
    keyFeatures: [
      "End-to-end Amharic voice interaction (press-and-hold record → spoken WAV reply).",
      "7 live LLM tools: doctor availability, booking, cancellation, patient lookup, registration, hospital info, and human escalation.",
      "Session-aware multi-turn conversation history with configurable TTL.",
      "Live doctor list panel and transcript display returned via response headers.",
      "Structured timestamped logging across STT, LLM, TTS, and database layers.",
    ],
    challenges: [
      "Low-resource language accuracy: paired Whisper large-v3 with language='am' and Azure's dedicated am-ET-MekdesNeural voice for reliable Amharic comprehension and playback.",
      "Coordinating multi-step tool calls: looped LLM tool invocations against SQLite before returning a final natural Amharic answer.",
    ],
    githubUrl: "https://github.com/mickeyUI/Amharic-Voice-Agent",
  },
  {
    id: "newsapp",
    name: "ZenaOne (NewsApp)",
    category: "Mobile Development",
    startedAt: "Jul 14, 2026",
    image: "/project-preview/zenaone.jpeg",
    description:
      "A cross-platform mobile news app built with React Native, Expo, TypeScript, and Firebase — featuring a breaking news carousel, personalized feeds, bookmarks, search, push notifications, and Google Sign-In.",
    problem:
      "Readers need a fast, clean mobile news experience with timely breaking-story alerts, saved articles, and personalized feeds across devices without cluttered layouts.",
    technologies: projectTechnologies(
      "React Native",
      "Expo",
      "TypeScript",
      "Firebase",
    ),
    role: "Solo Mobile Developer",
    contributions: [
      "Built the cross-platform app with Expo 54, React Native 0.81, TypeScript, and React Navigation.",
      "Integrated Firebase Auth (email and Google Sign-In), Cloud Firestore, Analytics, and Cloud Messaging.",
      "Implemented breaking news carousel, skeleton loaders, article reader view, search, and saved bookmarks.",
      "Added Lottie-powered animated splash screen, first-run onboarding, and push notification history storage.",
    ],
    keyFeatures: [
      "Breaking news carousel highlighting top stories on the home feed.",
      "Personalized news feed and Firestore-synced bookmarks.",
      "Email/link authentication and native Google Sign-In.",
      "Push notifications via Firebase Cloud Messaging and Expo Notifications.",
      "Dedicated search screen, onboarding flow, and Lottie splash animation.",
    ],
    challenges: [
      "Native Firebase modules in Expo: configured EAS Build profiles and base64 google-services.json decoding in eas-build-pre-install for native Android builds.",
    ],
    githubUrl: "https://github.com/mickeyUI/NewsApp",
  },
  {
    id: "crackon",
    name: "Crackon",
    category: "Extensions",
    startedAt: "Nov 2, 2026",
    image: "/project-preview/Crackon.png",
    description:
      "A lightweight, zero-telemetry Chrome Manifest V3 extension that unlocks Google Flow in unsupported regions by intercepting and patching the client-side region eligibility RPC response before the Angular app reads it.",
    problem:
      "Google Flow redirects users in unsupported regions to /unsupported-country, while many existing extensions charge subscriptions or run remote license checks. Crackon solves it locally in a tiny, auditable extension.",
    technologies: projectTechnologies(
      "JavaScript",
      "Chrome Extensions (MV3)",
    ),
    role: "Creator & Reverse-Engineering Developer",
    contributions: [
      "Built engine.js injected at document_start in the page MAIN world to intercept the batchexecute RPC.",
      "Implemented safe framing-aware patching that updates the region eligibility flag and recalculates chunk byte lengths.",
      "Added automatic redirection away from /unsupported-country and a minimal popup UI with zero background workers.",
    ],
    keyFeatures: [
      "100% local execution with zero remote telemetry, tracking, or license checks.",
      "Pure Manifest V3 without background service workers.",
      "Early MAIN-world RPC interception before Angular initializes eligibility state.",
      "Accurate chunk byte-length header recalculation so responses stay valid.",
    ],
    challenges: [
      "Preserving undocumented RPC framing: recalculated byte-length headers after modifying the eligibility flag so the Angular client parses the response without errors.",
    ],
    githubUrl: "https://github.com/mickeyUI/Crackon",
  },
  {
    id: "luckysticker",
    name: "LuckySticker",
    category: "Web Apps",
    startedAt: "Sep 13, 2026",
    image: "/project-preview/luckysticker.png",
    gallery: [
      "/project-preview/luckysticker.png",
      "/project-preview/luckysticker2.png",
    ],
    description:
      "A modern poster and sticker e-commerce storefront featuring smooth scrolling, category browsing, search, variant selection, slide-over cart & checkout, and an admin order analytics dashboard.",
    problem:
      "Selling curated posters and stickers online requires a tactile, fast browsing experience for shoppers alongside a straightforward backend for managing orders and tracking sales.",
    technologies: projectTechnologies(
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Supabase",
    ),
    role: "Full-Stack Developer",
    contributions: [
      "Built the Next.js 16 App Router storefront with Framer Motion animations and Lenis smooth scrolling.",
      "Implemented category browsing, product search, dedicated product detail views, and size/variant selection.",
      "Created the slide-over cart panel, checkout modal, and shared React Context state with Sonner toast feedback.",
      "Built the admin dashboard for order management and interactive sales/order analytics charts using Recharts.",
      "Connected the storefront and admin views to Supabase via @supabase/supabase-js and @supabase/ssr.",
    ],
    keyFeatures: [
      "Animated storefront home with smooth scrolling and category carousels.",
      "Product search and detail pages with variant/size selection.",
      "Slide-over cart panel and streamlined checkout modal.",
      "Admin order management and Recharts sales analytics dashboard.",
    ],
    challenges: [
      "Keeping cart and checkout state fluid across App Router pages: centralized state in a shared React Context with optimistic UI toast feedback.",
    ],
    githubUrl: "https://github.com/mickeyUI/LuckySticker",
  },
  {
    id: "project-scaffolder",
    name: "Project Scaffolder",
    category: "Dev Tools",
    startedAt: "Aug 16, 2026",
    description:
      "A lightweight Node.js CLI tool built with Commander, Chalk, and Ora that quickly scaffolds FastAPI or React + Tailwind starter boilerplates with optional Supabase or Firebase database client setup.",
    problem:
      "Starting new projects repeatedly involves copying the same boilerplate folders, config files, and database clients. Project Scaffolder turns that setup into a single validated terminal command.",
    technologies: projectTechnologies("Node.js", "JavaScript"),
    role: "Creator & CLI Developer",
    contributions: [
      "Built the ESM Node.js CLI entry point using Commander, Chalk, and Ora spinners.",
      "Created starter templates for FastAPI and React + Vite + Tailwind CSS plus optional Supabase/Firebase client files.",
      "Implemented recursive {{token}} placeholder replacement across generated source and config files.",
      "Added input validation for project names, existing directories, and automatic rollback if copying fails.",
    ],
    keyFeatures: [
      "Fast scaffolding for fastapi and react-tailwind starter templates.",
      "Optional Supabase or Firebase client setup via positional argument.",
      "Automatic {{token}} replacement across .py, .ts, .tsx, .js, .jsx, .env, .json, and .html files.",
      "Strict validation rejecting invalid names, spaces, dots, absolute paths, or existing folders.",
      "Clean rollback removing partially generated directories on failure.",
    ],
    challenges: [
      "Preventing broken half-created folders: validated inputs upfront and added rollback cleanup if template or database copying fails.",
    ],
    githubUrl: "https://github.com/mickeyUI/project-scaffolder",
  },
  {
    id: "vaultix",
    name: "Vaultix",
    category: "Web Apps",
    startedAt: "Nov 28, 2026",
    description:
      "A decentralized Web3 fraud intelligence and transaction protection platform built for the DevPack Hackathon, targeting the Solana blockchain with a Rust assessment API, JSON-RPC transaction gateway, and Streamlit monitoring dashboard.",
    problem:
      "Signed blockchain transactions are irreversible once broadcast, making users vulnerable to malicious contracts and fraudulent transfers. Vaultix intercepts and simulates transactions before forwarding them to Solana so risky actions can be warned or blocked.",
    technologies: projectTechnologies(
      "Rust",
      "SQLite",
      "Solana",
      "Streamlit",
      "Docker",
      "Render",
    ),
    role: "Contributor — DevPack Hackathon",
    contributions: [
      "Contributed to the multi-service Vaultix platform built during the DevPack Hackathon.",
      "Worked across the Rust assessment API, SQLite persistence layer, and transaction protection workflow.",
      "Helped wire and containerize the API, Streamlit dashboard, and JSON-RPC gateway services with Docker Compose.",
    ],
    keyFeatures: [
      "Decentralized Web3 fraud intelligence and risk assessment API built in Rust.",
      "JSON-RPC transaction gateway that simulates signed Solana sendTransaction requests before forwarding.",
      "Allow, warn, and block decision pipeline that refuses blocked or unavailable assessments by default.",
      "Bundled SQLite database managed via SQLx with Docker volume persistence.",
      "Interactive Streamlit dashboard for monitoring assessments and alerts.",
    ],
    challenges: [
      "Fail-safe transaction gating: configured the gateway to refuse forwarding by default on block decisions or when the assessment API is unavailable.",
      "Multi-service orchestration: packaged the API, gateway, and Streamlit dashboard into a reproducible Docker Compose stack with Render Blueprint deployment support.",
    ],
    githubUrl: "https://github.com/nathan837/VAULTIX",
  },
  {
    id: "mattconstruction",
    name: "MATT Construction",
    category: "Web Apps",
    startedAt: "Dec 7, 2026",
    image: "/project-preview/mattconst.png",
    gallery: [
      "/project-preview/mattconst.png",
      "/project-preview/mattconst2.png",
      "/project-preview/mattconst3.png",
      "/project-preview/mattconst5.png",
    ],
    description:
      "An architectural construction company website built around editorial typography, smooth scroll choreography, and full-bleed project photography.",
    problem:
      "Showcasing building craftsmanship online demands calm, high-contrast presentation that lets photography and spatial rhythm carry the brand.",
    technologies: projectTechnologies(
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ),
    role: "Design & Frontend Developer",
    contributions: [
      "Designed and built the responsive Next.js 16 showcase with Lenis smooth scrolling and motion transitions.",
      "Structured full-bleed visual galleries backed by Vercel Blob asset storage.",
    ],
    keyFeatures: [
      "Editorial layout with smooth scroll choreography and motion reveals.",
      "Full-bleed responsive project imagery and modern typography.",
    ],
    challenges: [
      "Balancing high-resolution architectural imagery with fast page loads and smooth motion.",
    ],
    liveUrl: "https://mattconstruction.vercel.app/",
    githubUrl: "https://github.com/mickeyUI/mattconstruction",
  },
  {
    id: "superjuice",
    name: "SuperJuice",
    category: "Web Apps",
    startedAt: "Jul 9, 2026",
    image: "/project-preview/superjuice.png",
    gallery: [
      "/project-preview/superjuice.png",
      "/project-preview/superjuice2.png",
      "/project-preview/superjuice3.png",
      "/project-preview/superjuice4.png",
    ],
    description:
      "A luxury juice bar landing page focused on vibrant visual storytelling, tactile scroll animations, and clean product presentation.",
    problem:
      "Craft beverage brands rely on visual appetite and atmosphere — the site focuses on motion, composition, and pacing over dense copy.",
    technologies: projectTechnologies(
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ),
    role: "Design & Frontend Developer",
    contributions: [
      "Built the React + Vite landing experience with Framer Motion animations and Lenis smooth scrolling.",
      "Crafted responsive sections highlighting drinks, brand identity, and visual rhythm.",
    ],
    keyFeatures: [
      "Smooth Lenis scrolling paired with animated section transitions.",
      "Bold product imagery designed for desktop and mobile viewing.",
    ],
    challenges: [
      "Keeping scroll-linked animations fluid across different viewport sizes.",
    ],
    liveUrl: "https://super-juice-wx1q.vercel.app/",
    githubUrl: "https://github.com/mickeyUI/SuperJuice",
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
    items: [
      "Retrieval & LLM systems",
      "Computer vision & OCR",
      "Evaluation pipelines",
    ],
  },
  {
    no: "III",
    title: "Hardware",
    text: "Where code meets physics. Firmware, sensors and small boards built to run unattended in difficult environments.",
    items: ["Rust firmware", "PCB design", "Low-power networking"],
  },
];

export const timeline = [
  {
    when: "2024 — Now",
    what: "Senior Software Engineer",
    where: "Independent · Remote",
  },
  {
    when: "2022 — 2024",
    what: "Machine Learning Engineer",
    where: "Applied AI studio · Addis Ababa",
  },
  {
    when: "2020 — 2022",
    what: "Embedded & Full-stack Developer",
    where: "Hardware startup · Addis Ababa",
  },
  {
    when: "2015 — 2020",
    what: "B.Sc. Electrical & Computer Engineering",
    where: "Addis Ababa University",
  },
];
