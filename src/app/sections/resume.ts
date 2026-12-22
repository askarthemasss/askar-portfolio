import { Component, signal } from '@angular/core';
@Component({selector:'app-resume',template:`
<section id="resume"><h2>the document behind the work</h2>
<p>Everything on this page, condensed into one sheet.</p>
<button type="button" (click)="toggle()" [attr.aria-expanded]="open()">View Resume ↗</button>
<a href="Mohamed%20Askar.pdf" download="Mohamed_Askar_Resume.pdf">Download the resume (PDF)</a>
@if(open()){<div class="frame"><iframe title="Mohamed Askar Resume" src="Mohamed%20Askar.pdf" loading="lazy"></iframe></div>}
</section>`,styles:[`button{background:var(--ink);color:var(--bg);border:0;border-radius:999px;padding:.6rem 1.2rem;cursor:pointer;margin-right:1rem;font:inherit}.frame{margin-top:1rem;aspect-ratio:1/1.3;max-height:80svh}iframe{width:100%;height:100%;border:1px solid var(--line);border-radius:1rem}`]})
export class Resume { protected readonly open = signal(false); protected toggle(): void { this.open.update(v=>!v); } }
