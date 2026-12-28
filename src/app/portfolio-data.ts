/**
 * Typed content for the data-driven sections.
 *
 * Templates render this data with @for/@switch/@if. Keep stable IDs and
 * working links when presentation changes. Icon/illustration SVGs stay in
 * the templates as @switch cases keyed by `id`.
 */

export type SkillIconId =
  | 'angular'
  | 'typescript'
  | 'rxjs-state'
  | 'testing-quality'
  | 'rag-vector-search'
  | 'model-context-protocol'
  | 'agent-workflows-evals'
  | 'prompt-context-design'
  | 'client-embedding'
  | 'python-glue-data-pipelines'
  | 'fastapi-service-layer'
  | 'production-reliability';

export interface Skill {
  readonly id: SkillIconId;
  readonly name: string;
  readonly tag: string;
  readonly status: 'strong';
}

export interface SkillColumn {
  readonly num: string;
  readonly title: string;
  readonly subtitle: string;
  readonly modifierClass: string;
  readonly skills: readonly Skill[];
}

export const SKILL_COLUMNS: readonly SkillColumn[] = [
  {
    num: "01",
    title: "frontend craft",
    subtitle: "interfaces & state",
    modifierClass: "skills__column--1",
    skills: [
      { id: 'angular', name: "Angular", tag: "Angular 20+ · signals, @defer & lifecycles", status: 'strong' },
      { id: 'typescript', name: "TypeScript", tag: "Strict type soundness & contracts", status: 'strong' },
      { id: 'rxjs-state', name: "RxJS & State", tag: "Reactive streams & store patterns", status: 'strong' },
      { id: 'testing-quality', name: "Testing & Quality", tag: "Jest test suites & Core Web Vitals", status: 'strong' },
    ],
  },
  {
    num: "02",
    title: "practical ai",
    subtitle: "models & workflows",
    modifierClass: "skills__column--2",
    skills: [
      { id: 'rag-vector-search', name: "RAG & Vector Search", tag: "Embeddings, retrieval & indexing", status: 'strong' },
      { id: 'model-context-protocol', name: "Model Context Protocol", tag: "Custom MCP servers, Figma MCP & tool calling", status: 'strong' },
      { id: 'agent-workflows-evals', name: "Agent Workflows & Evals", tag: "Multi-step loops & eval frameworks", status: 'strong' },
      { id: 'prompt-context-design', name: "Prompt & Context Design", tag: "GitHub Copilot, Claude Code & Cursor workflows", status: 'strong' },
    ],
  },
  {
    num: "03",
    title: "forward deployed",
    subtitle: "systems & last-mile delivery",
    modifierClass: "skills__column--3",
    skills: [
      { id: 'client-embedding', name: "Client Embedding", tag: "Operational reality to software", status: 'strong' },
      { id: 'python-glue-data-pipelines', name: "Python Glue & Data Pipelines", tag: "SQL ETL, schema mapping & messy data", status: 'strong' },
      { id: 'fastapi-service-layer', name: "FastAPI Service Layer", tag: "Typed async endpoints · learning .NET Core / C#", status: 'strong' },
      { id: 'production-reliability', name: "Production Reliability", tag: "Docker, Vercel, Azure DevOps & Jenkins delivery", status: 'strong' },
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
    id: 'auvrez',
    title: "Auvrez",
    availability: "Local · open source",
    description:
      "Agent integration harness and persistent-agent pilot: typed capabilities, owner approvals, independent readback.",
    note: "Local pilot, not a hosted service.",
    stack: ["TypeScript","Node.js","Mastra","SQLite","MCP"],
    link: { href: "https://github.com/askarthemasss/auvrez", label: "View source" },
    caption: "intent, approval, and evidence",
  },
  {
    id: 'proof-of-fit',
    title: "Proof-of-Fit",
    availability: "Local · open source",
    description:
      "AI evidence workbench: replays archived Gitea receipt drift, cites evidence with local hybrid search and reranking, runs approval-bound scripted MCP tools, tracks tenant-scoped vector memory, metrics and durable jobs.",
    note: "Local pilot, not a hosted service or a live LLM evaluator.",
    stack: ["Angular","FastAPI","PostgreSQL","MCP"],
    link: { href: "https://github.com/askarthemasss/proof-of-fit", label: "View source" },
    caption: "prove the integration, not the claim",
  },
  {
    id: 'lector',
    title: "lector",
    availability: "Private preview",
    description:
      "Hands-free AI voice tutor grounded in official documentation MCP servers, with interactive speech lessons and progress tracking.",
    stack: ["Angular","TypeScript","Gemini","MCP SDK","Firebase","Express"],
    caption: "learn by listening, hands free",
  },
  {
    id: 'ozzlo',
    title: "ozzlo",
    availability: "Private preview",
    description:
      "Cinematic AI video studio for short clips with synchronised audio, start-frame conditioning, video extension and multi-turn editing.",
    stack: ["Angular","TypeScript","Express","Gemini","Firebase"],
    caption: "a studio for AI cinema",
  },
  {
    id: 'rolementor',
    title: "RoleMentor AI",
    availability: "Live website",
    description:
      "AI interview platform exploring prompt-constrained conversations, role requirement decoding and structured agent evaluation.",
    link: { href: "https://rolementor.lovable.app", label: "Visit site" },
    caption: "a mirror made of questions",
  },
  {
    id: 'lumina',
    title: "lumina",
    availability: "Local · open source",
    description:
      "Native macOS search and RAG over your own local files, privately on your machine.",
    stack: ["Swift","macOS","RAG"],
    link: { href: "https://github.com/askarthemasss/lumina", label: "View source" },
    caption: "your files, answering back",
  },
  {
    id: 'devtoolbox',
    title: "AIToolbox",
    availability: "Live website",
    description:
      "Agent-first toolbox: 129 browser utilities, 37 callable local deterministic MCP operations, four opt-in Social MCP operations, a resource catalog and reusable prompts. The static website and local MCP server run separately; connected AI hosts may process inputs and results under their own policies.",
    stack: ["React","TypeScript","MCP"],
    link: { href: "https://devtoolbox-hub.pages.dev", label: "Visit site" },
    caption: "one toolbox for humans and agents",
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
  | 'dotnet'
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
  { id: 'dotnet', modifierClass: 'closing__float-13', title: ".NET Core / C#", label: ".NET Core" },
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
  { icon: 'email', id: 'contact-email', href: "mailto:mohamedaskar476@gmail.com", label: "email", external: false },
  { icon: 'github', id: 'contact-github', href: "https://github.com/askarthemasss/", label: "github", external: true },
  { icon: 'linkedin', id: 'contact-linkedin', href: "https://www.linkedin.com/in/mohamed-askar-a-9370a1b2/", label: "linkedin", external: true },
  { icon: 'leetcode', id: 'contact-leetcode', href: "https://leetcode.com/u/askarthemasss/", label: "leetcode", external: true },
  { icon: 'youtube', id: 'contact-youtube', href: "https://www.youtube.com/@askarcodes", label: "youtube", external: true },
  { icon: 'x', id: 'contact-x', href: "https://x.com/askarthemass", label: "x / twitter", external: true },
];
