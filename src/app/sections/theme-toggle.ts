import { Component, DOCUMENT, inject, signal } from '@angular/core';
@Component({selector:'app-theme-toggle',template:`
<button type="button" (click)="toggle()" [attr.aria-label]="dark() ? 'Switch to light mode' : 'Switch to night mode'">
 {{dark() ? '☀ light mode' : '☾ night mode'}}</button>`,
styles:[`button{position:fixed;top:1rem;right:1rem;z-index:5;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:999px;padding:.45rem .9rem;cursor:pointer;font:inherit;font-size:.85rem}`]})
export class ThemeToggle {
 private readonly doc = inject(DOCUMENT);
 protected readonly dark = signal(false);
 constructor(){ this.dark.set(this.doc.documentElement.dataset?.['theme']==='dark'); }
 protected toggle(): void { const next = !this.dark(); this.dark.set(next);
   this.doc.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
   try{ localStorage.setItem('color-scheme', next ? 'dark' : 'light'); }catch{} }
}
