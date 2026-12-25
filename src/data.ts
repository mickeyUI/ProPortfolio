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
  email: "mickeyandualem@gmail.com",
  location: "Addis Ababa, Ethiopia",
  coords: "9.03°N  38.74°E",
  timeZone: "Africa/Addis_Ababa",
  year: new Date().getFullYear(),
  socials: [
    { label: "GitHub", sub: "Code & repos", href: "https://github.com/Mickeyui", path: siGithub.path },
    { label: "LinkedIn", sub: "Profile", href: "https://www.linkedin.com/in/mickeyas-andualem-4000b5285", path: LINKEDIN_ICON_PATH },
    { label: "Telegram", sub: "Personal", href: "https://t.me/mickeyas_a", path: siTelegram.path },
    { label: "OraCoder", sub: "Telegram channel", href: "https://t.me/oracoder", path: siTelegram.path },
    { label: "X.com", sub: "Updates", href: "https://x.com/Manjro_Sanoo", path: siX.path },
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

export type ProjectTechnology = Pick<Tech, "name" | "path">;

const genericTechnologyPath = "M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21Zm0 2.2a8.3 8.3 0 1 1 0 16.6 8.3 8.3 0 0 1 0-16.6Zm-3.7 4.1h7.4v2.1H8.3V7.8Zm0 4.1h7.4V14H8.3v-2.1Zm0 4.1h4.8v2.1H8.3V16Z";
const technologyPaths: Record<string, string> = {
  "Next.js": siNextdotjs.path,
  React: siReact.path,
  TypeScript: siTypescript.path,
  "Tailwind CSS": siTailwindcss.path,
  Supabase: siSupabase.path,
  Python: siPython.path,
  FastAPI: siFastapi.path,
  "Google Gemini": siGooglegemini.path,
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
};

const projectTechnologies = (...names: string[]): ProjectTechnology[] =>
  names.map((name) => ({ name, path: technologyPaths[name] || genericTechnologyPath }));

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
  category?: string;
};

export const projects: Project[] = [
  {
    id: "unigress",
    name: "Unigress",
    image: "/project-preview/unigress-preview.png",
    icon: "/project-icons/unigress-icon.jpeg",
    description: "An AI-powered university and scholarship discovery platform that pairs a Next.js discovery web app with a Python/FastAPI web-research agent to surface structured admissions, deadline, and funding data with inline source citations.",
    problem: "Information about studying abroad—admissions requirements, tuition, testing policies, and application deadlines—is fragmented across hundreds of university sites and scholarship portals. Unigress centralizes and verifies that data in one searchable, filterable interface.",
    technologies: projectTechnologies("Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Python", "FastAPI", "Playwright", "OpenAI", "Groq", "Google Gemini", "Vercel"),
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
    liveUrl: "https://unigress.ethiodeploy.com",
    githubUrl: "https://github.com/mickeyui/unigress",
  },
  {
    id: "saferoute",
    name: "SafeRoute",
    image: "/project-preview/saferoute-preview.png",
    icon: "/project-icons/saferoute-icon.png",
    description: "A safety-aware navigation web application that compares candidate routes by both travel time and perceived safety, powered by community incident reports, verified safe locations, and nearby SOS alerts.",
    problem: "Standard map apps optimize almost exclusively for speed or distance, ignoring street-level safety context. SafeRoute lets commuters factor in real-time community reports and verified safe spaces before choosing a route.",
    technologies: projectTechnologies("React", "TypeScript", "Vite", "Leaflet", "Python", "FastAPI", "PostgreSQL", "PostGIS", "SQLAlchemy", "Alembic", "Docker", "Render"),
    role: "Cofounder, Full-Stack Developer",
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
    image: "/project-preview/lore-preview.png",
    icon: "/project-icons/lore-icon.png",
    description: "An AI-powered, offline-first personal knowledge and link manager that lets users capture notes, links, voice memos, and images, then automatically organizes them into semantic clusters using vector embeddings.",
    problem: "Saved links, quick thoughts, and media quickly pile up in unorganized feeds and browser tabs. Lore reduces manual sorting by pairing structured folder/link separation with automatic semantic grouping.",
    technologies: projectTechnologies("React", "Vite", "Tailwind CSS", "TanStack Query", "Framer Motion", "Supabase", "Python", "FastAPI", "PostgreSQL", "pgvector", "SQLAlchemy", "Alembic", "Groq", "Google Gemini", "Docker"),
    role: "Full-Stack & AI Engineer",
    contributions: [
      "Built the React 19 + Vite frontend using TanStack Query, Framer Motion, shadcn/ui, and Markdown rendering.",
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
    image: "/project-preview/fillom-preview.png",
    icon: "/project-icons/fillom-icon.png",
    description: "A local-first, AI-powered Chrome Manifest V3 autofill agent that parses your resume, inspects web forms, matches fields against your saved profile, and fills approved inputs without auto-submitting or ticking consent boxes.",
    problem: "Applying to jobs, scholarships, and grants requires repeatedly re-typing the same personal, education, and work history into inconsistent forms. Fillom automates repetitive matching and drafting while keeping the user in control.",
    technologies: projectTechnologies("TypeScript", "React", "Vite", "Tailwind CSS", "Chrome Extensions (MV3)", "Dexie.js", "PDF.js", "Mammoth.js", "Zod", "Groq", "Vitest"),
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
    image: "/project-preview/blocksave-preview.png.png",
    icon: "/project-icons/blocksave-icon.png",
    description: "A minimalist Chrome Manifest V3 side-panel extension for organizing links and notes into color-coded folders, complete with instant omnibox search and background website title/favicon fetching.",
    problem: "Browser bookmarks are cluttered and slow to search, while heavy note apps take you out of your browsing flow. BlockSave lives in Chrome's side panel for fast, distraction-free capture and retrieval.",
    technologies: projectTechnologies("React", "JavaScript", "Vite", "Tailwind CSS", "Chrome Extensions (MV3)", "Oxlint"),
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
