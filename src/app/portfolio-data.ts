/**
 * Typed content for the data-driven sections.
 *
 * Templates render this data with @for/@switch/@if. Keep stable IDs and
 * working links when presentation changes. Icon/illustration SVGs stay in
 * the templates as @switch cases keyed by `id`.
 */

export type SkillGroupId =
  | 'applied-ai'
  | 'data-backend'
  | 'languages'
  | 'product-engineering'
  | 'reliability-delivery';

/** Small monochrome skill glyphs; no external icon assets or runtime requests. */
export const SKILL_ICONS = {
  model: 'M9 3h6l4 4v10l-4 4H9l-4-4V7z M9 9h6v6H9z M2 12h3m14 0h3M12 0v3m0 18v3',
  image: 'M3 4h18v16H3z M3 15l5-5 4 4 3-3 6 6 M16 8h.01',
  prompt: 'M3 4h18v13H9l-6 4V4z M7 8h10m-10 4h7',
  schema: 'M9 3H6v6l-3 3 3 3v6h3m6-18h3v6l3 3-3 3v6h-3 M10 12h4',
  search: 'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm5 12 6 6',
  vectors: 'M4 20V4m0 16h16m-12-4 8-8m-4 0h4v4 M8 8h.01m10 9h.01',
  retrieval: 'M3 5h18M3 12h12M3 19h8m9-8 3 3-3 3',
  plug: 'M8 3v5m8-5v5M6 8h12v3a6 6 0 0 1-6 6v4M12 18v3',
  network: 'M12 3l3 5h-6zM3 16h6v6H3zm12 0h6v6h-6zm-3-8v4l-6 4m6-4 6 4',
  bolt: 'M13 2 4 14h7l-1 8 10-12h-7z',
  node: 'M12 2 21 7v10l-9 5-9-5V7z M8 10v5m0-5 4 5v-5',
  server: 'M4 4h16v7H4zm0 9h16v7H4zM7 7h.01M7 16h.01M12 7h5m-5 9h5',
  api: 'M7 7l-5 5 5 5m10-10 5 5-5 5m-3-13-4 16',
  database: 'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0zm0 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',
  lock: 'M5 10h14v11H5zm3 0V7a4 4 0 0 1 8 0v3m-4 5v3',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4v6l4 2',
  ingest: 'M5 3h14v8H5zm7 5v12m-4-4 4 4 4-4',
  python: 'M12 3H7a4 4 0 0 0-4 4v4h10V8h5V3h-6zm0 18h5a4 4 0 0 0 4-4v-4H11v3H6v5h6zM8 6h.01m8 12h.01',
  ts: 'M3 3h18v18H3zM6 8h7m-3.5 0v8m9-7c-4-2-5 2-2 3s2 5-2 3',
  js: 'M3 3h18v18H3zM10 8v6q0 4-4 2m12-7c-4-2-5 2-2 3s2 5-2 3',
  sql: 'M3 5h18v14H3zM3 10h18M9 5v14m6-14v14',
  swift: 'M3 4c4 6 8 8 12 8l-2-6c5 4 7 8 7 12-4-2-6 4-12 1L3 15l6 1z',
  angular: 'M12 2 3 6l2 13 7 3 7-3 2-13zM7 16l5-10 5 10m-8-3h6',
  wave: 'M2 12h3l3-7 4 14 4-10 3 3h3',
  state: 'M3 8h7v7H3zm11-5h7v7h-7zm0 11h7v7h-7zM10 11h2l2-4m-2 4 2 6',
  react: 'M12 2a10 10 0 0 0 0 20 10 10 0 0 0 0-20zm-9 9c4-5 14-5 18 0M3 13c4 5 14 5 18 0M12 7v10',
  wind: 'M3 8c4-7 7-3 10-1s5 1 8-2M3 15c4-7 7-3 10-1s5 1 8-2',
  access: 'M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 6 7 1 7-1m-7 1v5m-5 6 5-6 5 6',
  speed: 'M4 19a9 9 0 1 1 16 0H4zm8-4 5-5m-5 5h.01',
  component: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  check: 'M4 4h16v16H4zm3 8 3 3 6-6',
  shield: 'M12 3 4 6v6c0 5 4 8 8 10 4-2 8-5 8-10V6zM8 12l3 3 5-5',
  trace: 'M3 4h18M3 12h18M3 20h18M7 2v4m9 4v4m-7 4v4',
  docker: 'M3 12h13l2-3h3v4c-1 5-5 8-12 8-4 0-6-3-6-9zm3-4h3v4H6zm4 0h3v4h-3zm4-4h3v4h-3',
  cloud: 'M6 19a5 5 0 0 1-1-10 7 7 0 0 1 13-1 5 5 0 0 1 0 11z',
  triangle: 'M12 3 2 21h20z',
  branch: 'M6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm12-12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6 8v8m0-4h5a7 7 0 0 0 7-4',
  pipeline: 'M3 5h7v5H3zm11 9h7v5h-7zM10 7.5h7v4l3 2m-10 4H6v-4',
  infra: 'M3 3h7v7H3zm11 0h7v7h-7zM8 14h8v7H8zM6 10v4h6m6-4v4h-6',
} as const;
export type SkillIconId = keyof typeof SKILL_ICONS;

