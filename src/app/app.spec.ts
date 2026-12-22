import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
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
});
