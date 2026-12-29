# Mohamed Askar — Portfolio

Personal portfolio of **Mohamed Askar A** — AI Engineer · Applied AI &amp; Product Engineering.

- **Live (primary, Cloudflare Pages):** https://askar-codes.pages.dev
- **Live (Vercel mirror):** https://askar-codes.vercel.app

The site presents focus areas, selected work, writing and open source, skills, resume, experience, and contact in a single
scrollable page with a journey rail that tracks scroll progress, themed animated SVG
illustrations per project in a responsive card gallery, canvas particle/network backgrounds, a light/dark theme toggle,
and a resume viewer modal. A separate static **Writing** section lives under `/writing/`.

The project gallery keeps every project deep link (`#project-…`) and its original illustration. Cards display honest availability (private preview, local open source, or live website), focused descriptions, known stack tags, clearly labelled site/source actions, and muted pilot footer notes on Auvrez and Proof-of-Fit. The static markup remains navigable without JavaScript; one, two or three columns adapt to the available viewport.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Angular 22.3 (`@angular/core` ^22.3.0, CLI 22.3.2) |
| Language | TypeScript ~6.0.2, strict typing (no `@ts-nocheck`) |
| Runtime / tooling | Node 22.22.3+ or 24.15.0+ within those majors (`.nvmrc` pins 24.24.0), npm ≥ 10 |
| Styling | SCSS with CSS-variable design tokens (`src/styles.scss`) |
| Rendering | Static prerender (`outputMode: "static"`) + incremental hydration |
| Tests | Vitest via `@angular/build:unit-test`, Node theme tests and HTTP smoke |
| CI/CD | GitHub Actions · dual Node matrix, static build and verification | 
| Hosting | Cloudflare Pages (canonical) and Vercel (independent static mirror) |

### Why Angular 22, and how it is used

This portfolio is also a working showcase of current Angular, so it deliberately uses the
modern, stable feature set and none of the legacy patterns:

- **Zoneless + OnPush by default** — Angular 21 made new apps zoneless and Angular 22 made
  `OnPush` the default change-detection strategy, so the app ships no Zone.js and declares no
  redundant change-detection config. State that touches the template lives in signals.
- **Signals** — theme state is a `signal` in the root component; behaviours initialise in
  `afterNextRender` so they only run in the browser, after hydration.
- **Built-in control flow** — repeated content (projects, skills, social links) is
  data-driven and rendered with `@for` (with `track`), `@switch` and `@if`.
  There is no `*ngIf`/`*ngFor`/`*ngSwitch`, no `CommonModule`, and no NgModules.
- **Standalone components** — every section is a standalone component; no `@Input`/`@Output`
  decorators, no constructor dependency injection (`inject()` instead), no
  `ChangeDetectorRef`.
- **SCSS** — component styles are SCSS (schematics default), and the global design system
  (colours, spacing, typography) is expressed as CSS custom properties so the light/dark
  themes switch by flipping `data-theme` on `<html>`.
- Stable Angular 22 features only — no experimental APIs.

## Architecture

```mermaid
flowchart TB
  Content["Typed portfolio data + section templates"] --> Angular["Angular 22 · static prerender"]
  Theme["SCSS design tokens · SVG artwork"] --> Angular
  Assets["Resume PDF · writing HTML · public assets"] --> Build["Static browser build"]
  Angular --> Build
  CI["GitHub Actions · Node 22 + 24 · tests + smoke"] --> Build
  Build --> Pages["Cloudflare Pages · canonical"]
  Build --> Mirror["Vercel · mirror and previews"]
  Pages --> HTML["Prerendered HTML · available without JS"]
  HTML --> Hydrate["Client hydration · signals + browser behaviours"]
  Hydrate --> Local["Local theme preference"]
```

The build has no runtime API, external database or auth dependency. Writing and resume assets remain available without JavaScript; hydration adds theme, animation, and journey navigation.


The page is composed of eight section components, rendered eagerly in order by the root
`App` component:

```
Hero → What I work on → Selected work → Writing and open source → Skills → Resume → Experience → Contact

The Projects section includes a keyboard-accessible jump index generated from the same project data as its cards. It links directly to the existing project anchors without hiding other projects or requiring JavaScript to navigate.
```

