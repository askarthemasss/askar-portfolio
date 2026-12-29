#!/usr/bin/env python3
"""Optional browser regression check for the static portfolio build.

Run after npm run build, with Python Playwright and Chromium installed.
No external services, secrets, or changes to production are needed.
"""
from argparse import ArgumentParser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit
from xml.etree import ElementTree

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist/askar-portfolio/browser"
VIEWPORTS = [(320, 568), (375, 667), (390, 844), (768, 1024),
             (1024, 600), (1024, 320), (1440, 900), (1920, 1080)]


class StaticHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass

    def send_error(self, code, message=None, explain=None):
        if code != 404:
            return super().send_error(code, message, explain)
        html = (DIST / "404.html").read_bytes()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(html)))
        self.end_headers()
        self.wfile.write(html)


def check_bounds(page):
    """Inspect visible content boxes, even when global overflow-x is clipped."""
    return page.evaluate("""() => {
      const width = window.innerWidth, height = window.innerHeight, faults = [];
      const selectors = '.project-card,.project-card__action,.projects__index a,.skill-group,.skill-group__item,.writing-link,.open-source__link,.timeline__node,.timeline__body,.resume-section__row,.resume-open-btn,.resume-modal__panel,.resume-modal__header,.resume-modal__download,.resume-modal__close,.w-header,.w-wordmark,.w-nav,.w-nav a,.theme-toggle,.w-card,.post__title,.post-nav a,.prose > *, .post-toc__list a, .table-scroll, pre, .w-footer__inner, main nav[aria-label="Go to"] a';
      for (const el of document.querySelectorAll(selectors)) {
        const rect = el.getBoundingClientRect(), style = window.getComputedStyle(el);
        if (!rect.width || !rect.height || style.visibility === 'hidden' || style.display === 'none') continue;
        if (rect.left < -2 || rect.right > width + 2) faults.push([el.className || el.tagName, Math.round(rect.left), Math.round(rect.right), width]);
      }
      const rail = document.querySelector('.journey-rail');
      if (rail && getComputedStyle(rail).display !== 'none') {
        const rect = rail.getBoundingClientRect();
        if (rect.top < 0 || rect.bottom > height + 1) faults.push(['journey rail', rect.top, rect.bottom, height]);
      }
      if (document.documentElement.scrollWidth > width + 2) faults.push(['document overflow', document.documentElement.scrollWidth, width]);
      return faults;
    }""")


def main():
    parser = ArgumentParser()
    parser.add_argument("--browser", help="Optional local Chromium executable path")
    args = parser.parse_args()
    assert (DIST / "index.html").is_file(), "Run npm run build first"
    sitemap = ElementTree.parse(ROOT / "public/sitemap.xml")
    paths = [urlsplit(node.text).path for node in sitemap.findall(".//{*}loc")]
    paths.append("/__responsive_missing__")
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticHandler, directory=DIST))
    Thread(target=server.serve_forever, daemon=True).start()
    origin = f"http://127.0.0.1:{server.server_port}"
    count = 0
    try:
        with sync_playwright() as runner:
            options = {"executable_path": args.browser} if args.browser else {}
            browser = runner.chromium.launch(**options)
            for index, (width, height) in enumerate(VIEWPORTS):
                context = browser.new_context(
                    viewport={"width": width, "height": height},
                    color_scheme="dark" if index % 2 else "light",
                    reduced_motion="reduce",
                )
                # Use only this built site. No analytics or third-party requests.
                context.route("**/*", lambda route: route.continue_() if route.request.url.startswith(origin + "/") else route.abort())
                page = context.new_page()
                for path in paths:
                    response = page.goto(origin + path, wait_until="load")
                    assert response.status == (404 if path == paths[-1] else 200), (path, response.status)
                    if path == "/":
                        page.locator("#resume-open-btn").wait_for(state="visible")
                    faults = check_bounds(page)
                    assert not faults, (width, height, path, faults)
                    if path == "/":
                        assert page.locator(".project-card").count() == 9
                        assert page.locator(".project-card").first.get_attribute("id") == "project-devtoolbox"
                        assert page.locator(".skill-group__icon").count() == 42
                        assert page.locator(".open-source__link").count() == 19
                        assert page.locator(".open-source__project").all_text_contents()[:11] == [
                            "Angular", "Neo", "Stoobly Agent", "typescript-bridge", "StockLlama",
                            "Distill", "DevStarter", "Tailwind RTL Lint", "Chunk Reload", "Oopsdex", "ErrLens",
                        ]
                        icons = page.locator("img.open-source__icon")
                        assert icons.count() == 13
                        icons.last.scroll_into_view_if_needed()
                        page.wait_for_function(
                            "() => [...document.querySelectorAll('img.open-source__icon')].every(i => i.complete && i.naturalWidth > 0)"
                        )
                        assert not check_bounds(page), (width, height, "icons", check_bounds(page))
                        assert page.locator(".writing-link").count() == 4
                        left, right = (page.locator("#exp-zappyworks").bounding_box(),
                                       page.locator("#exp-agilysys").bounding_box())
                        if width >= 900:
                            assert left["x"] < right["x"] and abs(left["y"] - right["y"]) < 5, (width, left, right)
                        else:
                            assert left["y"] < right["y"], (width, left, right)
                        assert not page.locator(".resume-section__fallback").is_visible()
                        page.locator("#resume-open-btn").click()
                        assert page.locator("#resume-modal").evaluate("(el) => el.open")
                        assert page.locator(".resume-modal__download").is_visible()
                        assert page.locator("#resume-iframe").get_attribute("src") == "Mohamed%20Askar.pdf"
                        assert not check_bounds(page), (width, height, "modal", check_bounds(page))
                        page.locator("#resume-modal-close").click()
                        assert not page.locator("#resume-modal").evaluate("(el) => el.open")
                        assert page.locator("#resume-open-btn").evaluate("(el) => el === document.activeElement")
                    count += 1
                context.close()
                print(f"{width}×{height}: {len(paths)} routes and résumé interaction passed", flush=True)
            # Progressive enhancement: direct resume action and static navigation
            # remain usable when client JavaScript is disabled.
            context = browser.new_context(viewport={"width": 320, "height": 568}, java_script_enabled=False)
            context.route("**/*", lambda route: route.continue_() if route.request.url.startswith(origin + "/") else route.abort())
            page = context.new_page()
            page.goto(origin + "/", wait_until="load")
            assert page.locator(".resume-section__fallback-link").is_visible()
            assert not page.locator("#resume-open-btn").is_visible()
            assert page.locator(".writing-link").count() == 4
            context.close()
            browser.close()
        print(f"Passed {count} route/viewport combinations, 8 modal flows, and the no-JavaScript fallback.")
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    main()
