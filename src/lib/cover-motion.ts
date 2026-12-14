import { animate, scroll, type AnimationPlaybackControls } from 'motion';

// Keep native input in charge. Ease through the remaining distance only
// when the gesture ends between the cover and the first story frame.
export function connectCover(link: HTMLAnchorElement, story: HTMLElement) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let transition: AnimationPlaybackControls | undefined;
  let idle = 0;
  let touchStart: number | undefined;
  let lastY = window.scrollY;

  function interrupt() {
    clearTimeout(idle);
    transition?.stop();
    transition = undefined;
  }

  function travel(to: number, fromLink = false) {
    interrupt();
    const start = window.scrollY;
    const fraction = Math.min(1, Math.abs(to - start) / innerHeight);
    transition = animate(start, to, {
      duration: 0.26 + 0.56 * fraction,
      ease: fromLink ? [0.42, 0, 0.16, 1] : [0.22, 0.48, 0.22, 1],
      onUpdate: (top) => window.scrollTo({ top, behavior: 'instant' }),
      onComplete: () => {
        transition = undefined;
        lastY = window.scrollY;
        if (fromLink) {
          if (location.hash !== link.hash) history.pushState(null, '', link.hash);
          story.focus({ preventScroll: true });
        }
      },
    });
  }

  link.addEventListener('click', (event) => {
    if (reduced.matches || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    travel(scrollY + story.getBoundingClientRect().top, true);
  });

  function settle(direction: number) {
    if (!direction || touchStart !== undefined || transition || reduced.matches) return;
    const gap = story.getBoundingClientRect().top;
    if (gap <= 1 || gap >= innerHeight - 1) return;
    const end = scrollY + gap;
    travel(direction > 0 ? end : Math.max(0, end - innerHeight));
  }

  addEventListener('scroll', () => {
    const delta = scrollY - lastY;
    lastY = scrollY;
    if (transition || touchStart !== undefined || !delta || reduced.matches) return;
    clearTimeout(idle);
    if (scrollY > 0 && scrollY < story.offsetTop) idle = window.setTimeout(() => settle(delta), 55);
  }, { passive: true });
  addEventListener('wheel', () => { if (transition) interrupt(); }, { passive: true });
  addEventListener('keydown', interrupt);
  addEventListener('pointerdown', interrupt);
  addEventListener('touchstart', () => {
    interrupt();
    touchStart = scrollY;
  }, { passive: true });
  function release() {
    const direction = scrollY - (touchStart ?? scrollY);
    touchStart = undefined;
    idle = window.setTimeout(() => settle(direction), 55);
  }
  addEventListener('touchend', release);
  addEventListener('touchcancel', release);
  reduced.addEventListener('change', interrupt);

  // Tie depth to scroll position so reversing the gesture reverses the reveal.
  if (!reduced.matches) {
    const parts = story.querySelectorAll<HTMLElement>('h2, .track, .story-copy');
    parts.forEach((el, i) => {
      scroll(animate(el, { y: [24 + i * 14, 0], opacity: [0.4, 1] }, { ease: 'easeOut' }), {
        target: story, offset: ['start end', 'start start'],
      });
    });
  }
}