- **`src/app/app.ts` / `app.html`** — app shell: journey rail, theme toggle (signal-based,
  persisted to `localStorage`, follows OS preference, aligns the browser theme-color
  and syncs across tabs, including clearing the saved preference), and composition
  of the eight sections. `initPortfolioBehaviours()` is called from `afterNextRender`.
- **`src/app/sections/`** — one standalone component per section (`hero`, `about`,
  `experience`, `resume`, `skills`, `projects`, `learning`, `closing`), each with its own
  template. Bespoke sections (hero, about, experience, resume) keep hand-written markup;
  list-like sections (skills, projects, learning, closing/social) render from data.
- **`src/app/portfolio-data.ts`** — typed content data: projects, skill columns/cells,
  social links, float items and learning cards. Project/skill SVG artwork is selected with
  `@switch` in the templates, so each project keeps its own themed illustration.
- **`src/app/portfolio-behaviours.ts`** — strictly typed imperative behaviours ported from
  the legacy site: canvas particles and hero/closing networks, journey line + rail scroll
  tracking, reveal-on-scroll, project SVG draw-line animation, skill/project/timeline
  interactions, and the resume modal. Content is visible by default and only hidden once
  JS arms the reveal system (`html.reveal-ready`), so a JS or hydration failure can never
  leave the page blank; `prefers-reduced-motion` is respected throughout.
- **`src/app/app.config.ts`** — browser providers: global error listeners and client
  hydration with incremental hydration.
- **`src/app/app.routes.server.ts`** — every route is prerendered
  (`RenderMode.Prerender`).
- **`src/styles.scss`** — global design system: CSS-variable tokens, layout, spacing scale
  and section styles shared by the components.

## Local development

Prerequisites: Node 22.22.3+ (22.x) or Node 24.15.0+ (24.x), and npm ≥ 10. Use `nvm install && nvm use` with `.nvmrc` for the pinned Node 24.24.0 development version. CI checks both minimum supported releases.

```bash
npm ci          # install exactly the locked dependencies
npm start       # dev server (ng serve) at http://localhost:4200
npm run build   # production build + prerender to dist/askar-portfolio/browser
npm run watch   # development build in watch mode
npm test -- --watch=false  # unit tests (Vitest)
npm run test:theme          # static theme bootstrap and writing regressions
```

Scripts are defined in `package.json`: `ng` (Angular CLI), `start`, `build`
(`ng build --configuration production`), `watch`, `test`, `test:theme` and
`smoke:deployment` (see Deployment).

## Prerendering and hydration

The build is fully static: `angular.json` sets `outputMode: "static"` with a server entry
(`src/main.server.ts`), so `npm run build` prerenders the page to HTML in
`dist/askar-portfolio/browser`. The browser then hydrates that HTML with incremental
hydration (`provideClientHydration(withIncrementalHydration())`).

Two details matter here:

- **No `<noscript>` inside hydrated components.** A `<noscript>` fallback inside the resume
  component rendered as elements during prerender but as a text node in the browser, which
  failed hydration (NG0500) and silently killed every scroll behaviour. The no-JS resume
  download remains a normal link when JavaScript or native dialog support is unavailable.
  Once the native-dialog controls are installed, View Resume is the sole visible
  section action in a compact title-and-button row, and Download remains inside the dialog. If opening fails, the direct
  link reappears and receives focus; animation failures are isolated
  from the resume and journey navigation, including the rail’s active section,
  accessible current-location marker and scroll progress.
- **Critical-CSS inlining is disabled** (`optimization.styles.inlineCritical: false`).
  Inlined critical CSS kept the hidden reveal state but dropped the visible rule, which
  could leave prerendered content invisible. The full stylesheet loads as a normal
  blocking link instead.

## Performance and layout decisions

- **Content-sized sections.** Sections no longer occupy more space than their content:
  the hero is capped at `clamp(480px, 78dvh, 680px)`, section padding uses a tightened
  scale (`--section-pad: clamp(44px, 6vh, 72px)`), and there is no trailing dead space or
  scrolling past the end of the content.
- **Prerender + incremental hydration** for fast first paint with full SEO/OG/JSON-LD in
  the served HTML.
- **Bundle budget** enforced in `angular.json`: initial bundle warns at 400 kB and errors
  at 600 kB (current build is roughly 353 kB raw / ~83 kB transfer, including the parity
  design-system CSS and behaviours); component styles warn at 6 kB / error at 12 kB.
