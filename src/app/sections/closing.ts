import { Component, signal } from '@angular/core';
import { contactLinks } from '../data/portfolio.data';
@Component({selector:'app-closing',template:`
<section id="closing"><h2 class="sr">Get in touch</h2>
<p class="big">still unfinished</p><p>askar · chennai</p><p>the work continues</p>
<p>If the work resonates, the line is open.</p>
<nav aria-label="Contact"><ul>@for(link of links(); track link.label){
 <li><a [href]="link.href" target="_blank" rel="noopener">{{link.label}}</a></li>}</ul></nav>
<p class="colophon">drawn from the inside · 2026</p></section>`,
styles:[`.sr{position:absolute;left:-9999px}.big{font-family:var(--serif);font-size:clamp(2.4rem,7vw,4.5rem);margin:0}ul{display:flex;flex-wrap:wrap;gap:1rem;list-style:none;padding:0}.colophon{color:var(--muted);margin-bottom:0}`]})
export class Closing { protected readonly links = signal(contactLinks); }