export interface SkillItem {
  readonly label: string;
  readonly icon: SkillIconId;
}

export interface SkillGroup {
  readonly id: SkillGroupId;
  readonly num: string;
  readonly title: string;
  readonly items: readonly SkillItem[];
  readonly featured?: boolean;
}

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'applied-ai',
    num: "01",
    title: "Applied AI and models",
    featured: true,
    items: [
      { label: "LLM APIs", icon: 'model' },
      { label: "Multimodal AI", icon: 'image' },
      { label: "Prompt engineering", icon: 'prompt' },
      { label: "Structured outputs", icon: 'schema' },
      { label: "RAG", icon: 'search' },
      { label: "Embeddings and vector search", icon: 'vectors' },
      { label: "Hybrid retrieval and reranking", icon: 'retrieval' },
      { label: "Tool calling and MCP", icon: 'plug' },
      { label: "Agent orchestration", icon: 'network' },
    ],
  },
  {
    id: 'data-backend',
    num: "02",
    title: "Data and backend",
    items: [
      { label: "FastAPI", icon: 'bolt' },
      { label: "Node.js", icon: 'node' },
      { label: "Express", icon: 'server' },
      { label: "REST APIs", icon: 'api' },
      { label: "PostgreSQL", icon: 'database' },
      { label: "SQLite", icon: 'database' },
      { label: "Firebase Auth and Firestore", icon: 'lock' },
      { label: "Background jobs", icon: 'clock' },
      { label: "Data ingestion", icon: 'ingest' },
    ],
  },
  {
    id: 'languages',
    num: "03",
    title: "Languages",
    items: [
      { label: "Python", icon: 'python' },
      { label: "TypeScript", icon: 'ts' },
      { label: "JavaScript", icon: 'js' },
      { label: "SQL", icon: 'sql' },
      { label: "Swift", icon: 'swift' },
    ],
  },
  {
    id: 'product-engineering',
    num: "04",
    title: "Product engineering",
    items: [
      { label: "Angular 1.x to 22", icon: 'angular' },
      { label: "Signals and RxJS", icon: 'wave' },
      { label: "NgRx", icon: 'state' },
      { label: "React", icon: 'react' },
      { label: "Tailwind CSS", icon: 'wind' },
      { label: "Accessible UI", icon: 'access' },
      { label: "Performance optimization", icon: 'speed' },
      { label: "Reusable components", icon: 'component' },
    ],
  },
  {
    id: 'reliability-delivery',
    num: "05",
    title: "Reliability and delivery",
    items: [
      { label: "Retrieval and model evaluations", icon: 'check' },
      { label: "Guardrails and approval gates", icon: 'shield' },
      { label: "Jest and regression testing", icon: 'check' },
      { label: "OpenTelemetry tracing", icon: 'trace' },
      { label: "Docker", icon: 'docker' },
      { label: "Cloudflare", icon: 'cloud' },
      { label: "Vercel", icon: 'triangle' },
      { label: "GitHub Actions", icon: 'branch' },
      { label: "Azure DevOps", icon: 'pipeline' },
      { label: "Jenkins", icon: 'pipeline' },
      { label: "Terraform on AWS ECS Fargate", icon: 'infra' },
    ],
  },
];

export type ProjectIllustrationId =
  | 'ozzlo'
  | 'lector'
  | 'auvrez'
  | 'proof-of-fit'
  | 'rolementor'
  | 'lumina'
  | 'devtoolbox'
  | 'sigil'
  | 'ltreee';

