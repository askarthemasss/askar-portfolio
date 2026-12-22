import { Component, computed, signal } from '@angular/core';
import { skillGroups } from '../data/portfolio.data';
@Component({selector:'app-skills',template:`
<section id="skills"><h2>tools I keep sharpening</h2>
<div class="grid">@for(group of groups(); track group.index){
 <article class="card"><p class="idx">{{group.index}}</p><h3>{{group.title}}</h3><p class="sub">{{group.subtitle}}</p>
 <ul>@for(skill of group.skills; track skill.name){<li><strong>{{skill.name}}</strong><br><span>{{skill.detail}}</span></li>}</ul></article>}
</div><p class="count">{{total()}} sharpened tools</p></section>`,
styles:[`.idx{color:var(--accent)}h3{font-size:1.6rem;margin:.2rem 0}.sub{color:var(--muted)}ul{list-style:none;padding:0}li{padding:.5rem 0;border-top:1px solid var(--line)}span{color:var(--muted);font-size:.92rem}.count{color:var(--muted)}`]})
export class Skills { protected readonly groups = signal(skillGroups); protected readonly total = computed(()=>this.groups().reduce((n,g)=>n+g.skills.length,0)); }
