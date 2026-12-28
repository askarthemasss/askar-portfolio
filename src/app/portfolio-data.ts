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

export interface SkillGroup {
  readonly id: SkillGroupId;
  readonly num: string;
  readonly title: string;
  readonly items: readonly string[];
  readonly featured?: boolean;
}

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'applied-ai',
    num: "01",
    title: "Applied AI and models",
    featured: true,
    items: ["LLM APIs", "Multimodal AI", "Prompt engineering", "Structured outputs", "RAG", "Embeddings and vector search", "Hybrid retrieval and reranking", "Tool calling and MCP", "Agent orchestration"],
  },
  {
    id: 'data-backend',
    num: "02",
    title: "Data and backend",
    items: ["FastAPI", "Node.js", "Express", "REST APIs", "PostgreSQL", "SQLite", "Firebase Auth and Firestore", "Background jobs", "Data ingestion"],
  },
  {
    id: 'languages',
    num: "03",
    title: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "Swift"],
  },
  {
    id: 'product-engineering',
    num: "04",
    title: "Product engineering",
    items: ["Angular 1.x to 22", "Signals and RxJS", "NgRx", "React", "Tailwind CSS", "Accessible UI", "Performance optimization", "Reusable components"],
  },
  {
    id: 'reliability-delivery',
    num: "05",
    title: "Reliability and delivery",
    items: ["Retrieval and model evaluations", "Guardrails and approval gates", "Jest and regression testing", "OpenTelemetry tracing", "Docker", "Cloudflare", "Vercel", "GitHub Actions", "Azure DevOps", "Jenkins", "Terraform on AWS ECS Fargate"],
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
