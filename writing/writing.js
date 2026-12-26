/* ═══════════════════════════════════════════════════════
   WRITING — shared theme behaviour + reading progress.
   Everything on the page is readable without this file.
   ═══════════════════════════════════════════════════════ */
(function () {
  'use strict';

  function initTheme() {
    var toggleBtn = document.getElementById('theme-toggle');
    var toggleLabel = document.getElementById('theme-toggle-label');
    var colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    var themeColorMeta = document.querySelector('meta[name="theme-color"]');
    var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function getSystemTheme() {
      return mediaQuery.matches ? 'dark' : 'light';
    }

    function getSavedTheme() {
      try {
        var saved = localStorage.getItem('color-scheme');
        return saved === 'dark' || saved === 'light' ? saved : null;
      } catch (e) {
        return null;
      }
    }

    function applyTheme(theme) {
      var activeTheme = theme || getSystemTheme();
      document.documentElement.setAttribute('data-theme', activeTheme);

      if (colorSchemeMeta) {
        var saved = getSavedTheme();
        colorSchemeMeta.content = saved ? saved : 'light dark';
      }

      if (themeColorMeta) {
        themeColorMeta.content = activeTheme === 'dark' ? '#141210' : '#F7F5F0';
      }

      if (toggleBtn) {
        var nextMode = activeTheme === 'dark' ? 'day' : 'night';
        toggleBtn.setAttribute('aria-label', 'Switch to ' + nextMode + ' mode');
        toggleBtn.setAttribute('title', 'Switch to ' + nextMode + ' mode');
      }

      if (toggleLabel) {
        toggleLabel.textContent = activeTheme === 'dark' ? 'day mode' : 'night mode';
      }
    }

    applyTheme(getSavedTheme() || getSystemTheme());

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        var target = current === 'dark' ? 'light' : 'dark';
        var system = getSystemTheme();

        try {
          if (target === system) {
            localStorage.removeItem('color-scheme');
          } else {
            localStorage.setItem('color-scheme', target);
          }
        } catch (e) {}

        applyTheme(target);
      });
    }

    mediaQuery.addEventListener('change', function (event) {
      if (!getSavedTheme()) {
        applyTheme(event.matches ? 'dark' : 'light');
      }
    });

    window.addEventListener('storage', function (event) {
      if (event.key === 'color-scheme' || event.key === null) {
        applyTheme(getSavedTheme() || getSystemTheme());
      }
    });
  }

  function initReadingProgress() {
    var article = document.querySelector('.post');
    if (!article) return;

    var bar = document.createElement('div');
    bar.className = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<span></span>';
    document.body.appendChild(bar);

    var fill = bar.firstElementChild;
    var ticking = false;

    function update() {
      ticking = false;
      var rect = article.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var read = -rect.top;
      var ratio = total > 0 ? Math.min(1, Math.max(0, read / total)) : 0;
      fill.style.width = (ratio * 100).toFixed(2) + '%';
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  function init() {
    initTheme();
    initReadingProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