- Output hashing for all bundles, font preconnect with `display=swap`, lazy resume iframe,
  and `prefers-reduced-motion` support.
- Sections render **eagerly** rather than behind `@defer` placeholders: the behaviours
  module queries reveal/draw elements once at init, so deferred sections would be absent
  and their scroll animations would never arm. This is a deliberate trade-off for
  animation parity (see Caveats).

## Engineering workflow

See [AGENTS.md](AGENTS.md) for contribution and verification guidance and
[SECURITY.md](SECURITY.md) for private vulnerability reporting. Use incremental
commits and normal merges after exact-head CI and review. The `Portfolio CI`
[workflow](.github/workflows/ci.yml) runs on pull requests and pushes to main, with
required-by-process jobs `build-and-test (22.22.3)` and `build-and-test (24.15.0)`
(install, build, Angular tests, theme tests, local deployment smoke). It pins actions,
does not persist checkout credentials, and cancels superseded PR runs only.
A non-blocking dependency advisory audit runs once per workflow; inspect and
triage its result rather than assuming that a successful build means no
advisories. Weekly routine Dependabot updates are limited to minor and patch
versions for npm and Actions; TypeScript is patch-only while Angular requires
the current TypeScript minor. Only the coupled Angular packages are grouped.
Other updates are proposed separately, subject to the existing PR limits.
Review security proposals independently and plan coordinated major upgrades
manually; the routine update restrictions do not exclude security updates.
Review and test each proposed update before a normal merge.
These repository files do not enable paid features or guarantee that remote
branch protection, private reporting or advisory alerts are configured.

## Deployment

Production's primary and canonical URL is https://askar-codes.pages.dev
(Cloudflare Pages). The Vercel URL https://askar-codes.vercel.app also serves the
same static portfolio independently; it is not configured to redirect visitors
to Cloudflare. Canonical URLs and the sitemap continue pointing to Cloudflare
to avoid competing SEO identities.

The previously configured exact-host HTTP 307 redirect has been removed from
`vercel.json`. Both hosts require a successful Git deployment for the latest
configuration to take effect; check the live endpoints using the smoke commands
below. No paid upgrade, domain change, or manual deployment is required.

Vercel configuration for the mirror and preview/deployment hosts:

- Framework preset: **Other** (`framework: null`): the Angular build is prerendered,
  with no client-side router.
- Routing: serve real files and directory index pages before applying the
  explicit `404.html` fallback with HTTP 404. The static preset alone was
  insufficient on the Vercel mirror. The fallback sets `Cache-Control: no-store`
  so a temporarily missing content-hashed asset is not cached for a year.
- Build command: `npm run build`
- Output directory: `dist/askar-portfolio/browser`
- Cache headers: year-long `immutable` caching **only** for content-hashed bundles
  (`main-*.js`, `chunk-*.js`, `styles-*.css`, `polyfills-*.js`). Unhashed files such as
  the writing section's `style.css` are intentionally excluded so they can never be
  served stale for a year.
- Security headers on all routes: `X-Content-Type-Options: nosniff` and
  `Referrer-Policy: strict-origin-when-cross-origin`.

