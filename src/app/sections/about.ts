import { Component } from '@angular/core';
@Component({selector:'app-about',template:`
<section id="about"><h2>the person behind the commits</h2>
<p class="lead">Senior frontend software engineer with over <strong>5+ years of experience</strong> building mission-critical platforms in the <strong>hospitality domain</strong>. Grounded in deep Angular craft, now moving along the line toward <strong>Forward Deployed Engineering</strong>: turning messy customer operational reality into working, production-grade AI systems.</p>
<ul>
<li><strong>Enterprise Scale &amp; Migrations:</strong> Led a full legacy AngularJS to modern Angular platform rewrite for global hospitality systems; recognized with the <em>Super Squad Award</em>.</li>
<li><strong>The Forward Deployed Shift:</strong> Sitting at the boundary between model capabilities and real customer workflows, mastering data ingestion pipelines, and deploying reliable AI systems that survive production.</li>
<li><strong>Engineering Roots:</strong> Transitioned from a Mechatronics foundation (B.E. Mechatronics) into software systems, bringing a disciplined, mechanical, systems-first mindset to every line of code.</li>
<li><strong>Building in Public:</strong> Documenting the journey on <a href="https://x.com/askarthemass" target="_blank" rel="noopener">X</a> and <a href="https://www.youtube.com/@askarcodes" target="_blank" rel="noopener">YouTube</a>.</li>
</ul>
<p><span class="tag">5+ Years Enterprise</span><span class="tag">Hospitality Domain</span><span class="tag">Modern Angular</span><span class="tag">FDE &amp; Practical AI</span></p>
</section>`,styles:[`.lead{font-size:1.15rem;max-width:46rem}li{margin-bottom:.8rem}`]})
export class About {}
