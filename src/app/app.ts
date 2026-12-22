import { afterNextRender, Component, DOCUMENT, inject, signal } from '@angular/core';
import { Hero } from './sections/hero';
import { About } from './sections/about';
import { Experience } from './sections/experience';
import { Resume } from './sections/resume';
import { Skills } from './sections/skills';
import { Projects } from './sections/projects';
import { Learning } from './sections/learning';
import { Closing } from './sections/closing';
import { initPortfolioBehaviours } from './portfolio-behaviours';

@Component({
  selector: 'app-root',
  imports: [Hero, About, Experience, Resume, Skills, Projects, Learning, Closing],
  templateUrl: './app.html',
})
export class App {
  private readonly doc = inject(DOCUMENT);
  protected readonly dark = signal(false);

  constructor() {
    this.dark.set(this.doc.documentElement.getAttribute('data-theme') === 'dark');
    afterNextRender(() => initPortfolioBehaviours());
  }

  protected toggleTheme(): void {
    const next = !this.dark();
    this.dark.set(next);
    const theme = next ? 'dark' : 'light';
    this.doc.documentElement.setAttribute('data-theme', theme);
    try {
      const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      if (theme === system) localStorage.removeItem('color-scheme');
      else localStorage.setItem('color-scheme', theme);
    } catch { /* storage unavailable */ }
    const themeColor = this.doc.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', next ? '#141210' : '#F7F5F0');
  }
}
