/**
 * Typed content for the data-driven sections.
 *
 * Templates render this data with @for/@switch/@if, but the prerendered DOM
 * must stay identical to the original static parity markup: same elements,
 * classes, attributes, text and order. Icon/illustration SVGs stay in the
 * templates as @switch cases keyed by `id`, so their markup is untouched.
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
  /** Description text; when `link` is present it ends with the lead-in
   *  (e.g. "Live at ") and the template appends the link plus a full stop. */
  readonly description: string;
  readonly link?: ProjectLink;
  readonly caption: string;
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'ozzlo',
    title: "ozzlo",
    description:
      "Cinematic AI video production studio: short AI cinema clips with synchronised audio, start-frame conditioning, video extension and multi-turn editing. Built with Angular, TypeScript, Express, Gemini and Firebase.",
    caption: "a studio for AI cinema",
  },
  {
    id: 'lector',
    title: "lector",
    description:
      "Hands-free AI voice tutor connected to official documentation MCP servers, with interactive speech lessons and progress tracking. Built with Angular, TypeScript, Gemini, the MCP SDK, Firebase and Express.",
    caption: "learn by listening, hands free",
  },
  {
    id: 'rolementor',
    title: "RoleMentor AI",
    description:
      "AI interview platform exploring prompt-constrained conversation architecture, role requirement decoding, and structured agent evaluation. Live product at ",
    link: { href: "https://rolementor.lovable.app", label: "rolementor.lovable.app" },
    caption: "a mirror made of questions",
  },
  {
    id: 'lumina',
    title: "lumina",
    description:
      "Native macOS search and RAG over your own local files — illuminate your local knowledge, privately on your machine. Built with Swift. Open source at ",
    link: { href: "https://github.com/askarthemasss/lumina", label: "github.com/askarthemasss/lumina" },
    caption: "your files, answering back",
  },
  {
    id: 'devtoolbox',
    title: "DevToolbox",
    description:
      "129 private, browser-based developer utilities — JSON, Base64, JWT, regex, CSS, cron, subnets and more. Built with React, TypeScript and Tailwind CSS; zero backend, everything runs locally in the browser. Open source at ",
    link: { href: "https://github.com/askarthemasss/dev-essentials-hub", label: "github.com/askarthemasss/dev-essentials-hub" },
    caption: "129 tools, nothing leaves the browser",
  },
  {
    id: 'sigil',
    title: "Sigil",
    description:
      "Nine living GitHub profile cards (overview, streak, languages, heatmap, skyline, activity, achievements, repo, banner) sharing one obsidian design system. Zero-config URL generation, resilient never-error edge caching, and MIT open-source. Live at ",
    link: { href: "https://sigil-profile.vercel.app", label: "sigil-profile.vercel.app" },
    caption: "a sigil struck in obsidian",
  },
  {
    id: 'ltreee',
    title: "LTReee",
    description:
      "Ultra-lightweight link-in-bio page builder engineered for speed and minimal bandwidth. Zero bloat, instant rendering on slow connections. Live product at ",
    link: { href: "https://ltreee.app", label: "ltreee.app" },
    caption: "one link, your whole universe",
  },
];
