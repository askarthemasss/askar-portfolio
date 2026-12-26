import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { App, PORTFOLIO_BEHAVIOURS } from './app';


describe('App theme synchronization', () => {
  let meta: HTMLMetaElement;
  let systemDark: boolean;
  let media: EventTarget;

  beforeEach(async () => {
    systemDark = true;
    media = new EventTarget();
    vi.stubGlobal('matchMedia', () => ({
      get matches() { return systemDark; },
      addEventListener: media.addEventListener.bind(media),
      removeEventListener: media.removeEventListener.bind(media),
    }));
    localStorage.removeItem('color-scheme');
    document.documentElement.removeAttribute('data-theme');
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = '#F7F5F0';
    document.head.prepend(meta);
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: PORTFOLIO_BEHAVIOURS, useValue: () => {} }],
    }).compileComponents();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    localStorage.removeItem('color-scheme');
    document.documentElement.removeAttribute('data-theme');
    meta.remove();
    vi.unstubAllGlobals();
  });

  async function mount() {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    return fixture;
  }

  function expectTheme(theme: 'light' | 'dark') {
    expect(document.documentElement.getAttribute('data-theme')).toBe(theme);
    expect(meta.content).toBe(theme === 'dark' ? '#141210' : '#F7F5F0');
  }

  it('initializes the OS dark theme and browser theme-color', async () => {
    const fixture = await mount();
    expectTheme('dark');
    expect(fixture.nativeElement.querySelector('#theme-toggle').getAttribute('aria-label'))
      .toBe('Switch to day mode');
  });

  it('honors a saved override and resets to system on cross-tab removal or clear', async () => {
    localStorage.setItem('color-scheme', 'light');
    await mount();
    expectTheme('light');

    localStorage.removeItem('color-scheme');
    window.dispatchEvent(new StorageEvent('storage', { key: 'color-scheme' }));
    expectTheme('dark');

    localStorage.setItem('color-scheme', 'light');
    window.dispatchEvent(new StorageEvent('storage', { key: 'color-scheme', newValue: 'light' }));
    expectTheme('light');

    localStorage.clear();
    window.dispatchEvent(new StorageEvent('storage', { key: null }));
    expectTheme('dark');
  });

  it('follows system changes when storage has no valid override', async () => {
    localStorage.setItem('color-scheme', 'invalid');
    await mount();
    expectTheme('dark');
    systemDark = false;
    media.dispatchEvent(new Event('change'));
    expectTheme('light');
  });
});
