import { initPortfolioBehaviours } from './portfolio-behaviours';

describe('portfolio enhancement failure isolation', () => {
  let fixture: HTMLDivElement;
  let dialog: HTMLDialogElement;
  let openButton: HTMLButtonElement;
  let closeButton: HTMLButtonElement;
  let download: HTMLAnchorElement;
  let path: SVGPathElement;

  beforeEach(() => {
    fixture = document.createElement('div');
    fixture.innerHTML = `
      <svg class="journey-line"><path class="thread-path"/></svg>
      <nav><a class="rail-node is-active" href="#hero" data-section="hero" aria-current="location">Hero</a><a class="rail-node" href="#resume" data-section="resume">Resume</a><span class="journey-rail__progress"></span></nav>
      <section id="hero"></section>
      <section id="resume" tabindex="-1">
        <button class="journey-waypoint" aria-expanded="false">Waypoint</button>
        <button id="resume-open-btn" aria-expanded="false">View resume</button>
        <p class="resume-section__fallback"><a class="resume-section__fallback-link" href="Mohamed%20Askar.pdf" download>Download PDF</a></p>
      </section>
      <dialog id="resume-modal"><button id="resume-modal-close">Close</button><iframe id="resume-iframe"></iframe></dialog>`;
    document.body.append(fixture);
    dialog = fixture.querySelector('dialog')!;
    openButton = fixture.querySelector('#resume-open-btn')!;
    closeButton = fixture.querySelector('#resume-modal-close')!;
    download = fixture.querySelector('.resume-section__fallback-link')!;
    path = fixture.querySelector('path')!;
    // jsdom does not supply native dialog methods or SVG geometry.
    Object.defineProperties(dialog, {
      showModal: { configurable: true, value: () => dialog.setAttribute('open', '') },
      close: { configurable: true, value: () => {
        dialog.removeAttribute('open');
        dialog.dispatchEvent(new Event('close'));
      }},
    });
    vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener: () => {} }));
    // Exercise synchronous initialization without starting animation loops.
    vi.stubGlobal('requestAnimationFrame', vi.fn(() => 1));
    vi.useFakeTimers();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    fixture.remove();
    document.documentElement.classList.remove('resume-ready', 'reveal-ready');
    document.body.style.overflow = '';
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it.each(['missing', 'throwing'])('keeps essential controls usable with %s SVG geometry', mode => {
    Object.defineProperties(path, {
      getTotalLength: { value: () => 100 },
      getPointAtLength: { value: mode === 'throwing' ? () => { throw new Error('geometry unavailable'); } : undefined },
    });
    expect(() => initPortfolioBehaviours()).not.toThrow();
    expect(document.documentElement.classList.contains('resume-ready')).toBe(true);
    const link = fixture.querySelector<HTMLAnchorElement>('[data-section=resume]')!;
    link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    expect(document.activeElement).toBe(fixture.querySelector('#resume'));
    const waypoint = fixture.querySelector<HTMLButtonElement>('.journey-waypoint')!;
    waypoint.click();
    expect(waypoint.getAttribute('aria-expanded')).toBe('true');

    openButton.click();
    expect(dialog.open).toBe(true);
    expect(openButton.getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(closeButton);
    expect(fixture.querySelector('iframe')?.getAttribute('src')).toBe('Mohamed%20Askar.pdf');
    closeButton.click();
    expect(dialog.open).toBe(false);
    expect(openButton.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(openButton);
    expect(download.getAttribute('href')).toBe('Mohamed%20Askar.pdf');
  });

  it.each(['missing', 'throwing'])('tracks the current section with %s SVG geometry', mode => {
    Object.defineProperties(path, {
      getTotalLength: { value: () => 100 },
      getPointAtLength: { value: mode === 'throwing' ? () => { throw new Error('geometry unavailable'); } : undefined },
    });
    const hero = fixture.querySelector<HTMLElement>('#hero')!;
    const resume = fixture.querySelector<HTMLElement>('#resume')!;
    vi.spyOn(hero, 'getBoundingClientRect').mockReturnValue({ top: -1000, bottom: -200, height: 800 } as DOMRect);
    vi.spyOn(resume, 'getBoundingClientRect').mockReturnValue({ top: -200, bottom: 900, height: 1100 } as DOMRect);
    vi.stubGlobal('scrollY', 1000);
    vi.stubGlobal('innerHeight', 800);
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(1800);
    initPortfolioBehaviours();
    expect(fixture.querySelector('[data-section=resume]')?.getAttribute('aria-current')).toBe('location');
    expect(fixture.querySelector('[data-section=hero]')?.hasAttribute('aria-current')).toBe(false);
    expect(fixture.querySelector<HTMLElement>('.journey-rail__progress')?.style.height).toBe('100%');
  });

  it('does not enable the modal button when native dialog support is missing', () => {
    Object.defineProperty(dialog, 'showModal', { value: undefined });
    initPortfolioBehaviours();
    expect(document.documentElement.classList.contains('resume-ready')).toBe(false);
    expect(download.getAttribute('href')).toBe('Mohamed%20Askar.pdf');
  });

  it('returns focus to the direct download if opening the dialog fails', () => {
    Object.defineProperty(dialog, 'showModal', { value: () => { throw new Error('dialog failed'); } });
    initPortfolioBehaviours();
    openButton.click();
    expect(document.documentElement.classList.contains('resume-ready')).toBe(false);
    expect(document.activeElement).toBe(download);
    expect(dialog.open).toBe(false);
  });
});