Existing automatic Cloudflare and Vercel Git integrations normally build from
`main` (Vercel also builds previews), subject to provider limits.
Cloudflare and the Vercel mirror/preview/deployment routes serve the copied
`public/404.html` for unknown paths rather than falling back to Angular home. See
[Cloudflare Pages serving behavior](https://developers.cloudflare.com/pages/configuration/serving-pages/)
and [Vercel custom 404 pages](https://vercel.com/docs/routing/custom-404-pages).
The canonical URLs still point to Cloudflare Pages.

After deployment, run the strict read-only HTTP smoke checks against both independent hosts.

```bash
npm run smoke:deployment
# Check an accessible static preview or the canonical host independently:
npm run smoke:deployment -- https://askar-codes.pages.dev
```

The public canonical host has a Google Search Console ownership meta tag in the initial HTML.
Submit [the production sitemap](https://askar-codes.pages.dev/sitemap.xml) after ownership verification; indexing is determined by search engines.

The checks verify every sitemap path, canonical URLs, resume, local JS/CSS
bundles and missing page/article/asset responses. For a local build artifact
check, run `npm run build && npm run smoke:deployment -- --local`. The local
fixture serves existing files and the static 404 on loopback and asserts the
absence of redirect rules while preserving static-file routing, headers and 404s.
It cannot prove the platform routing engine's behavior. The live smoke rejects
any cross-origin redirect, verifies real HTTP 200 responses and 404s, and
confirms Cloudflare canonical metadata on each host.

### Optional responsive browser regression

After the production build, run the local-only browser check with Python Playwright
and Chromium installed:

```bash
python -m pip install playwright
python -m playwright install chromium
python scripts/check-responsive.py
```

Use `--browser /path/to/chromium` to supply an existing executable. It checks all
15 sitemap routes and a real local 404 at eight representative viewports from
320 to 1920 pixels, including short landscape, alternate light/dark themes and
reduced motion. It asserts the visible content boundaries (rather than relying
on clipped body overflow), chronological experience positioning, icon-chip
counts, modal open/download/close/focus and the direct PDF fallback without
JavaScript. Only the loopback build is requested; third-party resources are
blocked. This is an optional development check, not a production dependency.

## Writing section

`/writing/` is a static section (index plus 13 posts, mostly LangChain and
forward-deployed-engineering notes) that predates the Angular app and is kept as plain
HTML/CSS/JS under `writing/`:

- `writing/index.html` — writing home
- `writing/<slug>/index.html` — individual posts
- `writing/writing.css`, `writing/writing.js` — writing-specific styles/scripts; the
  writing pages also depend on the shared design tokens in `public/style.css`, which is
  served at `/style.css`

The whole `writing/` tree is copied into the build output (see Assets), so writing URLs
are unchanged by the migration. To add a post, create `writing/<slug>/index.html`
following an existing post's structure and link it from `writing/index.html`; also add the
URL to `public/sitemap.xml`.

## Assets

Static assets reach the build output through the `assets` configuration in `angular.json`:

| Source | Served at | Notes |
| --- | --- | --- |
| `public/**` | `/` | `404.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `style.css` |
| `og-image.png` (repo root) | `/og-image.png` | Open Graph / social preview image |
| `Mohamed Askar.pdf` (repo root) | `/Mohamed%20Askar.pdf` | Resume download + modal viewer |
| `writing/**` | `/writing/**` | Writing home, posts, `writing.css`, `writing.js` |

The OG image is generated from `scripts/og-image.svg` (1200×630; use Inkscape with Cormorant Garamond and Inter installed), and the image, resume PDF and writing tree intentionally remain at their original locations
and are copied into `dist/askar-portfolio/browser` at build time, preserving the binaries
exactly and keeping every existing URL working. No manual file moves are needed at merge
time. If they are ever moved into `public/`, remove the corresponding root entries from
the `assets` array in `angular.json`.

## Updating content

- **Projects, skills, social links, learning cards** — edit the typed arrays in
  `src/app/portfolio-data.ts`. The compact list of selected upstream contributions links to the verified PR, issue, or official contributor record and lives in `src/app/open-source-data.ts`. Verified merged authored PRs appear first, with local official project/organization icons where available ([asset sources](docs/open-source-icons.md)). A new project also needs a themed SVG case in the
  `@switch` in `src/app/sections/projects.html` (and a corresponding local glyph in
  `SKILL_ICONS`), matching the existing illustration style.
- **Hero, about, experience, resume copy** — edit the templates in
  `src/app/sections/` (`hero.html`, `about.html`, `experience.html`, `resume.html`).
- **Headline, meta, SEO/OG/JSON-LD** — `src/index.html`.
- **Colours, spacing, typography** — CSS-variable tokens at the top of `src/styles.scss`.
- **Scroll/animation behaviour** — `src/app/portfolio-behaviours.ts`.
- **Resume PDF** — replace `Mohamed Askar.pdf` at the repo root (keep the filename).
- **Writing posts** — see the Writing section above.

Current content conventions: the profile states 5+ years of software engineering experience beginning in September 2021, not 5+ years specifically in applied AI. The headline is “AI Engineer · Applied AI & Product Engineering”. The focus areas cover applied AI, data and retrieval, full-stack products, and reliability. Projects lead with AIToolbox, followed by AI products and knowledge systems (AIToolbox → Lector → Ozzlo → Proof-of-Fit → Lumina → Auvrez → RoleMentor AI → Sigil → LTReee), while keeping every existing anchor. Skills cover model integration, data, languages, product engineering and delivery; experience presents the actual Zappyworks → Agilysys roles in a chronological horizontal timeline on wide displays and a stacked timeline on narrow displays. The
AIToolbox card links to the live site at devtoolbox-hub.pages.dev and describes the
static browser utilities separately from the local MCP server, including the opt-in Social operations. The Sigil card reflects
its thirteen cards, links directly to the canonical Cloudflare host, and distinguishes the hosted browser studio from optional rendering workflows. Auvrez and Proof-of-Fit keep their local pilot scope in a muted footer note line on each card, after what the project does. Internal illustration IDs stay unchanged.

## Project structure

```
.
├── angular.json            # build/serve/test config, assets, budgets
├── vercel.json             # Vercel framework, build, output, cache/security headers
├── package.json            # scripts, Angular 22 deps, Node/npm engines
├── .nvmrc                  # Node 24.24.0
├── og-image.png            # social preview image (copied to output root)
├── Mohamed Askar.pdf       # resume (copied to output root)
├── public/
│   ├── 404.html             # static not-found page for both hosts
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── style.css           # shared tokens used by the writing pages
├── scripts/
│   ├── smoke-deployment.mjs # local fixture or live HTTP verification
│   └── theme.test.mjs       # prepaint and writing theme regression tests
├── writing/                # static writing section (index + 13 posts)
│   ├── index.html
│   ├── writing.css
│   ├── writing.js
│   └── <slug>/index.html
└── src/
    ├── index.html          # document shell, meta/SEO/OG/JSON-LD
    ├── main.ts             # browser bootstrap
    ├── main.server.ts      # prerender bootstrap
    ├── styles.scss         # global design system (CSS-variable tokens)
    └── app/
        ├── app.ts / app.html        # shell: rail, theme toggle, sections
        ├── app.config.ts            # hydration providers
        ├── app.config.server.ts     # server providers
        ├── app.routes.server.ts     # prerender all routes
        ├── app.spec.ts              # app shell and project-content tests
        ├── theme.spec.ts            # runtime theme synchronization tests
        ├── portfolio-data.ts        # typed projects/skills/social/learning data
        ├── portfolio-behaviours.ts  # scroll/canvas/animation behaviours
        └── sections/                # hero, about, experience, resume,
                                     # skills, projects, learning, closing
```

## Migration history

The portfolio was originally a static site — a single ~141 KB `index.html` plus
`style.css`/`script.js` — deployed on Vercel. In December 2026 it was migrated to
Angular 22 on the `feat/angular-22-migration` branch, as a series of logical commits
(scaffold → data → design tokens/SCSS → section components → behaviours → SEO/prerender →
Vercel config → legacy cleanup), with the goals of:

- fixing oversized sections, unused space and scrolling past the content;
- keeping exact content, styling, project SVG animations, social links and writing
  formatting parity with the static site;
- showcasing current Angular (zoneless, OnPush by default, signals, built-in control
  flow, SCSS, prerendering) without regressing performance or SEO.

Notable migration fixes along the way: restoring the writing pages' shared stylesheet,
moving the favicon into `public/`, disabling critical-CSS inlining that hid reveal
content, removing a `<noscript>` element that broke hydration (and with it all scroll
behaviours), making project SVG draw-in animations trigger deterministically on scroll,
restricting immutable cache headers to hashed bundles, and removing `@ts-nocheck` plus
unused dependencies (`@angular/forms`, `@angular/router`, `express`).

## Caveats

- **`@defer` is deliberately not used** for below-fold sections, because the behaviours
  module queries animation targets once at init; deferred content would miss its scroll
  animations. Sections are eager, with prerendering keeping first paint fast.
- **Binary/legacy assets live outside `public/`** (`og-image.png`, `Mohamed Askar.pdf`,
  `writing/`) and are copied via `angular.json` assets config; keep those entries in sync
  if files move.
- The behaviours module is imperative DOM code ported from the static site (strictly
  typed, but not idiomatic Angular); new interactions should prefer signals/components
  where practical.
- Preview deployments are deployment-protected; visual checks of animations, the journey
  rail and the resume modal are done on the Vercel preview before merging.
