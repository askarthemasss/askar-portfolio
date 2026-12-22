import { Component, signal } from '@angular/core';
@Component({selector:'app-hero',template:`
<section id="hero" class="hero">
 <p class="kicker">Chennai · 13°N</p>
 <h1>mohamed askar</h1>
 <p class="tagline">senior frontend developer · ai engineer · forward deployed</p>
 <p class="reflection">I build interfaces that people live inside, and I am drawing the line toward the last mile: embedding with customers, owning real-world data pipelines, and turning customer reality into working AI systems.</p>
 <ul class="chips" aria-label="Craft">@for(chip of chips(); track chip){<li>{{chip}}</li>}</ul>
 <a href="#about">scroll to follow the line ↓</a>
</section>`,styles:[`
.hero{min-height:min(92svh,52rem);display:flex;flex-direction:column;justify-content:center;gap:1rem}
h1{font-size:clamp(3.2rem,10vw,7rem);margin:0}.tagline{font-size:clamp(1.05rem,2.5vw,1.4rem);color:var(--muted);margin:0}
.reflection{max-width:42rem;font-size:1.1rem}.kicker{color:var(--accent);letter-spacing:.15em;text-transform:uppercase;font-size:.8rem}
.chips{display:flex;flex-wrap:wrap;gap:.5rem;list-style:none;padding:0;margin:.5rem 0}.chips li{border:1px solid var(--line);border-radius:999px;padding:.25rem .8rem;font-size:.85rem}`]})
export class Hero { protected readonly chips = signal(['Angular','TypeScript','RxJS','MCP','Claude','Copilot','Hospitality','B2B SaaS'] as const); }
