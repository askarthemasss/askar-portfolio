import { Component, signal } from '@angular/core';
import { Hero } from './sections/hero';
import { About } from './sections/about';
import { Experience } from './sections/experience';
import { Resume } from './sections/resume';
import { Skills } from './sections/skills';
import { Projects } from './sections/projects';
import { Learning } from './sections/learning';
import { Closing } from './sections/closing';
import { ThemeToggle } from './sections/theme-toggle';
@Component({selector:'app-root',imports:[Hero,About,Experience,Resume,Skills,Projects,Learning,Closing,ThemeToggle],template:`
<a class="skip-link" href="#main">Skip to main content</a>
<a class="writing" href="writing/">writing →</a>
<app-theme-toggle/>
<nav class="rail" aria-label="Journey navigation"><ul>
@for(item of nav(); track item.id){<li><a [href]="'#'+item.id" [attr.aria-label]="item.label">{{item.index}}</a></li>}
</ul></nav>
<main id="main" tabindex="-1">
<app-hero/>
@defer(hydrate on viewport){<app-about/>}@placeholder{<section id="about" aria-hidden="true"></section>}
@defer(hydrate on viewport){<app-experience/>}@placeholder{<section id="experience" aria-hidden="true"></section>}
@defer(hydrate on viewport){<app-resume/>}@placeholder{<section id="resume" aria-hidden="true"></section>}
@defer(hydrate on viewport){<app-skills/>}@placeholder{<section id="skills" aria-hidden="true"></section>}
@defer(hydrate on viewport){<app-projects/>}@placeholder{<section id="projects" aria-hidden="true"></section>}
@defer(hydrate on viewport){<app-learning/>}@placeholder{<section id="learning" aria-hidden="true"></section>}
@defer(hydrate on viewport){<app-closing/>}@placeholder{<section id="closing" aria-hidden="true"></section>}
</main>`,styles:[`
.writing{position:fixed;top:1rem;left:1rem;z-index:5}
.rail{position:fixed;right:.6rem;top:50%;translate:0 -50%;z-index:4}.rail ul{list-style:none;margin:0;padding:0;display:grid;gap:.35rem}
.rail a{display:block;width:1.7rem;height:1.7rem;line-height:1.7rem;text-align:center;font-size:.68rem;border:1px solid var(--line);border-radius:50%;background:var(--card);text-decoration:none}
@media(max-width:760px){.rail{display:none}}`]})
export class App { protected readonly nav = signal([
 {id:'hero',index:'00',label:'Section 0: where the map begins'},{id:'about',index:'01',label:'Section 1: the person behind the commits'},
 {id:'experience',index:'02',label:'Section 2: places the line has passed through'},{id:'resume',index:'03',label:'Section 3: the document behind the work'},
 {id:'skills',index:'04',label:'Section 4: tools I keep sharpening'},{id:'projects',index:'05',label:'Section 5: things I have made or am making'},
 {id:'learning',index:'06',label:'Section 6: what the line is reaching toward'},{id:'closing',index:'07',label:'Section 7: still in motion'}] as const); }
