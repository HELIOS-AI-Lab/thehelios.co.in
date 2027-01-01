import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';

/**
 * Soft page change: just before the router swaps pages, a still copy of the old
 * page is laid over the new one and fades away, so no blank frame shows between.
 * `beforeHistoryChange` does not fire for hash-only links.
 */
export function useCrossFade<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { events } = useRouter();

  useEffect(() => {
    let layer: HTMLElement | undefined;
    // On first load Next emits beforeHistoryChange alone, with no complete event to
    // remove the copy again. Only a real page change starts with routeChangeStart.
    let changing = false;
    const start = () => {
      changing = true;
    };

    const freeze = () => {
      if (!changing) return;
      changing = false;
      layer?.remove();
      const page = ref.current;
      if (!page || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const copy = page.cloneNode(true) as HTMLElement;
      copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
      copy.style.transform = `translateY(${page.getBoundingClientRect().top}px)`;

      layer = document.createElement('div');
      layer.inert = true;
      layer.setAttribute('aria-hidden', 'true');
      // Below the menu (z-50), which stays still. Entrance animations must not replay in the copy.
      layer.className =
        'pointer-events-none fixed inset-0 z-40 overflow-hidden bg-surface-page [&_*]:!animate-none [&_*]:!transition-none';
      layer.append(copy);
      page.after(layer);
    };

    const melt = () => {
      const old = layer;
      old
        ?.animate({ opacity: [1, 0] }, { duration: 260, easing: 'ease-out', fill: 'forwards' })
        .finished.finally(() => old.remove());
    };

    const drop = () => {
      changing = false;
      layer?.remove();
    };

    events.on('routeChangeStart', start);
    events.on('beforeHistoryChange', freeze);
    events.on('routeChangeComplete', melt);
    events.on('routeChangeError', drop);
    return () => {
      events.off('routeChangeStart', start);
      events.off('beforeHistoryChange', freeze);
      events.off('routeChangeComplete', melt);
      events.off('routeChangeError', drop);
      drop();
    };
  }, [events]);

  return ref;
}