export interface ProjectLink {
  readonly href: string;
  readonly label: string;
}

export interface Project {
  readonly id: ProjectIllustrationId;
  readonly title: string;
  /** Availability describes what a visitor can actually access. */
  readonly availability: 'Private preview' | 'Local · open source' | 'Live website';
  readonly description: string;
  readonly note?: string;
  readonly stack?: readonly string[];
  readonly link?: ProjectLink;
  readonly caption: string;
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'devtoolbox',
    title: "AIToolbox",
    availability: "Live website",
    description:
      "A developer and AI-tooling workspace with 129 browser utilities, 37 callable local deterministic MCP operations, four opt-in Social MCP operations, a resource catalog and reusable prompts. The static website and local MCP server run separately; connected AI hosts may process inputs and results under their own policies.",
    stack: ["React","TypeScript","MCP"],
    link: { href: "https://devtoolbox-hub.pages.dev", label: "Visit site" },
    caption: "one toolbox for humans and agents",
  },
  {
    id: 'lector',
    title: "Lector",
    availability: "Private preview",
    description:
      "An AI learning product that turns official documentation into interactive, voice-led lessons. Uses MCP-backed retrieval, Gemini, authenticated learning sessions and persistent progress tracking.",
    stack: ["Angular","TypeScript","Gemini","MCP SDK","Firebase","Express"],
    caption: "learn by listening, hands free",
  },
  {
    id: 'ozzlo',
    title: "Ozzlo",
    availability: "Private preview",
    description:
      "An AI video production studio for multimodal creation: short clips with synchronized audio, start-frame conditioning, video extension and iterative editing, backed by authenticated studio workflows.",
    stack: ["Angular","TypeScript","Express","Gemini","PostgreSQL","Firebase"],
    caption: "a studio for AI cinema",
  },
  {
    id: 'proof-of-fit',
    title: "Proof-of-Fit",
    availability: "Local · open source",
    description:
      "A full-stack AI evidence workbench that helps inspect requirement and release evidence through local hybrid search and reranking, cited results, approval-bound scripted MCP tools, tenant-scoped vector memory, metrics and durable jobs.",
    note: "Local pilot, not a hosted service or a live LLM evaluator.",
    stack: ["Angular","FastAPI","PostgreSQL","MCP"],
    link: { href: "https://github.com/askarthemasss/proof-of-fit", label: "View source" },
    caption: "prove the integration, not the claim",
  },
  {
    id: 'lumina',
    title: "Lumina",
    availability: "Local · open source",
    description:
      "A native macOS knowledge tool that indexes and retrieves personal local files, enabling search and retrieval-augmented answers with a privacy-first, on-device workflow.",
    stack: ["Swift","macOS","RAG"],
    link: { href: "https://github.com/askarthemasss/lumina", label: "View source" },
    caption: "your files, answering back",
  },
  {
    id: 'auvrez',
    title: "Auvrez",
    availability: "Local · open source",
    description:
      "A local integration harness for safer AI tool execution, with typed capabilities, owner approvals, failure recovery and independent readback to distinguish verified effects from uncertain outcomes.",
    note: "Local pilot, not a hosted service.",
    stack: ["TypeScript","Node.js","Mastra","SQLite","MCP"],
    link: { href: "https://github.com/askarthemasss/auvrez", label: "View source" },
    caption: "intent, approval, and evidence",
  },
  {
    id: 'rolementor',
    title: "RoleMentor AI",
    availability: "Live website",
    description:
      "An AI-assisted interview preparation platform that tailors practice conversations to role requirements and provides structured feedback.",
    link: { href: "https://rolementor.lovable.app", label: "Visit site" },
    caption: "a mirror made of questions",
  },
  {
    id: 'sigil',
    title: "Sigil",
    availability: "Live website",
    description:
      "Thirteen living GitHub profile cards in an obsidian design system. The hosted studio loads public GitHub data in the browser; the optional render Worker and GitHub Action support other rendering workflows. MIT open-source.",
    stack: ["GitHub","SVG","Cloudflare"],
    link: { href: "https://sigil-cvt.pages.dev", label: "Visit site" },
    caption: "a sigil struck in obsidian",
  },
  {
    id: 'ltreee',
    title: "LTReee",
    availability: "Live website",
    description:
      "A lightweight link-in-bio page builder designed for speed and minimal bandwidth.",
    link: { href: "https://ltreee.app", label: "Visit site" },
    caption: "one link, your whole universe",
  },
];

