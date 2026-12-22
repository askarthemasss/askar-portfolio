import { Component, input, signal } from '@angular/core';
import { projects, type Project } from '../data/portfolio.data';
@Component({selector:'app-project-motif',template:`
<svg viewBox="0 0 200 110" role="img" [attr.aria-label]="project().caption">
 @switch(project().motif){
  @case('film'){<rect x="20" y="20" width="160" height="60" rx="8"/><polygon points="90,35 120,50 90,65"/><line x1="20" y1="95" x2="180" y2="95"/>}
  @case('book'){<path d="M100 25 C80 12 45 15 30 22 V88 C45 81 80 78 100 90 C120 78 155 81 170 88 V22 C155 15 120 12 100 25 Z"/><path d="M55 55 Q70 40 85 55 T115 55 T145 55"/>}
  @case('mirror'){<circle cx="65" cy="55" r="30"/><circle cx="140" cy="55" r="30"/><line x1="95" y1="55" x2="110" y2="55"/>}
  @case('files'){<rect x="35" y="25" width="55" height="65" rx="6"/><circle cx="130" cy="50" r="26"/><line x1="148" y1="70" x2="172" y2="94"/>}
  @case('tools'){<rect x="25" y="25" width="45" height="28" rx="6"/><rect x="80" y="25" width="45" height="28" rx="6"/><rect x="135" y="25" width="45" height="28" rx="6"/><rect x="52" y="63" width="45" height="28" rx="6"/><rect x="108" y="63" width="45" height="28" rx="6"/>}
  @case('sigil'){<rect x="30" y="25" width="140" height="62" rx="10"/><polyline points="45,72 75,45 105,60 155,35"/>}
  @default{<circle cx="100" cy="55" r="34"/><circle cx="100" cy="55" r="6"/><line x1="100" y1="21" x2="100" y2="5"/><line x1="100" y1="105" x2="100" y2="89"/>}
 }
</svg>`,styles:[`svg{width:100%;height:auto;aspect-ratio:200/110}svg *{fill:none;stroke:var(--ink);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}`]})
export class ProjectMotif { readonly project = input.required<Project>(); }
@Component({selector:'app-projects',imports:[ProjectMotif],template:`
<section id="projects"><h2>things I have made or am making</h2>
<div class="grid">@for(project of items(); track project.id){
 <article class="card" [id]="'project-'+project.id"><app-project-motif [project]="project"/>
 <h3>{{project.name}}</h3><p>{{project.description}}</p><p class="caption"><em>{{project.caption}}</em></p>
 <p>@for(tag of project.tags; track tag){<span class="tag">{{tag}}</span>}</p>
 @if(project.href){<a [href]="project.href" target="_blank" rel="noopener">{{project.linkLabel}}</a>}
 </article>}</div></section>`,styles:[`h3{font-size:1.7rem;margin:.6rem 0 .3rem}.caption{color:var(--muted)}`]})
export class Projects { protected readonly items = signal(projects); }
