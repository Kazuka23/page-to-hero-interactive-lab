import { useEffect, useState } from 'react';

function useMediaMatch(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia?.(query).matches ?? false);
  useEffect(() => {
    if (!window.matchMedia) return;
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    media.addEventListener?.('change', onChange);
    return () => media.removeEventListener?.('change', onChange);
  }, [query]);
  return matches;
}

export function ScrollEnhancements({ pathname }: { pathname: string }) {
  const reducedMotion = useMediaMatch('(prefers-reduced-motion: reduce)');
  const smoothEligible = useMediaMatch('(min-width: 1100px) and (pointer: fine)');
  const overview = pathname === '/' || pathname === '/curriculum';

  useEffect(() => {
    if (navigator.userAgent?.includes('jsdom') || !overview || reducedMotion) return;
    let disposed = false;
    let dispose = () => {};
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapModule, triggerModule]) => {
      if (disposed) return;
      const gsap = gsapModule.default;
      const ScrollTrigger = triggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      const cleanups: (() => void)[] = [];
      for (const heading of document.querySelectorAll<HTMLElement>('[data-word-reveal]')) {
        const original = heading.textContent ?? '';
        if (!original.trim()) continue;
        heading.setAttribute('aria-label', original);
        heading.textContent = '';
        const spans: HTMLSpanElement[] = [];
        for (const word of original.split(/(\s+)/)) {
          if (/^\s+$/.test(word)) heading.append(document.createTextNode(word));
          else {
            const span = document.createElement('span');
            span.textContent = word;
            span.setAttribute('aria-hidden', 'true');
            span.className = 'reveal-word';
            heading.append(span);
            spans.push(span);
          }
        }
        const animation = gsap.from(spans, {
          y: 14, opacity: 0, duration: .38, stagger: .045, ease: 'power1.out',
          scrollTrigger: { trigger: heading, start: 'top 92%', once: true },
        });
        cleanups.push(() => {
          animation.scrollTrigger?.kill();
          animation.kill();
          heading.textContent = original;
          heading.removeAttribute('aria-label');
        });
      }
      const refresh = () => ScrollTrigger.refresh();
      void document.fonts?.ready.then(() => { if (!disposed) refresh(); });
      window.addEventListener('resize', refresh);
      dispose = () => {
        cleanups.forEach(cleanup => cleanup());
        window.removeEventListener('resize', refresh);
      };
    }).catch(() => {
      if (disposed) return;
      document.querySelectorAll<HTMLElement>('[data-word-reveal][aria-label]').forEach(heading => {
        heading.textContent = heading.getAttribute('aria-label');
        heading.removeAttribute('aria-label');
      });
    });
    return () => { disposed = true; dispose(); };
  }, [overview, pathname, reducedMotion]);

  useEffect(() => {
    if (navigator.userAgent?.includes('jsdom') || !overview || reducedMotion || !smoothEligible) return;
    let disposed = false;
    let dispose = () => {};
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(([gsapModule, triggerModule, lenisModule]) => {
      if (disposed) return;
      const gsap = gsapModule.default;
      const ScrollTrigger = triggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new lenisModule.default({
        autoRaf: false,
        prevent: node => Boolean(node.closest('.code-editor, .playground-preview, #curriculum-nav, .mobile-primary-nav, .drawer-backdrop, .global-backdrop')),
      });
      lenis.on('scroll', ScrollTrigger.update);
      const ticker = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(ticker);
      dispose = () => { gsap.ticker.remove(ticker); lenis.destroy(); };
    }).catch(() => {});
    return () => { disposed = true; dispose(); };
  }, [overview, pathname, reducedMotion, smoothEligible]);
  return null;
}
