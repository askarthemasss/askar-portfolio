/**
 * Enhance an ordinary fragment link with focus, without replacing navigation.
 * The browser owns the URL, history, scrolling and modified-click behavior;
 * smooth scrolling and reduced motion are already controlled by CSS.
 */
export function focusJourneyTarget(event: MouseEvent): void {
  const link = event.currentTarget;
  if (!(link instanceof HTMLAnchorElement) || event.defaultPrevented ||
      event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
      (link.target && link.target !== '_self') || link.hasAttribute('download')) return;

  const fragment = link.getAttribute('href');
  if (!fragment?.startsWith('#') || fragment.length === 1) return;
  const target = link.ownerDocument.getElementById(fragment.slice(1));
  target?.focus({ preventScroll: true });
}
