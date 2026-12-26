import { afterNextRender, Component, DestroyRef, DOCUMENT, inject, InjectionToken, signal } from '@angular/core';
import { Hero } from './sections/hero';
import { About } from './sections/about';
import { Experience } from './sections/experience';
import { Resume } from './sections/resume';
import { Skills } from './sections/skills';
import { Projects } from './sections/projects';
import { Learning } from './sections/learning';
import { Closing } from './sections/closing';
import { initPortfolioBehaviours } from './portfolio-behaviours';

// Keep browser-only animation initialization replaceable in shell/theme unit
// tests, whose DOM fixture lacks actual SVG geometry APIs.
export const PORTFOLIO_BEHAVIOURS = new InjectionToken<() => void>('Portfolio browser behaviours', {
  providedIn: 'root',
  factory: () => initPortfolioBehaviours,
});

@Component({
  selector: 'app-root',
  imports: [Hero, About, Experience, Resume, Skills, Projects, Learning, Closing],
  templateUrl: './app.html',
})
export class App {
  private readonly doc = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly initializeBehaviours = inject(PORTFOLIO_BEHAVIOURS);
  protected readonly dark = signal(false);

  constructor() {
    this.dark.set(this.doc.documentElement.getAttribute('data-theme') === 'dark');
    afterNextRender(() => {
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      const syncTheme = () => {
        const saved = this.getSavedTheme();
        this.applyTheme(saved === null ? media.matches : saved === 'dark');
      };
      const onStorage = (e: StorageEvent) => {
        // clear() sets key to null; consult the actual current local preference
        // rather than relying on a potentially stale event value.
        if (e.key === 'color-scheme' || e.key === null) syncTheme();
      };
      syncTheme();
      media.addEventListener('change', syncTheme);
      window.addEventListener('storage', onStorage);
      this.destroyRef.onDestroy(() => {
        media.removeEventListener('change', syncTheme);
        window.removeEventListener('storage', onStorage);
      });
      this.initializeBehaviours();
    });
  }

  private getSavedTheme(): 'dark' | 'light' | null {
    try {
      const saved = localStorage.getItem('color-scheme');
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch {
      return null;
    }
  }

  private applyTheme(dark: boolean): void {
    this.dark.set(dark);
    this.doc.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    const themeColor = this.doc.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', dark ? '#141210' : '#F7F5F0');
  }

  protected toggleTheme(): void {
    const next = !this.dark();
    const theme = next ? 'dark' : 'light';
    try {
      const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      if (theme === system) localStorage.removeItem('color-scheme');
      else localStorage.setItem('color-scheme', theme);
    } catch { /* storage unavailable */ }
    this.applyTheme(next);
  }
}
