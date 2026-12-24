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
      "Cinematic AI video production studio: short AI cinema clips with synchronised audio, start-frame conditioning, video extension and multi-turn editing. Angular, TypeScript, Express, Gemini and Firebase. In active build — no public version yet, by design.",
    caption: "a studio for AI cinema · in build",
  },
  {
    id: 'lector',
    title: "lector",
    description:
      "Hands-free AI voice tutor connected to official documentation MCP servers, with interactive speech lessons and progress tracking. Angular, TypeScript, Gemini, the MCP SDK, Firebase and Express. In active build.",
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
      "129 private, browser-based developer utilities plus 92 curated developer resources and a skills directory — JSON, Base64, JWT, regex, CSS, cron and more. React, TypeScript and Tailwind CSS; zero backend, everything runs locally. Live at ",
    link: { href: "https://devtoolbox-hub.pages.dev", label: "devtoolbox-hub.pages.dev" },
    caption: "129 tools, nothing leaves the browser",
  },
  {
    id: 'sigil',
    title: "Sigil",
    description:
      "Thirteen living GitHub profile cards (overview, streak, languages, heatmap, skyline, activity, achievements, repo, banner, constellation, almanac, pinned ledger, rhythm dial) sharing one obsidian design system. Zero-config URL generation, resilient never-error edge caching, and MIT open-source. Live at ",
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

export type LearningCardIconId =
  | 'fde-blueprint'
  | 'fde-ep00-essay'
  | 'fde-ep01-python-essay'
  | 'fde-ep02-sql-essay'
  | 'ai-lesson-41-context'
  | 'angular-httpresource'
  | 'fde-ep01-python-video'
  | 'fde-ep00-short'
  | 'fde-ep04-breakdown'
  | 'embeddings-vector-search-short'
  | 'angular-defer-short';

export interface LearningCard {
  readonly id: LearningCardIconId;
  readonly href: string;
  /** External cards open in a new tab with rel="noopener"; writing/ essays do not. */
  readonly external: boolean;
  readonly tag: string;
  readonly platform: string;
  readonly title: string;
  readonly description: string;
  readonly cta: string;
  readonly arrow: string;
}

export interface LearningFooterLink {
  readonly href: string;
  readonly external: boolean;
  readonly label: string;
  readonly arrow: string;
}

export interface LearningColumn {
  readonly modifierClass: string;
  readonly kicker: string;
  readonly title: string;
  readonly cards: readonly LearningCard[];
  readonly footerLinks: readonly LearningFooterLink[];
}

export const LEARNING_COLUMNS: readonly LearningColumn[] = [
  {
    modifierClass: 'learning__col--articles',
    kicker: "01 · written dispatches",
    title: "articles & threads",
    cards: [
      {
        id: 'fde-blueprint',
        href: "https://x.com/askarthemass/status/2112794019365261591",
        external: true,
        tag: "FDE Roadmap",
        platform: "X Thread",
        title: "The Forward Deployed Engineer Blueprint",
        description:
          "From senior frontend craftsman to forward deployed engineer: the curriculum for sitting at the intersection of customer reality and production AI.",
        cta: "Read on X",
        arrow: "↗",
      },
      {
        id: 'fde-ep00-essay',
        href: "writing/forward-deployed-engineer/",
        external: false,
        tag: "FDE Series",
        platform: "Essay",
        title: "Forward Deployed Engineer: The Software Job That Lives Inside the Customer's Problem",
        description:
          "Why FDEs are not just consultants or backend devs: embedding with clients, unblocking data friction, and owning the last mile of AI delivery.",
        cta: "Read essay",
        arrow: "→",
      },
      {
        id: 'fde-ep01-python-essay',
        href: "writing/python-for-forward-deployed-engineers/",
        external: false,
        tag: "FDE Series",
        platform: "Essay",
        title: "Python for FDEs: The Glue Language of Every Deployment",
        description:
          "Python as the universal bridge: connecting messy legacy datasets, upstream model APIs, and fast prototype execution into production.",
        cta: "Read essay",
        arrow: "→",
      },
      {
        id: 'fde-ep02-sql-essay',
        href: "writing/sql-and-data-pipelines/",
        external: false,
        tag: "FDE Series",
        platform: "Essay",
        title: "SQL and Data Pipelines: Getting Customer Data Into Shape",
        description:
          "From messy customer exports to tables you can trust: constraints, idempotent upserts, watermarks, and validation checks.",
        cta: "Read essay",
        arrow: "→",
      },
      {
        id: 'ai-lesson-41-context',
        href: "https://x.com/askarthemass/status/2114937635479142589",
        external: true,
        tag: "AI Engineering",
        platform: "X Dispatch",
        title: "Lesson 41: Context Engineering: Designing the Attention Window",
        description:
          "Prompting asks questions; context engineering decides what reality the model sees. Dynamic retrieval, relevance sorting, and token budgets.",
        cta: "Read on X",
        arrow: "↗",
      },
      {
        id: 'angular-httpresource',
        href: "https://x.com/askarthemass/status/2095243642537697757?s=20",
        external: true,
        tag: "Angular 22",
        platform: "X Article",
        title: "httpResource Replaces Manual Observables",
        description:
          "“That’s a lot of ceremony for ‘get this user when the id changes.’” Replaces manual subscription ceremony with declarative resources.",
        cta: "Read on X",
        arrow: "↗",
      },
    ],
    footerLinks: [
      { href: "writing/", external: false, label: "read the writing archive", arrow: "→" },
      { href: "https://x.com/askarthemass", external: true, label: "view all dispatches on X", arrow: "↗" },
    ],
  },
  {
    modifierClass: 'learning__col--videos',
    kicker: "02 · visual breakdowns",
    title: "engineering shorts & episodes",
    cards: [
      {
        id: 'fde-ep01-python-video',
        href: "https://www.youtube.com/watch?v=UvIuYX0Gld0",
        external: true,
        tag: "FDE Systems",
        platform: "Full Video",
        title: "FDE EP 01: Python for Forward Deployed Engineers",
        description:
          "Practical systems setup, data munging, and API integration for production engineering.",
        cta: "Watch on YouTube",
        arrow: "↗",
      },
      {
        id: 'fde-ep00-short',
        href: "https://www.youtube.com/shorts/hcdjk0rrbds",
        external: true,
        tag: "FDE Series",
        platform: "Short",
        title: "What is a Forward Deployed Engineer (FDE)?",
        description:
          "The role sitting between research models, enterprise data, and customer reality.",
        cta: "Watch on YouTube",
        arrow: "↗",
      },
      {
        id: 'fde-ep04-breakdown',
        href: "https://x.com/askarthemass/status/2114741344149053776",
        external: true,
        tag: "FDE Series",
        platform: "Video Breakdown",
        title: "FDE EP 04: Prompt Engineering as a Pure Function",
        description:
          "Enforcing strict JSON schemas and deterministic model behaviors under real constraints.",
        cta: "Watch Breakdown",
        arrow: "↗",
      },
      {
        id: 'embeddings-vector-search-short',
        href: "https://youtube.com/shorts/IEv36DHbWHE",
        external: true,
        tag: "AI Systems",
        platform: "Short",
        title: "Embeddings & Vector Search: HNSW vs IVF Indexing",
        description:
          "Visualizing high-dimensional nearest neighbor indexing trade-offs.",
        cta: "Watch on YouTube",
        arrow: "↗",
      },
      {
        id: 'angular-defer-short',
        href: "https://youtube.com/shorts/e1E6zBdXM0E?si=gWcxDyJf3H80I1-K",
        external: true,
        tag: "Frontend Craft",
        platform: "Short",
        title: "How Angular @defer() Controls Component Loading",
        description:
          "Viewport triggers, prefetching, and chunk minimization.",
        cta: "Watch on YouTube",
        arrow: "↗",
      },
    ],
    footerLinks: [
      { href: "https://www.youtube.com/@askarcodes", external: true, label: "view all breakdowns & shorts on YouTube", arrow: "↗" },
    ],
  },
];

export interface IconChip { readonly name: string; readonly icon?: string; readonly mark?: string; }
export interface IconGroup { readonly label: string; readonly chips: readonly IconChip[]; }
const si = (slug: string) => `https://cdn.simpleicons.org/${slug}`;
export const ICON_GROUPS: readonly IconGroup[] = [
  { label: 'Tech stack', chips: [
    { name: 'Angular', icon: si('angular') }, { name: 'TypeScript', icon: si('typescript') },
    { name: 'Python', icon: si('python') }, { name: 'React', icon: si('react') },
    { name: 'RxJS', mark: 'Rx' }, { name: 'Tailwind CSS', icon: si('tailwindcss') },
    { name: 'Swift', icon: si('swift') }, { name: 'PostgreSQL', icon: si('postgresql') },
    { name: 'Supabase', icon: si('supabase') }, { name: 'Firebase', icon: si('firebase') },
    { name: 'Cloudflare', icon: si('cloudflare') }, { name: 'Vercel', icon: si('vercel') },
    { name: 'Docker', icon: si('docker') }, { name: 'GitHub', icon: si('github') },
  ]},
  { label: 'AI tools & models', chips: [
    { name: 'Gemini', icon: si('googlegemini') }, { name: 'Claude', icon: si('anthropic') },
    { name: 'Codex', mark: 'Cx' }, { name: 'Muse', mark: 'Mu' },
    { name: 'Grok Bot', mark: 'Gr' }, { name: 'LangChain', icon: si('langchain') },
    { name: 'MCP', icon: si('modelcontextprotocol') },
  ]},
  { label: 'AI agents I work with', chips: [
    { name: 'Claude Code', icon: si('anthropic') }, { name: 'GitHub Copilot', icon: si('githubcopilot') },
    { name: 'Cursor', icon: si('cursor') }, { name: 'Codex', mark: 'Cx' },
    { name: 'Muse', mark: 'Mu' }, { name: 'Grok Bot', mark: 'Gr' },
  ]},
];
