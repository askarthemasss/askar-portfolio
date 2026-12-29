import { TestBed } from '@angular/core/testing';
import { App, PORTFOLIO_BEHAVIOURS } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: PORTFOLIO_BEHAVIOURS, useValue: () => {} }],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('mohamed askar');
  });

  it('should not render <noscript> inside the hydrated app (NG0500)', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    // <noscript> contents are elements during prerender but a text node in
    // the browser, which breaks hydration and kills every behaviour
    // (project SVG draw-in, journey line, resume modal).
    expect(compiled.querySelector('noscript')).toBeNull();
    expect(compiled.querySelector('.resume-section__fallback-link')).toBeTruthy();
    expect(compiled.querySelector('#resume .resume-section__row #resume-open-btn')).toBeTruthy();
    expect(compiled.querySelector('#resume .resume-section__row #resume-title')?.textContent).toBe('Resume');
    expect(compiled.querySelectorAll('#resume-modal a[download]').length).toBe(1);
    expect(compiled.querySelector('#resume-modal a[download]')?.getAttribute('href')).toBe(
      compiled.querySelector('.resume-section__fallback-link')?.getAttribute('href'),
    );
  });
  it('should keep journey targets programmatically focusable without adding tab stops', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const links = compiled.querySelectorAll<HTMLAnchorElement>('.journey-rail a[href^="#"]');
    expect(links.length).toBe(8);
    for (const link of links) {
      const target = compiled.querySelector(link.getAttribute('href')!);
      expect(target?.getAttribute('tabindex')).toBe('-1');
    }
  });
  it('renders one focusable project jump target for every project card', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const links = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Jump to project"] a'));
    const cards = Array.from(compiled.querySelectorAll('.project-card'));
    expect(links.length).toBe(cards.length);
    expect(new Set(links.map(link => link.getAttribute('href'))).size).toBe(cards.length);
    for (const link of links) {
      const target = compiled.querySelector(link.getAttribute('href')!);
      expect(target?.getAttribute('tabindex')).toBe('-1');
      expect(target?.querySelector('h3')?.textContent).toBe(link.textContent);
      expect(target?.querySelector('h3')?.id).toBe(target?.getAttribute('aria-labelledby'));
    }
  });

  it('renders the current project branding and avoids unsupported hosting claims', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = Array.from(compiled.querySelectorAll('.project-card'));
    const toolbox = cards.find(card => card.querySelector('.project-card__title')?.textContent === 'AIToolbox');
    const sigil = cards.find(card => card.querySelector('.project-card__title')?.textContent === 'Sigil');
    expect(toolbox?.textContent).toContain('37 callable local deterministic MCP operations');
    expect(toolbox?.textContent).toContain('four opt-in Social MCP operations');
    expect(toolbox?.textContent).toContain('129 browser utilities');
    expect(toolbox?.textContent).not.toContain('nothing leaves the browser');
    expect(sigil?.textContent).toContain('Thirteen living GitHub profile cards');
    expect(sigil?.textContent).toContain('optional render Worker');
    expect(sigil?.querySelector('a')?.getAttribute('href')).toBe('https://sigil-cvt.pages.dev');
    expect(compiled.textContent).not.toContain('DevToolbox');
    expect(compiled.textContent).not.toContain('never-error edge caching');
  });

  it('showcases Auvrez with a local-only footer note, source link, and dedicated illustration', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const card = compiled.querySelector('#project-auvrez');
    expect(card?.querySelector('h3')?.textContent).toBe('Auvrez');
    expect(card?.querySelector('.project-card__description')?.textContent).toContain('independent readback');
    expect(card?.querySelector('.project-card__description')?.textContent).not.toContain('not a hosted service');
    expect(card?.querySelector('.project-card__note')?.textContent).toBe('Local pilot, not a hosted service.');
    expect(card?.querySelector('a')?.getAttribute('href')).toBe('https://github.com/askarthemasss/auvrez');
    expect(card?.querySelector('svg.project-illu')).toBeTruthy();
    expect(compiled.querySelector('nav[aria-label="Jump to project"] a[href="#project-auvrez"]')?.textContent).toBe('Auvrez');
  });

  it('showcases Proof-of-Fit’s verified local AI capabilities with a muted pilot footer note', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const card = compiled.querySelector('#project-proof-of-fit');
    expect(card?.querySelector('h3')?.textContent).toBe('Proof-of-Fit');
    expect(card?.querySelector('.project-card__description')?.textContent).toContain('local hybrid search and reranking');
    expect(card?.querySelector('.project-card__description')?.textContent).toContain('approval-bound scripted MCP tools');
    expect(card?.querySelector('.project-card__description')?.textContent).toContain('tenant-scoped vector memory');
    expect(card?.querySelector('.project-card__description')?.textContent).not.toContain('not a hosted service');
    expect(card?.querySelector('.project-card__note')?.textContent).toContain('not a hosted service or a live LLM evaluator');
    expect(card?.querySelector('a')?.getAttribute('href')).toBe('https://github.com/askarthemasss/proof-of-fit');
    expect(card?.querySelector('svg.project-illu')).toBeTruthy();
    expect(compiled.querySelector('nav[aria-label="Jump to project"] a[href="#project-proof-of-fit"]')?.textContent).toBe('Proof-of-Fit');
  });

  it('prioritizes AI products while keeping all nine truthful project scope labels', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = Array.from(compiled.querySelectorAll<HTMLElement>('.project-card'));
    expect(cards.map(card => card.id)).toEqual([
      'project-devtoolbox', 'project-lector', 'project-ozzlo', 'project-proof-of-fit', 'project-lumina',
      'project-auvrez', 'project-rolementor', 'project-sigil', 'project-ltreee',
    ]);
    expect(compiled.querySelector('nav[aria-label="Jump to project"] a')?.getAttribute('href')).toBe('#project-devtoolbox');
    const scope = (id: string) => compiled.querySelector('#project-' + id + ' .project-card__status')?.textContent?.trim();
    for (const id of ['ozzlo', 'lector']) {
      expect(scope(id)).toBe('Private preview');
      expect(compiled.querySelector('#project-' + id + ' .project-card__action')).toBeNull();
    }
    for (const id of ['auvrez', 'proof-of-fit', 'lumina']) {
      expect(scope(id)).toBe('Local · open source');
    }
    for (const id of ['rolementor', 'devtoolbox', 'sigil', 'ltreee']) {
      expect(scope(id)).toBe('Live website');
    }
    for (const card of cards) {
      expect(card.querySelector('svg.project-illu')).toBeTruthy();
      expect(card.querySelector('.project-card__description')?.textContent).not.toMatch(/(?:Source at|Live at|Live product at)\s*$/);
      const action = card.querySelector<HTMLAnchorElement>('.project-card__action');
      if (action) {
        expect(action.href).toMatch(/^https:\/\//);
        expect(action.getAttribute('aria-label')).toContain(card.querySelector('h3')?.textContent);
        expect(action.getAttribute('rel')).toContain('noopener');
      }
    }
  });

  it('orders sections and rail links for broad AI engineering positioning and removes misleading copy', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const sections = Array.from(compiled.querySelectorAll<HTMLElement>('main section'));
    expect(sections.map(section => section.id)).toEqual([
      'hero', 'about', 'projects', 'learning', 'skills', 'resume', 'experience', 'closing',
    ]);
    const railSections = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('.journey-rail a'))
      .map(link => link.getAttribute('data-section'));
    expect(railSections).toEqual(sections.map(section => section.id));

    expect(compiled.querySelector('.hero__eyebrow')?.textContent).toBe('AI Engineer · Applied AI & Product Engineering');
    expect(compiled.querySelector('.hero__tagline')?.textContent).toBe('Building useful AI systems, end to end');
    expect(compiled.querySelector('.hero__reflection')?.textContent).toBe(
      'I build AI-powered software that turns models and data into practical products. My work spans language and multimodal models, retrieval, application development, and dependable deployment, with a focus on solving real problems.',
    );
    const heroEl = compiled.querySelector('#hero');
    const heroContent = (
      (heroEl?.textContent ?? '') + ' ' +
      Array.from(heroEl?.querySelectorAll('[title],[data-id]') ?? [])
        .map(el => `${el.getAttribute('title') ?? ''} ${el.getAttribute('data-id') ?? ''}`)
        .join(' ')
    ).toLowerCase();
    for (const excluded of ['agilysys', 'hospitality', 'angular', 'frontend', 'five years', '5+ years', 'years of experience']) {
      expect(heroContent).not.toContain(excluded);
    }
    // The hero should not repeat actions already offered by the journey
    // navigation and dedicated resume section.
    expect(heroEl?.querySelector('.hero__actions')).toBeNull();
    expect(heroEl?.querySelector('a[href="#projects"], a[download]')).toBeNull();
    expect(compiled.querySelector('.journey-rail a[href="#projects"]')).toBeTruthy();
    expect(compiled.querySelector('.resume-section__fallback-link')?.getAttribute('href')).toBe('Mohamed%20Askar.pdf');

    expect(Array.from(compiled.querySelectorAll('.focus-card__title')).map(el => el.textContent?.trim())).toEqual([
      'Applied AI & model integration', 'Data, search & retrieval', 'Full-stack product engineering', 'Reliable AI systems & delivery',
    ]);
    expect(compiled.querySelector('.about__intro')?.textContent).toContain('5+ years of software engineering experience, beginning in 2021');
    expect(compiled.textContent).not.toMatch(/4\.5\+?\s+years/);
    expect(compiled.querySelector('#learning-title')?.textContent?.trim()).toBe('Writing & open source');
    const writingLinks = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('.writing-link'));
    expect(writingLinks.map(link => link.getAttribute('href'))).toEqual([
      'writing/',
      'https://x.com/askarthemass/status/2114937635479142589',
      'https://x.com/askarthemass/status/2112794019365261591',
      'https://www.youtube.com/@askarcodes/playlists',
    ]);
    expect(writingLinks.every(link => link.querySelector('svg[aria-hidden="true"]'))).toBe(true);
    expect(compiled.querySelectorAll('main a[href="https://devtoolbox-hub.pages.dev"]').length).toBe(1);
    for (const link of writingLinks.slice(1)) expect(link.rel).toContain('noopener');
    const writingText = compiled.querySelector('#learning')?.textContent?.toLowerCase() ?? '';
    expect(writingText).not.toContain('in public');
    expect(writingText).not.toContain('free');
    expect(writingText).not.toMatch(/lesson\s*\d+/);
    expect(Array.from(compiled.querySelectorAll('.skill-group h3')).map(el => el.textContent?.trim())).toEqual([
      'Applied AI and models', 'Data and backend', 'Languages', 'Product engineering', 'Reliability and delivery',
    ]);
    const repositoryLinks = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('.open-source__link'));
    expect(repositoryLinks.length).toBe(19);
    expect(repositoryLinks.slice(0, 11).map(link => link.querySelector('.open-source__project')?.textContent)).toEqual([
      'Angular', 'Neo', 'Stoobly Agent', 'typescript-bridge', 'StockLlama', 'Distill', 'DevStarter', 'Tailwind RTL Lint', 'Chunk Reload', 'Oopsdex', 'ErrLens',
    ]);
    expect(new Set(repositoryLinks.map(link => link.href)).size).toBe(repositoryLinks.length);
    const byProject = (project: string) => repositoryLinks.find(link => link.querySelector('.open-source__project')?.textContent === project);
    expect(byProject('Angular')?.getAttribute('href')).toBe('https://github.com/angular/angular/pull/72729');
    expect(byProject('DevStarter')?.getAttribute('href')).toBe('https://github.com/Marto69123/devstarter-check/pull/8');
    expect(byProject('Chunk Reload')?.getAttribute('href')).toBe('https://github.com/jeeem/chunk-reload/pull/246');
    expect(byProject('Oopsdex')?.getAttribute('href')).toBe('https://github.com/ultradevx/oopsdex/pull/1289');
    expect(byProject('Neo')?.getAttribute('href')).toBe('https://neomjs.com/badges/askarthemasss-59427434/');
    expect(byProject('NG-ZORRO')?.getAttribute('href')).toBe('https://github.com/NG-ZORRO/ng-zorro-antd/pull/10122');
    expect(byProject('Marked')?.getAttribute('href')).toBe('https://github.com/markedjs/marked/issues/4579');
    expect(byProject('Apache Magpie')?.getAttribute('href')).toBe('https://github.com/apache/magpie/issues/3479');
    expect(compiled.querySelector('.open-source__status, .open-source__resolution')).toBeNull();
    for (const link of repositoryLinks) {
      if (link !== byProject('Neo')) expect(link.href).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+\/(pull|issues)\/\d+$/);
      expect(link.rel).toContain('noopener');
      const icon = link.querySelector<HTMLImageElement>('img.open-source__icon');
      expect(icon ?? link.querySelector('svg[aria-hidden="true"]')).toBeTruthy();
      if (icon) {
        expect(icon.getAttribute('src')).toMatch(/^\/oss-icons\/[a-z-]+\.png$/);
        expect(icon.alt).toBe('');
        expect(icon.getAttribute('aria-hidden')).toBe('true');
      }
      expect(link.textContent?.trim()).not.toBe('');
    }
    expect(compiled.querySelectorAll('img.open-source__icon').length).toBe(13);
    expect(byProject('Neo')?.querySelector('img')?.getAttribute('src')).toBe('/oss-icons/neo.png');
    expect(byProject('Oopsdex')?.querySelector('img')?.getAttribute('src')).toBe('/oss-icons/oopsdex.png');
    expect(byProject('Chunk Reload')?.querySelector('svg')).toBeTruthy();
    const skillChips = Array.from(compiled.querySelectorAll('.skill-group__item'));
    expect(skillChips.length).toBe(42);
    expect(skillChips.every(chip => chip.querySelector('.skill-group__icon[aria-hidden="true"] path')?.getAttribute('d'))).toBe(true);
    expect(new Set(skillChips.map(chip => chip.querySelector('span')?.textContent)).size).toBe(42);
    const skillsText = compiled.querySelector('#skills')?.textContent ?? '';
    for (const capability of ['LLM APIs', 'Multimodal AI', 'RAG', 'PostgreSQL', 'Angular', 'GitHub Actions', 'Guardrails']) {
      expect(skillsText).toContain(capability);
    }
    expect(Array.from(compiled.querySelectorAll('.timeline__node')).map(node => node.id)).toEqual([
      'exp-zappyworks', 'exp-agilysys',
    ]);
    expect(compiled.querySelector('#exp-agilysys .exp-award-pill a')?.getAttribute('href')).toContain('credly.com/badges/');
    expect(compiled.querySelector('#exp-zappyworks .timeline__details')?.textContent).toContain('1.5 years');
    expect(compiled.querySelector('#closing')?.textContent).toContain('askar · chennai');
    for (const id of ['contact-x', 'contact-youtube', 'contact-github', 'contact-email']) {
      expect(compiled.querySelector('#' + id)).toBeTruthy();
    }

    const text = compiled.textContent?.toLowerCase() ?? '';
    expect(text).not.toContain('senior frontend developer');
    expect(text).not.toContain('in public');
    expect(text).not.toContain('free lessons');
    expect(text).not.toMatch(/lesson\s*\d+/);
    expect(text).not.toContain('learning .net');
    expect(text).not.toContain('.net core');
    expect(text).not.toContain('99.99% uptime');
  });
});