export type ClosingFloatIconId =
  | 'angular'
  | 'ts'
  | 'rxjs'
  | 'youtube'
  | 'cricket'
  | 'hospitality'
  | 'copilot'
  | 'leetcode'
  | 'grok'
  | 'chennai'
  | 'mcp'
  | 'claude'
  | 'python'
  | 'x'
  | 'ride'
  | 'saas'
  | 'testing'
  | 'cli'
  | 'code'
  | 'systems';

export interface ClosingFloatItem {
  readonly id: ClosingFloatIconId;
  readonly modifierClass: string;
  readonly title: string;
  readonly label: string;
}

export const CLOSING_FLOAT_ITEMS: readonly ClosingFloatItem[] = [
  { id: 'angular', modifierClass: 'closing__float-1', title: "Angular Craftsman", label: "Angular" },
  { id: 'ts', modifierClass: 'closing__float-2', title: "TypeScript", label: "TypeScript" },
  { id: 'rxjs', modifierClass: 'closing__float-3', title: "Reactive Streams", label: "RxJS" },
  { id: 'youtube', modifierClass: 'closing__float-4', title: "Tech Content", label: "YouTube" },
  { id: 'cricket', modifierClass: 'closing__float-5', title: "Cricket", label: "Cricket" },
  { id: 'hospitality', modifierClass: 'closing__float-6', title: "Hospitality Domain", label: "Hospitality" },
  { id: 'copilot', modifierClass: 'closing__float-7', title: "AI Engineering", label: "Copilot" },
  { id: 'leetcode', modifierClass: 'closing__float-8', title: "Problem Solving", label: "LeetCode" },
  { id: 'grok', modifierClass: 'closing__float-9', title: "Reasoning Models", label: "Grok" },
  { id: 'chennai', modifierClass: 'closing__float-10', title: "Chennai, India", label: "13°N Chennai" },
  { id: 'mcp', modifierClass: 'closing__float-11', title: "Model Context Protocol", label: "MCP" },
  { id: 'claude', modifierClass: 'closing__float-12', title: "Claude Pro Power User", label: "Claude" },
  { id: 'python', modifierClass: 'closing__float-13', title: "Python", label: "Python" },
  { id: 'x', modifierClass: 'closing__float-14', title: "X / Twitter", label: "X" },
  { id: 'ride', modifierClass: 'closing__float-15', title: "Ride & Open Road", label: "Ride" },
  { id: 'saas', modifierClass: 'closing__float-16', title: "B2B SaaS Builder", label: "B2B SaaS" },
  { id: 'testing', modifierClass: 'closing__float-17', title: "Jest & Jasmine", label: "Testing" },
  { id: 'cli', modifierClass: 'closing__float-18', title: "Command Line Tools", label: "CLI" },
  { id: 'code', modifierClass: 'closing__float-19', title: "Clean Code", label: "Code" },
  { id: 'systems', modifierClass: 'closing__float-20', title: "System Architecture", label: "Architecture" },
];

export type SocialLinkIconId =
  | 'email'
  | 'github'
  | 'linkedin'
  | 'leetcode'
  | 'youtube'
  | 'x';

export interface SocialLink {
  readonly icon: SocialLinkIconId;
  readonly id: string;
  readonly href: string;
  readonly label: string;
  /** External links open in a new tab with rel="noopener"; the mailto does not. */
  readonly external: boolean;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { icon: 'x', id: 'contact-x', href: "https://x.com/askarthemass", label: "x / twitter", external: true },
  { icon: 'youtube', id: 'contact-youtube', href: "https://www.youtube.com/@askarcodes", label: "youtube", external: true },
  { icon: 'github', id: 'contact-github', href: "https://github.com/askarthemasss/", label: "github", external: true },
  { icon: 'email', id: 'contact-email', href: "mailto:mohamedaskar476@gmail.com", label: "email", external: false },
  { icon: 'linkedin', id: 'contact-linkedin', href: "https://www.linkedin.com/in/mohamed-askar-a-9370a1b2/", label: "linkedin", external: true },
  { icon: 'leetcode', id: 'contact-leetcode', href: "https://leetcode.com/u/askarthemasss/", label: "leetcode", external: true },
];
