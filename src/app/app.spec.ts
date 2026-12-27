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
    expect(compiled.querySelector('#resume-open-btn')).toBeTruthy();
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

  it('showcases Auvrez with a local-only scope, source link, and dedicated illustration', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const card = compiled.querySelector('#project-auvrez');
    expect(card?.querySelector('h3')?.textContent).toBe('Auvrez');
    expect(card?.textContent).toContain('independent readback');
    expect(card?.textContent).toContain('local pilot, not a hosted service');
    expect(card?.querySelector('a')?.getAttribute('href')).toBe('https://github.com/askarthemasss/auvrez');
    expect(card?.querySelector('svg.project-illu')).toBeTruthy();
    expect(compiled.querySelector('nav[aria-label="Jump to project"] a[href="#project-auvrez"]')?.textContent).toBe('Auvrez');
  });
  it('showcases Proof-of-Fit’s verified local AI capabilities with its public source and illustration', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const card = compiled.querySelector('#project-proof-of-fit');
    expect(card?.querySelector('h3')?.textContent).toBe('Proof-of-Fit');
    expect(card?.textContent).toContain('local hybrid search and reranking');
    expect(card?.textContent).toContain('approval-bound scripted MCP tools');
    expect(card?.textContent).toContain('tenant-scoped vector memory');
    expect(card?.textContent).toContain('not a hosted service or a live LLM evaluator');
    expect(card?.querySelector('a')?.getAttribute('href')).toBe('https://github.com/askarthemasss/proof-of-fit');
    expect(card?.querySelector('svg.project-illu')).toBeTruthy();
    expect(compiled.querySelector('nav[aria-label="Jump to project"] a[href="#project-proof-of-fit"]')?.textContent).toBe('Proof-of-Fit');
  });
});
