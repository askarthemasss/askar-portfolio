/* Ported 1:1 from the legacy script.js for visual/behaviour parity.
   Theme toggling is handled in App (signals); everything else is unchanged. */

import { focusJourneyTarget } from './journey-navigation';

interface Point {
  x: number;
  y: number;
}

interface Particle extends Point {
  r: number;
  vx: number;
  vy: number;
  opacity: number;
  life: number;
  maxLife: number;
}

interface ConstellationDot extends Point {
  el: HTMLDivElement;
  vx: number;
  vy: number;
  bounds: number;
}

interface WaypointCoord extends Point {
  wp: HTMLElement;
  len: number;
}

interface YToLengthEntry {
  len: number;
  y: number;
}

type MotionPreferenceListener = (prefersReducedMotion: boolean) => void;
type NetworkEdge = readonly [number, number];

/** querySelector with the element type the caller expects. */
function query<T extends Element>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector<T>(selector);
}

/** querySelectorAll as a plain array of the expected element type. */
function queryAll<T extends Element>(selector: string, root: ParentNode = document): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

/** getElementById with the element type the caller expects. */
function byId<T extends HTMLElement>(id: string): T | null {
  return document.getElementById(id) as T | null;
}

export function initPortfolioBehaviours(): void {
/* ═══════════════════════════════════════════════════════
   ASKAR PORTFOLIO — DRAWN FROM THE INSIDE
   Interactive behaviors: scroll reveals, particles,
   journey line, idle star pulse, constellation dots
   ═══════════════════════════════════════════════════════ */


  // Install functional controls before optional visual enhancements.
  initResumeModal();
  initJourneyNavigation();

  // ── Reduced Motion (live preference) ──────────────
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = motionQuery.matches;
  const motionPreferenceListeners = new Set<MotionPreferenceListener>();

  function onMotionPreferenceChange(callback: MotionPreferenceListener): void {
    motionPreferenceListeners.add(callback);
  }

  function handleMotionPreferenceChange(event: MediaQueryListEvent): void {
    prefersReducedMotion = event.matches;
    motionPreferenceListeners.forEach(callback => callback(prefersReducedMotion));
  }

  if (typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', handleMotionPreferenceChange);
  } else if (typeof motionQuery.addListener === 'function') {
    motionQuery.addListener(handleMotionPreferenceChange);
  }

  // ── Dark Mode Helper ──────────────────────────────
  function isDarkMode(): boolean {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  // ── Intersection Observer: Reveal on Scroll ───────
  function initRevealObserver() {
    const revealItems = document.querySelectorAll('.reveal-item');
    const revealSections = document.querySelectorAll('.about, .timeline__node');

    // Arm the hidden-until-reveal state only now that JS is running.
    // Without JS (or if behaviours fail earlier) content stays visible.
    document.documentElement.classList.add('reveal-ready');

    // Safety net: anything already in the viewport must be visible
    // shortly after load, even if the observer never fires.
    window.setTimeout(() => {
      revealItems.forEach(item => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          item.classList.add('is-visible');
        }
      });
    }, 1200);

    // No IntersectionObserver: show everything rather than leaving it hidden
    if (!('IntersectionObserver' in window)) {
      revealItems.forEach(item => item.classList.add('is-visible'));
      revealSections.forEach(section => section.classList.add('is-visible'));
      return;
    }

    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, observerOptions);

    revealItems.forEach(item => observer.observe(item));

    // Section-level reveals (for branch animations, etc.)
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.15 });

    revealSections.forEach(section => sectionObserver.observe(section));
  }

  // ── Ambient Particles ─────────────────────────────
  function initParticles() {
    const canvasFound = byId<HTMLCanvasElement>('particles-canvas');
    if (!canvasFound) return;
    const canvas: HTMLCanvasElement = canvasFound;

    const ctxFound = canvas.getContext('2d');
    if (!ctxFound) return;
    const ctx: CanvasRenderingContext2D = ctxFound;
    let particles: Particle[] = [];
    let animationId: number | null = null;
    let isRunning = false;
    const isMobile = window.innerWidth < 768;
    const PARTICLE_COUNT = isMobile ? 18 : 35;
    const PI2 = Math.PI * 2;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function createParticle(): Particle {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.2 + 0.3,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.1 - 0.05,
        opacity: Math.random() * 0.3 + 0.1,
        life: Math.random() * 600 + 200,
        maxLife: 0
      };
    }

    function initParticlesArray() {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = createParticle();
        p.maxLife = p.life;
        particles.push(p);
      }
    }

    function startLoop() {
      if (!prefersReducedMotion && !isRunning && !document.hidden) {
        isRunning = true;
        animationId = requestAnimationFrame(drawParticles);
      }
    }

    function stopLoop() {
      if (isRunning) {
        isRunning = false;
        if (animationId) {
          cancelAnimationFrame(animationId);
          animationId = null;
        }
      }
    }

    function drawParticles() {
      if (!isRunning) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life--;

        const lifeRatio = p.life / p.maxLife;
        const fadeOpacity = lifeRatio < 0.2 ? lifeRatio / 0.2 : (lifeRatio > 0.8 ? (1 - lifeRatio) / 0.2 : 1);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, PI2);
        ctx.fillStyle = `rgba(196, 149, 106, ${p.opacity * fadeOpacity})`;
        ctx.fill();

        if (p.life <= 0 || p.x < -10 || p.x > canvas.width + 10 || p.y < -10 || p.y > canvas.height + 10) {
          particles[i] = createParticle();
          particles[i].maxLife = particles[i].life;
        }
      }

      // Draw faint constellation connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.06;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(196, 149, 106, ${alpha})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(drawParticles);
    }

    resize();
    initParticlesArray();
    startLoop();

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    }, { passive: true });

    // Pause when tab hidden to eliminate CPU and battery draw
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    });

    onMotionPreferenceChange((reduced) => {
      if (reduced) {
        stopLoop();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      } else {
        resize();
        startLoop();
      }
    });
  }

  // ── Hero Constellation Dots ───────────────────────
  function initHeroConstellation() {
    const hero = document.getElementById('hero');
    const container = query<HTMLElement>('.hero__cosmos');
    if (!hero || !container) return;

    const DOTS = 20;
    const dots: ConstellationDot[] = [];
    let animationId: number | null = null;
    let isVisible = true;

    for (let i = 0; i < DOTS; i++) {
      const dot = document.createElement('div');
      dot.className = 'hero__cosmos-dot';
      const initX = Math.random() * 100;
      const initY = Math.random() * 100;
      dot.style.cssText = `
        position: absolute;
        width: ${Math.random() * 2 + 1}px;
        height: ${Math.random() * 2 + 1}px;
        border-radius: 50%;
        left: ${initX}%;
        top: ${initY}%;
        pointer-events: none;
        will-change: transform;
      `;
      container.appendChild(dot);
      dots.push({
        el: dot,
        x: 0,
        y: 0,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        bounds: 20
      });
    }

    function animateDots() {
      if (!isVisible || document.hidden) {
        animationId = null;
        return;
      }
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < -d.bounds || d.x > d.bounds) d.vx *= -1;
        if (d.y < -d.bounds || d.y > d.bounds) d.vy *= -1;
        d.el.style.transform = `translate3d(${d.x.toFixed(1)}px, ${d.y.toFixed(1)}px, 0)`;
      }
      animationId = requestAnimationFrame(animateDots);
    }

    function startAnimation() {
      if (!prefersReducedMotion && !animationId && isVisible && !document.hidden) {
        animationId = requestAnimationFrame(animateDots);
      }
    }

    function stopAnimation() {
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    }

    // Only animate when hero is visible in viewport
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          isVisible = entry.isIntersecting;
          if (isVisible) startAnimation();
          else stopAnimation();
        });
      }, { threshold: 0.05 });
      obs.observe(hero);
    } else {
      startAnimation();
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAnimation();
      else if (isVisible) startAnimation();
    });

    onMotionPreferenceChange((reduced) => {
      if (reduced) {
        stopAnimation();
        dots.forEach(d => { d.el.style.transform = ''; });
      } else {
        startAnimation();
      }
    });
  }

  // ── Hero Dynamic Node & Edge Network ─────────────────
  function initHeroNetwork() {
    const heroFound = byId<HTMLElement>('hero');
    const canvasFound = byId<HTMLCanvasElement>('hero-network-canvas');
    if (!heroFound || !canvasFound) return;
    const hero: HTMLElement = heroFound;
    const canvas: HTMLCanvasElement = canvasFound;

    const ctxFound = canvas.getContext('2d');
    if (!ctxFound) return;
    const ctx: CanvasRenderingContext2D = ctxFound;
    const floatItems = queryAll<HTMLElement>('.hero__float-item');
    if (!floatItems.length) return;

    let width = 0;
    let height = 0;
    let dpr = window.devicePixelRatio || 1;
    let hoveredIndex: number | null = null;
    let basePositions: Point[] = [];

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let animId: number | null = null;
    let isVisible = true;

    function cacheBasePositions() {
      const heroRect = hero.getBoundingClientRect();
      basePositions = floatItems.map(item => {
        const prevTransform = item.style.transform;
        const prevAnimation = item.style.animation;
        item.style.transform = '';
        item.style.animation = 'none';
        const r = item.getBoundingClientRect();
        item.style.transform = prevTransform;
        item.style.animation = prevAnimation;
        return {
          x: r.left - heroRect.left + r.width / 2,
          y: r.top - heroRect.top + r.height / 2
        };
      });
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      cacheBasePositions();
    }

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    }, { passive: true });
    resize();

    // Hover & touch tracking on nodes
    floatItems.forEach((item, idx) => {
      item.addEventListener('mouseenter', () => {
        hoveredIndex = idx;
        item.classList.add('is-active');
        highlightNeighbors(idx);
      });
      item.addEventListener('mouseleave', () => {
        hoveredIndex = null;
        item.classList.remove('is-active');
        floatItems.forEach(el => el.classList.remove('is-connected'));
      });
      // Touch support for mobile devices
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        if (hoveredIndex === idx) {
          hoveredIndex = null;
          item.classList.remove('is-active');
          floatItems.forEach(el => el.classList.remove('is-connected'));
        } else {
          floatItems.forEach(el => {
            el.classList.remove('is-active');
            el.classList.remove('is-connected');
          });
          hoveredIndex = idx;
          item.classList.add('is-active');
          highlightNeighbors(idx);
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!(e.target instanceof Element) || !e.target.closest('.hero__float-item')) {
        hoveredIndex = null;
        floatItems.forEach(el => {
          el.classList.remove('is-active');
          el.classList.remove('is-connected');
        });
      }
    });

    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 22;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 22;
    });

    hero.addEventListener('mouseleave', () => {
      mouseX = 0;
      mouseY = 0;
      hoveredIndex = null;
    });

    hero.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        const touch = e.touches[0];
        const rect = hero.getBoundingClientRect();
        mouseX = ((touch.clientX - rect.left) / rect.width - 0.5) * 16;
        mouseY = ((touch.clientY - rect.top) / rect.height - 0.5) * 16;
      }
    }, { passive: true });

    // Defined logical relationship edges between nodes (by index 0-19)
    const definedEdges: NetworkEdge[] = [
      // Frontend & Core Craft
      [0, 1], [0, 2], [1, 2], [0, 5], [1, 7], [2, 6],
      // Media & Identity (Left)
      [3, 0], [3, 1], [4, 9], [5, 9], [6, 8], [7, 8], [8, 9], [4, 6],
      // AI & Systems (Right)
      [10, 11], [10, 12], [11, 13], [10, 15], [11, 16],
      // Backend & Engineering (Right)
      [12, 19], [12, 17], [13, 14], [14, 15], [15, 19], [16, 17], [17, 18], [18, 19], [15, 18],
      // Bridging Cross-Constellations (delicate arches)
      [1, 10], [6, 11], [9, 14], [7, 18]
    ];

    function highlightNeighbors(activeIdx: number): void {
      floatItems.forEach(el => el.classList.remove('is-connected'));
      definedEdges.forEach(([a, b]) => {
        if (a === activeIdx && floatItems[b]) floatItems[b].classList.add('is-connected');
        if (b === activeIdx && floatItems[a]) floatItems[a].classList.add('is-connected');
      });
    }

    function startLoop() {
      if (!prefersReducedMotion && !animId && isVisible && !document.hidden) {
        animId = requestAnimationFrame(drawNetwork);
      }
    }

    function stopLoop() {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    }

    function drawNetwork(time: number): void {
      if (!isVisible || document.hidden) {
        animId = null;
        return;
      }

      if (width === 0 || height === 0) {
        animId = requestAnimationFrame(drawNetwork);
        return;
      }

      // Parallax smooth interpolation
      currentX += (mouseX - currentX) * 0.05;
      currentY += (mouseY - currentY) * 0.05;

      const nodePositions = new Array<Point | undefined>(floatItems.length);
      for (let idx = 0; idx < floatItems.length; idx++) {
        const factor = (idx % 4 + 1) * 0.45;
        const sign = idx % 2 === 0 ? 1 : -1;
        const sx = currentX * factor * sign;
        const sy = currentY * factor * sign;
        floatItems[idx].style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0)`;
        if (basePositions[idx]) {
          nodePositions[idx] = {
            x: basePositions[idx].x + sx,
            y: basePositions[idx].y + sy
          };
        }
      }

      // Clear Canvas
      ctx.clearRect(0, 0, width, height);

      // Draw Edges
      definedEdges.forEach(([a, b], edgeIdx) => {
        const p1 = nodePositions[a];
        const p2 = nodePositions[b];
        if (!p1 || !p2) return;

        const isHoveredEdge = (hoveredIndex === a || hoveredIndex === b);

        ctx.save();
        ctx.beginPath();

        // Gentle curvature
        const midX = (p1.x + p2.x) / 2;
        const midY = (p1.y + p2.y) / 2 + (edgeIdx % 2 === 0 ? 6 : -6);
        ctx.moveTo(p1.x, p1.y);
        ctx.quadraticCurveTo(midX, midY, p2.x, p2.y);

        if (isHoveredEdge) {
          ctx.strokeStyle = isDarkMode() ? 'rgba(212, 163, 115, 0.75)' : 'rgba(196, 149, 106, 0.65)';
          ctx.lineWidth = 1.2;
          ctx.setLineDash([]);
        } else {
          ctx.strokeStyle = isDarkMode() ? 'rgba(237, 232, 225, 0.12)' : 'rgba(26, 26, 26, 0.09)';
          ctx.lineWidth = 0.75;
          ctx.setLineDash([3, 4]);
        }
        ctx.stroke();

        // Subtle traveling pulse beacon on hovered or periodic active edges
        if (isHoveredEdge || edgeIdx % 3 === 0) {
          const speed = isHoveredEdge ? 0.0012 : 0.0004;
          const t = (time * speed + edgeIdx * 0.17) % 1;
          const qx = (1 - t) * (1 - t) * p1.x + 2 * (1 - t) * t * midX + t * t * p2.x;
          const qy = (1 - t) * (1 - t) * p1.y + 2 * (1 - t) * t * midY + t * t * p2.y;

          ctx.beginPath();
          ctx.arc(qx, qy, isHoveredEdge ? 2.5 : 1.5, 0, Math.PI * 2);
          ctx.fillStyle = isHoveredEdge
            ? (isDarkMode() ? 'rgba(212, 163, 115, 0.95)' : 'rgba(196, 149, 106, 0.9)')
            : (isDarkMode() ? 'rgba(163, 182, 163, 0.55)' : 'rgba(139, 158, 139, 0.4)');
          ctx.fill();
        }

        ctx.restore();
      });

      // Draw subtle ring halos around active node
      const hp = hoveredIndex !== null ? nodePositions[hoveredIndex] : undefined;
      if (hp) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(hp.x, hp.y, 22, 0, Math.PI * 2);
        ctx.strokeStyle = isDarkMode() ? 'rgba(212, 163, 115, 0.45)' : 'rgba(196, 149, 106, 0.35)';
        ctx.lineWidth = 0.8;
        ctx.setLineDash([2, 3]);
        ctx.stroke();
        ctx.restore();
      }

      animId = requestAnimationFrame(drawNetwork);
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          isVisible = entry.isIntersecting;
          if (isVisible) startLoop();
          else stopLoop();
        });
      }, { threshold: 0.05 });
      obs.observe(hero);
    } else {
      startLoop();
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else if (isVisible) startLoop();
    });

    onMotionPreferenceChange((reduced) => {
      if (reduced) {
        stopLoop();
        ctx.clearRect(0, 0, width, height);
        floatItems.forEach(item => { item.style.transform = ''; });
      } else {
        startLoop();
      }
    });
  }

  // ── Closing Section Node & Edge Network ───────────────
  function initClosingNetwork() {
    const closingFound = byId<HTMLElement>('closing');
    const canvasFound = byId<HTMLCanvasElement>('closing-network-canvas');
    if (!closingFound || !canvasFound) return;
    const closing: HTMLElement = closingFound;
    const canvas: HTMLCanvasElement = canvasFound;

    const ctxFound = canvas.getContext('2d');
    if (!ctxFound) return;
    const ctx: CanvasRenderingContext2D = ctxFound;
    const floatItems = queryAll<HTMLElement>('.closing__float-item', closing);
    if (!floatItems.length) return;

    let width = 0;
    let height = 0;
    let dpr = window.devicePixelRatio || 1;
    let hoveredIndex: number | null = null;
    let basePositions: Point[] = [];

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let animId: number | null = null;
    let isVisible = false;

    function cacheBasePositions() {
      const closingRect = closing.getBoundingClientRect();
      basePositions = floatItems.map(item => {
        const prevTransform = item.style.transform;
        const prevAnimation = item.style.animation;
        item.style.transform = '';
        item.style.animation = 'none';
        const r = item.getBoundingClientRect();
        item.style.transform = prevTransform;
        item.style.animation = prevAnimation;
        return {
          x: r.left - closingRect.left + r.width / 2,
          y: r.top - closingRect.top + r.height / 2
        };
      });
    }

    function resize() {
      const rect = closing.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      cacheBasePositions();
    }

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    }, { passive: true });
    resize();

    // Hover & touch tracking on nodes
    floatItems.forEach((item, idx) => {
      item.addEventListener('mouseenter', () => {
        hoveredIndex = idx;
        item.classList.add('is-active');
        highlightNeighbors(idx);
      });
      item.addEventListener('mouseleave', () => {
        hoveredIndex = null;
        item.classList.remove('is-active');
        floatItems.forEach(el => el.classList.remove('is-connected'));
      });
      // Touch support for mobile devices
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        if (hoveredIndex === idx) {
          hoveredIndex = null;
          item.classList.remove('is-active');
          floatItems.forEach(el => el.classList.remove('is-connected'));
        } else {
          floatItems.forEach(el => {
            el.classList.remove('is-active');
            el.classList.remove('is-connected');
          });
          hoveredIndex = idx;
          item.classList.add('is-active');
          highlightNeighbors(idx);
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!(e.target instanceof Element) || !e.target.closest('.closing__float-item')) {
        hoveredIndex = null;
        floatItems.forEach(el => {
          el.classList.remove('is-active');
          el.classList.remove('is-connected');
        });
      }
    });

    // Mouse parallax tracking within closing section
    closing.addEventListener('mousemove', (e) => {
      const rect = closing.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
    });

    closing.addEventListener('mouseleave', () => {
      mouseX = 0;
      mouseY = 0;
      hoveredIndex = null;
    });

    closing.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        const touch = e.touches[0];
        const rect = closing.getBoundingClientRect();
        mouseX = ((touch.clientX - rect.left) / rect.width - 0.5) * 14;
        mouseY = ((touch.clientY - rect.top) / rect.height - 0.5) * 14;
      }
    }, { passive: true });

    // Defined logical relationship edges between nodes (by index 0-19)
    const definedEdges: NetworkEdge[] = [
      // Left cluster: Core Frontend & Craft
      [0, 1], [0, 2], [1, 2],
      [1, 3], [2, 3], [0, 5],
      // Left cluster: Media & Identity
      [3, 4], [4, 5], [5, 6],
      [4, 7], [6, 7], [6, 8],
      [7, 8], [7, 9], [8, 9], [5, 9],

      // Right cluster: AI & Systems
      [10, 11], [10, 12], [11, 12],
      [11, 13], [12, 13], [10, 15],
      // Right cluster: Backend & Architecture
      [12, 14], [13, 14], [14, 15],
      [15, 16], [12, 16], [16, 17],
      [13, 17], [17, 18], [15, 18],
      [18, 19], [16, 19], [17, 19],

      // Delicate Arching Bridges (Over top & bottom without cutting through center text)
      [0, 10], // Angular -> MCP (high arch)
      [1, 11], // TypeScript -> Claude (upper arch)
      [9, 19], // Chennai -> Architecture (lower arch across bottom)
      [8, 18]  // Grok -> Code (bottom arch)
    ];

    function highlightNeighbors(activeIdx: number): void {
      floatItems.forEach(el => el.classList.remove('is-connected'));
      definedEdges.forEach(([a, b]) => {
        if (a === activeIdx && floatItems[b]) floatItems[b].classList.add('is-connected');
        if (b === activeIdx && floatItems[a]) floatItems[a].classList.add('is-connected');
      });
    }

    function startLoop() {
      if (!prefersReducedMotion && !animId && isVisible && !document.hidden) {
        animId = requestAnimationFrame(drawNetwork);
      }
    }

    function stopLoop() {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    }

    function drawNetwork(time: number): void {
      if (!isVisible || document.hidden) {
        animId = null;
        return;
      }

      if (width === 0 || height === 0) {
        animId = requestAnimationFrame(drawNetwork);
        return;
      }

      // Parallax smooth interpolation
      currentX += (mouseX - currentX) * 0.05;
      currentY += (mouseY - currentY) * 0.05;

      const nodePositions = new Array<Point | undefined>(floatItems.length);
      for (let idx = 0; idx < floatItems.length; idx++) {
        const factor = (idx % 4 + 1) * 0.4;
        const sign = idx % 2 === 0 ? 1 : -1;
        const sx = currentX * factor * sign;
        const sy = currentY * factor * sign;
        floatItems[idx].style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0)`;
        if (basePositions[idx]) {
          nodePositions[idx] = {
            x: basePositions[idx].x + sx,
            y: basePositions[idx].y + sy
          };
        }
      }

      // Clear Canvas
      ctx.clearRect(0, 0, width, height);

      // Draw Edges
      definedEdges.forEach(([a, b], edgeIdx) => {
        const p1 = nodePositions[a];
        const p2 = nodePositions[b];
        if (!p1 || !p2) return;

        const isHoveredEdge = (hoveredIndex === a || hoveredIndex === b);
        const isBridge = (a < 10 && b >= 10) || (b < 10 && a >= 10);

        ctx.save();
        ctx.beginPath();

        const midX = (p1.x + p2.x) / 2;
        let midY: number;
        if (isBridge) {
          // Curve arches upward or downward to avoid obscuring center text
          if (a <= 1 || b <= 11) {
            midY = Math.min(p1.y, p2.y) - 22;
          } else {
            midY = Math.max(p1.y, p2.y) + 22;
          }
        } else {
          midY = (p1.y + p2.y) / 2 + (edgeIdx % 2 === 0 ? 6 : -6);
        }

        ctx.moveTo(p1.x, p1.y);
        ctx.quadraticCurveTo(midX, midY, p2.x, p2.y);

        if (isHoveredEdge) {
          ctx.strokeStyle = isDarkMode() ? 'rgba(212, 163, 115, 0.75)' : 'rgba(196, 149, 106, 0.65)';
          ctx.lineWidth = 1.2;
          ctx.setLineDash([]);
        } else {
          ctx.strokeStyle = isDarkMode() ? 'rgba(237, 232, 225, 0.12)' : 'rgba(26, 26, 26, 0.08)';
          ctx.lineWidth = 0.75;
          ctx.setLineDash([3, 4]);
        }
        ctx.stroke();

        // Traveling pulse beacon
        if (isHoveredEdge || edgeIdx % 3 === 0) {
          const speed = isHoveredEdge ? 0.0012 : 0.0004;
          const t = (time * speed + edgeIdx * 0.17) % 1;
          const qx = (1 - t) * (1 - t) * p1.x + 2 * (1 - t) * t * midX + t * t * p2.x;
          const qy = (1 - t) * (1 - t) * p1.y + 2 * (1 - t) * t * midY + t * t * p2.y;

          ctx.beginPath();
          ctx.arc(qx, qy, isHoveredEdge ? 2.5 : 1.5, 0, Math.PI * 2);
          ctx.fillStyle = isHoveredEdge
            ? (isDarkMode() ? 'rgba(212, 163, 115, 0.95)' : 'rgba(196, 149, 106, 0.9)')
            : (isDarkMode() ? 'rgba(163, 182, 163, 0.55)' : 'rgba(139, 158, 139, 0.4)');
          ctx.fill();
        }

        ctx.restore();
      });

      // Draw halo rings around active node
      const hp = hoveredIndex !== null ? nodePositions[hoveredIndex] : undefined;
      if (hp) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(hp.x, hp.y, 20, 0, Math.PI * 2);
        ctx.strokeStyle = isDarkMode() ? 'rgba(212, 163, 115, 0.45)' : 'rgba(196, 149, 106, 0.35)';
        ctx.lineWidth = 0.8;
        ctx.setLineDash([2, 3]);
        ctx.stroke();
        ctx.restore();
      }

      animId = requestAnimationFrame(drawNetwork);
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            resize();
            startLoop();
          } else {
            stopLoop();
          }
        });
      }, { threshold: 0.05 });
      obs.observe(closing);
    } else {
      isVisible = true;
      startLoop();
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else if (isVisible) startLoop();
    });

    onMotionPreferenceChange((reduced) => {
      if (reduced) {
        stopLoop();
        ctx.clearRect(0, 0, width, height);
        floatItems.forEach(item => { item.style.transform = ''; });
      } else {
        startLoop();
      }
    });
  }

  // Essential navigation does not depend on the decorative SVG geometry.
  function initJourneyNavigation() {
    const railNodes = queryAll<HTMLAnchorElement>('.rail-node');
    const waypoints = queryAll<HTMLElement>('.journey-waypoint');
    // Keep native fragment navigation and CSS smooth/reduced-motion behavior.
    // Explicit focus ensures the next Tab enters the destination section.
    railNodes.forEach(node => node.addEventListener('click', focusJourneyTarget));

    // Current location is functional navigation, not part of the decorative SVG.
    const railProgress = query<HTMLElement>('.journey-rail__progress');
    const sectionLinks = railNodes.flatMap(node => {
      const id = node.getAttribute('data-section');
      const section = id ? byId<HTMLElement>(id) : null;
      return section ? [{ node, section }] : [];
    });
    function syncRail() {
      const viewportHeight = window.innerHeight;
      const scrollTop = window.scrollY;
      const scrollRange = document.documentElement.scrollHeight - viewportHeight;
      const fraction = scrollRange > 0 ? Math.min(Math.max(scrollTop / scrollRange, 0), 1) : 0;
      const viewportMid = viewportHeight * 0.45;

      // Read geometry before writing styles. In inter-section gaps, retain
      // the most recent preceding section rather than incorrectly reporting Hero.
      let activeNode = sectionLinks[0]?.node;
      for (const { node, section } of sectionLinks) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= viewportMid) activeNode = node;
        if (rect.top <= viewportMid && viewportMid < rect.bottom) break;
      }

      if (railProgress) railProgress.style.height = (fraction * 100).toFixed(1) + '%';
      for (const node of railNodes) {
        const active = node === activeNode;
        node.classList.toggle('is-active', active);
        if (active) node.setAttribute('aria-current', 'location');
        else node.removeAttribute('aria-current');
      }
    }

    if (sectionLinks.length || railProgress) {
      let pending = false;
      const scheduleRail = () => {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
          pending = false;
          syncRail();
        });
      };
      window.addEventListener('scroll', scheduleRail, { passive: true });
      window.addEventListener('resize', scheduleRail, { passive: true });
      window.addEventListener('load', scheduleRail);
      window.addEventListener('pageshow', scheduleRail);
      document.fonts?.addEventListener('loadingdone', scheduleRail);
      if (window.ResizeObserver) {
        const observer = new ResizeObserver(scheduleRail);
        sectionLinks.forEach(({ section }) => observer.observe(section));
      }
      syncRail();
    }


    // In-page journey waypoint dots:
    // MUST NOT scroll to start of section on click!
    // Clicking/tapping toggles the cool hover message in-place without moving the viewport.
    function closeWaypointMessages() {
      waypoints.forEach(wp => {
        wp.classList.remove('is-active');
        wp.setAttribute('aria-expanded', 'false');
      });
    }

    waypoints.forEach(wp => {
      wp.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const wasActive = wp.classList.contains('is-active');
        closeWaypointMessages();
        if (!wasActive) {
          wp.classList.add('is-active');
          wp.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // Close any active in-page waypoint message when clicking anywhere else
    document.addEventListener('click', (e) => {
      if (!(e.target instanceof Element) || !e.target.closest('.journey-waypoint')) {
        closeWaypointMessages();
      }
    });

  }

  // ── Journey Line (Continuous Thread) ──────────────
  function initJourneyLine() {
    const svgFound = query<SVGSVGElement>('.journey-line');
    const pathFound = query<SVGPathElement>('.thread-path');
    const waypoints = queryAll<HTMLElement>('.journey-waypoint');
    if (!svgFound || !pathFound) return;
    const svg: SVGSVGElement = svgFound;
    const path: SVGPathElement = pathFound;
    if (typeof path.getTotalLength !== 'function' || typeof path.getPointAtLength !== 'function') return;

    let pathLength = 0;
    let waypointCoords: WaypointCoord[] = [];
    let yToLengthTable: YToLengthEntry[] = [];
    let currentDrawLength = 0;
    let targetDrawLength = 0;
    let rAFId: number | null = null;

    function getLengthForY(targetY: number): number {
      if (!yToLengthTable.length) return 0;
      if (targetY <= yToLengthTable[0].y) return 0;
      const last = yToLengthTable[yToLengthTable.length - 1];
      if (targetY >= last.y) return pathLength;

      for (let i = 0; i < yToLengthTable.length - 1; i++) {
        const p1 = yToLengthTable[i];
        const p2 = yToLengthTable[i + 1];
        if (targetY >= p1.y && targetY <= p2.y) {
          const span = p2.y - p1.y;
          const frac = span > 0 ? (targetY - p1.y) / span : 0;
          return p1.len + frac * (p2.len - p1.len);
        }
      }
      return pathLength;
    }

    function calculatePath(): number {
      const docHeight = Math.max(
        document.body.scrollHeight, document.documentElement.scrollHeight,
        document.body.offsetHeight, document.documentElement.offsetHeight,
        document.body.clientHeight, document.documentElement.clientHeight
      );
      const docWidth = document.documentElement.clientWidth;
      const centerX = docWidth / 2;

      svg.setAttribute('width', String(docWidth));
      svg.setAttribute('height', String(docHeight));
      svg.style.width = docWidth + 'px';
      svg.style.height = docHeight + 'px';

      const svgRect = svg.getBoundingClientRect();
      const rawPoints: Point[] = [];

      // Hero starting point (around cosmos center, high up)
      const hero = byId<HTMLElement>('hero');
      const heroHeight = hero ? hero.offsetHeight : 600;
      const heroRect = hero ? hero.getBoundingClientRect() : null;
      rawPoints.push({
        x: centerX,
        y: heroRect ? (heroRect.top - svgRect.top + Math.min(heroHeight * 0.22, 170)) : Math.min(heroHeight * 0.22, 170)
      });

      // Gather waypoint coordinates (passing directly through each dot's exact center)
      waypointCoords = [];
      waypoints.forEach((wp) => {
        const dot = wp.querySelector('.journey-waypoint__dot') || wp;
        const rect = dot.getBoundingClientRect();
        // Calculate coordinate relative to SVG container (immune to scroll and body offsets)
        const x = rect.left - svgRect.left + rect.width / 2;
        const y = rect.top - svgRect.top + rect.height / 2;

        waypointCoords.push({ wp, x, y, len: 0 });
        rawPoints.push({ x, y });
      });

      // Closing end point (bottom compass star center)
      const closingCircle = query<HTMLElement>('.closing__circle');
      if (closingCircle) {
        const circleRect = closingCircle.getBoundingClientRect();
        rawPoints.push({
          x: circleRect.left - svgRect.left + circleRect.width / 2,
          y: circleRect.top - svgRect.top + circleRect.height / 2
        });
      } else {
        const closing = byId<HTMLElement>('closing');
        if (closing) {
          const closingRect = closing.getBoundingClientRect();
          rawPoints.push({
            x: centerX,
            y: closingRect.top - svgRect.top + closing.offsetHeight * 0.85
          });
        }
      }

      // Ensure raw points are ordered from top to bottom
      rawPoints.sort((a, b) => a.y - b.y);

      // Build active curve points:
      // On mobile / tablet, dynamically insert organic weave points across tall section spans
      // so the line weaves across content from left to right and right to left (like laptop view)
      const points: Point[] = [];
      const isMobileOrTablet = docWidth < 900;

      if (!isMobileOrTablet) {
        // Desktop / Laptop view: preserve elegant sweeping curve across hero before connecting to hero dot
        points.push(rawPoints[0]);
        if (rawPoints.length > 1) {
          const p0 = rawPoints[0];
          const p1 = rawPoints[1];
          const dy = p1.y - p0.y;
          // If hero span is tall (> 240px) and both points are near center, add an organic weave point
          // to gracefully bypass the name heading before docking into the hero waypoint dot
          if (dy > 240 && Math.abs(p0.x - centerX) < 40 && Math.abs(p1.x - centerX) < 40) {
            const sweepX = centerX + Math.min(52, docWidth * 0.055);
            const sweepY = p0.y + dy * 0.44;
            points.push({ x: sweepX, y: sweepY });
          }
        }
        for (let i = 1; i < rawPoints.length; i++) {
          points.push(rawPoints[i]);
        }
      } else {
        // Mobile / Tablet view: dynamically insert organic weave points across tall section gaps
        const pad = Math.max(26, docWidth * 0.08);
        const leftX = pad;
        const rightX = docWidth - pad;
        const midLeftX = docWidth * 0.28;
        const midRightX = docWidth * 0.72;

        for (let i = 0; i < rawPoints.length; i++) {
          const curr = rawPoints[i];
          points.push(curr);

          if (i < rawPoints.length - 1) {
            const next = rawPoints[i + 1];
            const dy = next.y - curr.y;

            if (dy > 420) {
              const count = dy > 1100 ? 2 : 1;
              let firstWeaveX: number | null = null;

              for (let k = 1; k <= count; k++) {
                const frac = k / (count + 1);
                const weaveY = curr.y + dy * frac;
                let weaveX: number;

                const currIsLeft = curr.x < centerX - 25;
                const currIsRight = curr.x > centerX + 25;
                const nextIsLeft = next.x < centerX - 25;
                const nextIsRight = next.x > centerX + 25;

                // Gentle curve if both points are near center (e.g. hero start to hero waypoint)
                if (!currIsLeft && !currIsRight && !nextIsLeft && !nextIsRight) {
                  weaveX = centerX + Math.min(50, docWidth * 0.12);
                } else if (count === 1) {
                  if (currIsLeft && nextIsRight) {
                    weaveX = midRightX;
                  } else if (currIsRight && nextIsLeft) {
                    weaveX = midLeftX;
                  } else if (currIsRight || nextIsRight) {
                    weaveX = leftX;
                  } else {
                    weaveX = rightX;
                  }
                } else {
                  // count === 2: guarantee alternating opposite side sweep across mobile
                  if (k === 1) {
                    weaveX = currIsLeft ? rightX : (currIsRight ? leftX : midLeftX);
                    firstWeaveX = weaveX;
                  } else {
                    weaveX = (firstWeaveX ?? 0) < centerX ? (nextIsRight ? midRightX : rightX) : (nextIsLeft ? midLeftX : leftX);
                  }
                }

                weaveX = Math.max(leftX, Math.min(rightX, weaveX));
                points.push({ x: weaveX, y: weaveY });
              }
            }
          }
        }
      }

      const n = points.length;
      if (n < 2) return 0;

      // Calculate smooth unit tangent vectors for every point (C1 continuity, no sharp corners)
      const tangents: Point[] = [];
      for (let i = 0; i < n; i++) {
        if (i === 0) {
          const dx = points[1].x - points[0].x;
          const dy = Math.max(points[1].y - points[0].y, 1);
          const len = Math.hypot(dx, dy) || 1;
          tangents.push({ x: dx / len, y: dy / len });
        } else if (i === n - 1) {
          const dx = points[n - 1].x - points[n - 2].x;
          const dy = Math.max(points[n - 1].y - points[n - 2].y, 1);
          const len = Math.hypot(dx, dy) || 1;
          tangents.push({ x: dx / len, y: dy / len });
        } else {
          const prev = points[i - 1];
          const curr = points[i];
          const next = points[i + 1];

          const d1x = curr.x - prev.x;
          const d1y = Math.max(curr.y - prev.y, 0.1);
          const len1 = Math.hypot(d1x, d1y) || 1;

          const d2x = next.x - curr.x;
          const d2y = Math.max(next.y - curr.y, 0.1);
          const len2 = Math.hypot(d2x, d2y) || 1;

          const tx = (d1x / len1) + (d2x / len2);
          const ty = (d1y / len1) + (d2y / len2);
          const tLen = Math.hypot(tx, ty) || 1;
          tangents.push({ x: tx / tLen, y: ty / tLen });
        }
      }

      // Build smooth cubic Bézier curve segments passing directly through every point
      const tension = 0.30;
      let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;

      for (let i = 0; i < n - 1; i++) {
        const p0 = points[i];
        const p1 = points[i + 1];
        const segLen = Math.hypot(p1.x - p0.x, p1.y - p0.y);
        const handleLen = segLen * tension;

        const cp1x = Math.max(16, Math.min(docWidth - 16, p0.x + tangents[i].x * handleLen));
        const cp1y = p0.y + tangents[i].y * handleLen;

        const cp2x = Math.max(16, Math.min(docWidth - 16, p1.x - tangents[i + 1].x * handleLen));
        const cp2y = p1.y - tangents[i + 1].y * handleLen;

        d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
      }

      path.setAttribute('d', d);

      pathLength = (typeof path.getTotalLength === 'function' ? path.getTotalLength() : 0);

      // Set strokeDasharray with a massive gap to mathematically guarantee
      // that no second dash or ghost line can EVER wrap around or appear down the page
      path.style.strokeDasharray = `${pathLength + 100} ${pathLength * 3 + 5000}`;

      // Build a vertical lookup table to map document Y coordinate to exact path length
      yToLengthTable = [];
      const SAMPLES = 120;
      for (let i = 0; i <= SAMPLES; i++) {
        const len = (pathLength * i) / SAMPLES;
        const pt = path.getPointAtLength(len);
        yToLengthTable.push({ len, y: pt.y });
      }

      // Update exact path length for each waypoint
      waypointCoords.forEach(item => {
        item.len = getLengthForY(item.y);
      });

      lastDocHeight = docHeight;

      return pathLength;
    }

    let lastDocHeight = 0;
    calculatePath();

    // Frame renderer for buttery-smooth fluid interpolation during scroll up and down
    function renderSmoothLine() {
      if (prefersReducedMotion) {
        currentDrawLength = targetDrawLength;
      }

      const diff = targetDrawLength - currentDrawLength;

      if (Math.abs(diff) < 0.2) {
        currentDrawLength = targetDrawLength;
        rAFId = null;
      } else {
        // 0.18 gives a silky, natural liquid ease-out with zero stutter
        currentDrawLength += diff * 0.18;
        rAFId = requestAnimationFrame(renderSmoothLine);
      }

      const offset = Math.max(pathLength - currentDrawLength, 0);
      path.style.strokeDashoffset = offset.toFixed(1);

      // Activate in-section waypoints as the line physically reaches them
      for (let i = 0; i < waypointCoords.length; i++) {
        const { wp, len } = waypointCoords[i];
        if (currentDrawLength >= len - 15) {
          wp.classList.add('is-reached');
        } else {
          wp.classList.remove('is-reached');
        }
      }
    }

    // Animate line on scroll: active drawing tip stays at the middle of the viewport
    function animateLine() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollFraction = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      // The tip of the line stays at the middle of the user's screen (0.50 of viewport height)
      // As the user nears the end of the page (last 15%), smoothly complete into the closing compass star
      let targetY = scrollTop + window.innerHeight * 0.50;

      if (yToLengthTable.length > 0) {
        const endY = yToLengthTable[yToLengthTable.length - 1].y;
        if (scrollFraction > 0.85) {
          const finishRatio = (scrollFraction - 0.85) / 0.15;
          targetY = targetY * (1 - finishRatio) + endY * finishRatio;
        }
      }

      // Ensure the line always touches and connects firmly into the first node (Node 0: Hero) from initial page load
      const heroLen = waypointCoords[0] ? waypointCoords[0].len : 0;
      targetDrawLength = Math.max(heroLen, getLengthForY(targetY));

      if (!rAFId) {
        rAFId = requestAnimationFrame(renderSmoothLine);
      }
    }

    // Scroll handler throttled via requestAnimationFrame to screen refresh rate (60/120Hz)
    let scrollTicking = false;
    function onScroll() {
      if (!scrollTicking) {
        requestAnimationFrame(() => {
          animateLine();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    // Debounced check to re-sync line if a late layout shift occurred after scrolling stops
    let scrollEndTimer: ReturnType<typeof setTimeout> | undefined;
    window.addEventListener('scroll', () => {
      clearTimeout(scrollEndTimer);
      scrollEndTimer = setTimeout(() => {
        const curDocHeight = document.documentElement.scrollHeight;
        if (Math.abs(curDocHeight - lastDocHeight) > 4) {
          calculatePath();
          animateLine();
        }
      }, 250);
    }, { passive: true });

    // Window load event (fires when all images, stylesheets, and assets are 100% loaded)
    window.addEventListener('load', () => {
      calculatePath();
      animateLine();
    });

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        calculatePath();
        animateLine();
      }, 100);
    }, { passive: true });

    // Ensure layout is measured after font loading / reflow
    if (document.fonts) {
      if (document.fonts.ready) {
        document.fonts.ready.then(() => {
          calculatePath();
          animateLine();
        });
      }
      document.fonts.addEventListener('loadingdone', () => {
        calculatePath();
        animateLine();
      });
    }

    // ResizeObserver: detects any layout shifts from font swaps, card expansions, etc.
    if (window.ResizeObserver) {
      let roTimer: number | null = null;
      const ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          if (entry.target === document.body) {
            const newH = Math.round(entry.contentRect.height);
            if (Math.abs(newH - lastDocHeight) > 4) {
              if (roTimer) cancelAnimationFrame(roTimer);
              roTimer = requestAnimationFrame(() => {
                calculatePath();
                animateLine();
              });
            }
          }
        }
      });
      ro.observe(document.body);
    }

    // Initial render: immediately draw down to the middle of the hero section
    requestAnimationFrame(() => {
      calculatePath();
      animateLine();
      // Snap initial frame without transition delay
      currentDrawLength = targetDrawLength;
      path.style.strokeDashoffset = Math.max(pathLength - currentDrawLength, 0).toFixed(1);
    });
  }

  // ── SVG Draw-line Animation Enhancement ───────────
  // Single deterministic trigger. Previously the CSS `.is-visible .draw-line`
  // rule and the inline `stroke-dashoffset` set here competed: the inline
  // style overrode the stylesheet trigger, and when a card was already
  // visible by the time this ran (hydration delay, scroll restoration,
  // anchor jump), the offset flipped back to 0 before a frame had painted
  // the hidden start state, so no transition ever played and the project
  // SVGs appeared static. Now: arm the hidden state, let it paint, then
  // clear the inline offset so the `.is-drawn` stylesheet rule transitions
  // it to 0 with a per-line stagger.
  function initDrawLines() {
    const drawLines = queryAll<SVGGeometryElement>('.draw-line');

    const drawContainer = (container: Element): void => {
      const lines = queryAll<SVGGeometryElement>('.draw-line:not(.is-drawn)', container);
      lines.forEach((line, i) => {
        line.style.transitionDelay = prefersReducedMotion ? '0s' : `${i * 0.12}s`;
        line.classList.add('is-drawn');
        // Clearing the inline offset lets the stylesheet rule
        // (.draw-line.is-drawn { stroke-dashoffset: 0 }) drive the
        // transition from the armed hidden state.
        line.style.strokeDashoffset = '';
      });
    };

    const showAll = () => {
      drawLines.forEach(line => {
        line.classList.add('is-drawn');
        line.style.strokeDashoffset = '';
        line.style.transitionDelay = '0s';
      });
    };

    // Reduced motion or no IntersectionObserver: show drawn, never hidden.
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      showAll();
      return;
    }

    // Arm the hidden start state with each line's real length.
    // A geometry error on one element must not kill the rest.
    drawLines.forEach(line => {
      let length = 500;
      try {
        if (typeof line.getTotalLength === 'function') {
          length = line.getTotalLength() || 500;
        }
      } catch {
        length = 500;
      }
      line.style.transitionDelay = '0s';
      line.style.strokeDasharray = `${length}`;
      line.style.strokeDashoffset = `${length}`;
    });

    // Observe parent containers of draw-lines
    const containers = new Set<Element>();
    drawLines.forEach(line => {
      const parent = line.closest('.reveal-item, .project-card__illustration, .timeline__illustration, .about__visual-card');
      if (parent) containers.add(parent);
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          // Paint the hidden state first, then trigger, so the
          // transition has a rendered start value even when the
          // container was already on screen at init time.
          requestAnimationFrame(() => {
            requestAnimationFrame(() => drawContainer(entry.target));
          });
        }
      });
    }, { threshold: 0.35, rootMargin: '0px 0px -40px 0px' });

    // Start observing only after the armed state has painted; otherwise
    // an already-visible container can be reported intersecting in the
    // same frame the hidden state was set and the draw is skipped.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        containers.forEach(c => observer.observe(c));
      });
    });

    // Safety net: nothing stays undrawn if the observer never fires.
    window.setTimeout(() => {
      containers.forEach(container => {
        const rect = container.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          observer.unobserve(container);
          drawContainer(container);
        }
      });
    }, 2500);
  }

  // ── Smooth Scroll Hint (hero prompt) ──────────────
  function initScrollHint() {
    const promptFound = query<HTMLElement>('.hero__scroll-prompt');
    const hero = query<HTMLElement>('.hero');
    if (!promptFound || !hero) return;
    const prompt: HTMLElement = promptFound;

    if (!('IntersectionObserver' in window)) return;

    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          prompt.style.opacity = '0';
          prompt.style.transition = 'opacity 1s ease';
        }
      });
    }, { threshold: 0.5 });

    fadeObserver.observe(hero);
  }

  // ── Skill Cell Entrance Animation ─────────────────
  function initSkillCells() {
    const cells = queryAll<HTMLElement>('.skill-cell');

    // Leave the icons drawn when IntersectionObserver is unavailable
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cell = entry.target;
          const icon = query<SVGSVGElement>('.skill-cell__icon svg', cell);
          if (icon) {
            const paths = queryAll<SVGGeometryElement>('path, line, rect, circle, ellipse', icon);
            paths.forEach(p => {
              if (p.getTotalLength) {
                const len = p.getTotalLength();
                p.style.strokeDasharray = `${len}`;
                p.style.strokeDashoffset = `${len}`;
                p.style.transition = `stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1) ${Math.random() * 0.3}s`;
                requestAnimationFrame(() => {
                  p.style.strokeDashoffset = '0';
                });
              }
            });
          }
        }
      });
    }, { threshold: 0.3 });

    cells.forEach(cell => observer.observe(cell));
  }

  // ── Project Illustration Hover Breathing ──────────
  function initProjectBreathing() {
    const cards = queryAll<HTMLElement>('.project-card');

    cards.forEach(card => {
      const illu = query<SVGSVGElement>('.project-card__illustration svg', card);
      if (!illu) return;

      card.addEventListener('mouseenter', () => {
        if (prefersReducedMotion) return;
        illu.style.transition = 'transform 3s ease';
        illu.style.transform = 'scale(1.02)';
      });

      card.addEventListener('mouseleave', () => {
        illu.style.transition = prefersReducedMotion ? 'none' : 'transform 2s ease';
        illu.style.transform = 'scale(1)';
      });
    });
  }

  // ── Timeline Node Expand ──────────────────────────
  function initTimelineExpand() {
    const nodes = queryAll<HTMLElement>('.timeline__node');

    nodes.forEach(node => {
      const details = query<HTMLElement>('.timeline__details', node);
      const illustration = query<HTMLElement>('.timeline__illustration', node);

      if (details) {
        // Initially partially visible, expand on hover/focus
        node.addEventListener('mouseenter', () => {
          if (illustration) {
            illustration.style.opacity = '1';
          }
        });

        node.addEventListener('mouseleave', () => {
          if (illustration) {
            illustration.style.opacity = '0.7';
          }
        });
      }
    });
  }

  // ── Initialize Everything ─────────────────────────
  function initVisualEnhancement(name: string, initialize: () => void) {
    try {
      initialize();
    } catch {
      // A decorative failure must not disable controls or other enhancements.
      if (name === 'reveal') document.documentElement.classList.remove('reveal-ready');
      console.warn(`Portfolio visual enhancement unavailable: ${name}`);
    }
  }

  function init() {
    // Theme is handled by the Angular App component (signals).
    initVisualEnhancement('reveal', initRevealObserver);
    initVisualEnhancement('particles', initParticles);
    initVisualEnhancement('hero constellation', initHeroConstellation);
    initVisualEnhancement('hero network', initHeroNetwork);
    initVisualEnhancement('closing network', initClosingNetwork);
    initVisualEnhancement('journey line', initJourneyLine);
    initVisualEnhancement('scroll hint', initScrollHint);
    initVisualEnhancement('skill cells', initSkillCells);
    initVisualEnhancement('project breathing', initProjectBreathing);
    initVisualEnhancement('timeline expansion', initTimelineExpand);

    // Delayed init for draw lines (need layout to stabilize)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        initVisualEnhancement('draw lines', initDrawLines);
      });
    });
  }

  // ── Resume Modal ──────────────────────────────────────
  function initResumeModal() {
    const openBtnFound = byId<HTMLElement>('resume-open-btn');
    const modalFound = byId<HTMLDialogElement>('resume-modal');
    const closeBtnFound = byId<HTMLElement>('resume-modal-close');
    const iframe = byId<HTMLIFrameElement>('resume-iframe');
    if (!openBtnFound || !modalFound || !closeBtnFound) return;
    if (typeof modalFound.showModal !== 'function' || typeof modalFound.close !== 'function') return;
    const openBtn: HTMLElement = openBtnFound;
    const modal: HTMLDialogElement = modalFound;
    const closeBtn: HTMLElement = closeBtnFound;

    let previousOverflow = '';

    function openModal() {
      if (modal.open) return;

      try {
        modal.showModal();
      } catch {
        // A direct PDF download is always available if the native dialog fails.
        document.documentElement.classList.remove('resume-ready');
        query<HTMLAnchorElement>('.resume-section__fallback-link')?.focus();
        return;
      }

      // Lazy-load the PDF only on first open
      if (iframe && !iframe.getAttribute('src')) {
        iframe.src = 'Mohamed%20Askar.pdf';
      }

      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      openBtn.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
    }

    function restorePage() {
      document.body.style.overflow = previousOverflow;
      openBtn.setAttribute('aria-expanded', 'false');
      openBtn.focus();
    }

    function closeModal() {
      if (modal.open) modal.close();
    }

    // Native dialog handles focus trapping, inert background, and Escape.
    modal.addEventListener('close', restorePage);
    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
    document.documentElement.classList.add('resume-ready');
  }


  init();
}
