import { Component, input, signal } from '@angular/core';
import { articles, videos, type Article } from '../data/portfolio.data';
@Component({selector:'app-article-list',template:`
<ul>@for(item of items(); track item.href){<li><p class="meta">{{item.tag}} · {{item.platform}}</p>
<h4><a [href]="item.href" target="_blank" rel="noopener">{{item.title}}</a></h4><p>{{item.description}}</p>
<a [href]="item.href" target="_blank" rel="noopener">{{item.cta}}</a></li>}</ul>`,
styles:[`ul{list-style:none;padding:0}li{padding:1rem 0;border-top:1px solid var(--line)}h4{font-family:var(--serif);font-size:1.3rem;margin:.2rem 0}.meta{color:var(--accent);font-size:.82rem;margin:0}`]})
export class ArticleList { readonly items = input.required<readonly Article[]>(); }
@Component({selector:'app-learning',imports:[ArticleList],template:`
<section id="learning"><h2>what the line is reaching toward</h2>
<p>Documenting the path to Forward Deployed Engineering: systems dispatches, practical AI engineering lessons, and modern Angular internals.</p>
<div class="grid">
 <div><p class="kicker">01 · written dispatches</p><h3>articles &amp; threads</h3><app-article-list [items]="articles()"/>
 <p><a href="writing/">read the writing archive →</a> · <a href="https://x.com/askarthemass" target="_blank" rel="noopener">view all dispatches on X ↗</a></p></div>
 <div><p class="kicker">02 · visual breakdowns</p><h3>engineering shorts &amp; episodes</h3><app-article-list [items]="videos()"/>
 <p><a href="https://www.youtube.com/@askarcodes" target="_blank" rel="noopener">view all breakdowns &amp; shorts on YouTube ↗</a></p></div>
</div></section>`,styles:[`.kicker{color:var(--accent)}h3{font-size:1.6rem}`]})
export class Learning { protected readonly articles = signal(articles); protected readonly videos = signal(videos); }
