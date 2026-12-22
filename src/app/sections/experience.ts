import { Component, signal } from '@angular/core';
interface Role{period:string;company:string;title:string;points:readonly string[]}
@Component({selector:'app-experience',template:`
<section id="experience"><h2>places the line has passed through</h2>
@for(role of roles(); track role.company){
 <article class="card role"><p class="period">{{role.period}}</p><h3>{{role.company}}</h3><p class="title">{{role.title}}</p>
 @for(point of role.points; track point){<p>{{point}}</p>}</article>}
 <div class="awards">
  <p>★ <strong>Super Squad Award</strong> · Cross-functional delivery &amp; milestones</p>
  <p>★ <strong>Team Player Award</strong> · Recognised for consistent collaboration, shared ownership and lifting cross-functional delivery</p>
  <p>★ <strong>Microsoft Pro Badge: GitHub Copilot</strong> · Proficient · <a href="https://www.credly.com/badges/b92b3514-aa52-4cfd-b99c-b06111af2147/linked_in?t=tnzcxl" target="_blank" rel="noopener">Credly</a></p>
 </div>
</section>`,styles:[`.role{margin-bottom:1rem}.period{color:var(--accent);margin:0}h3{font-size:1.8rem;margin:.2rem 0}.title{color:var(--muted);margin:0 0 .5rem}`]})
export class Experience { protected readonly roles = signal<readonly Role[]>([
 {period:'Apr 2023 - Present',company:'Agilysys',title:'Software Analyst',points:['Architecting enterprise frontend systems for international hospitality operations across multi-property environments. Spearheaded migration from legacy AngularJS to modern Angular (20+), authoring comprehensive Jest test suites and strict type contracts.','Integrated modern AI tooling (Copilot, Model Context Protocol) into frontend workflows to accelerate interface delivery.']},
 {period:'Sept 2021 - Apr 2023',company:'Zappyworks',title:'Intern → Member Technical Staff',points:['Constructed custom web applications and business logic across the Zoho ecosystem (Creator, CRM, Books). Built DOM-heavy JavaScript interfaces, constructed lead conversion pipelines, and automated financial workflows.','Engineered and consumed REST APIs to deliver unified procurement, purchase order, and ledger synchronization for enterprise clients.']},
]);}
