import { focusJourneyTarget } from './journey-navigation';

describe('journey navigation', () => {
  let fixture: HTMLDivElement;
  let link: HTMLAnchorElement;
  let target: HTMLElement;
  let previousUrl: string;

  beforeEach(() => {
    previousUrl = window.location.href;
    history.replaceState(null, '', window.location.pathname + window.location.search);
    fixture = document.createElement('div');
    fixture.innerHTML = '<nav><a href="#resume-fixture">Resume</a></nav>' +
      '<section id="resume-fixture" tabindex="-1"><button>Download</button></section>';
    document.body.append(fixture);
    link = fixture.querySelector('a')!;
    target = fixture.querySelector('section')!;
    link.addEventListener('click', focusJourneyTarget);
  });

  afterEach(() => {
    fixture.remove();
    history.replaceState(null, '', previousUrl);
  });

  it('moves focus and lets normal activation update the URL fragment', async () => {
    link.focus();
    expect(document.activeElement).toBe(link);
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0, detail: 0 });
    const navigated = new Promise<void>(resolve =>
      window.addEventListener('hashchange', () => resolve(), { once: true }));
    expect(link.dispatchEvent(event)).toBe(true);
    expect(event.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(target);
    await navigated;
    expect(location.hash).toBe('#resume-fixture');
  });

  it.each([
    { ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 },
  ])('does not cancel or move focus for modified/non-primary clicks (%j)', (options) => {
    link.focus();
    // Test the actual listener in isolation; jsdom does not implement opening
    // a new tab for every modifier. Observe before any simulated navigation.
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, ...options });
    const observer = (e: MouseEvent) => {
      expect(e.defaultPrevented).toBe(false);
      expect(document.activeElement).toBe(link);
      // Suppress jsdom's simulated same-document default after assertions.
      e.preventDefault();
    };
    link.addEventListener('click', observer, { once: true });
    link.dispatchEvent(event);
  });

  it('does not change focus for an already canceled click', () => {
    link.removeEventListener('click', focusJourneyTarget);
    link.addEventListener('click', e => e.preventDefault(), { once: true });
    link.addEventListener('click', focusJourneyTarget);
    link.focus();
    link.click();
    expect(document.activeElement).toBe(link);
  });
});
