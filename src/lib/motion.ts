import { animate, hover, inView, press, scroll, spring, stagger } from 'motion';

function prefersReduced(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initStudioMotion(): void {
  if (prefersReduced()) return;

  const header = document.getElementById('site-header');
  if (header) {
    let previous = 0;
    scroll((_, { y }) => {
      const progress = Math.max(0, Math.min(1, y.current / 120));
      if (progress === previous) return;
      previous = progress;
      header.style.setProperty('--rail-progress', String(1 - (1 - progress) ** 2));
    });
  }

  const animateRevealGroup = (
    selector: string,
    opts?: { y?: number; staggerStep?: number; scaleFrom?: number }
  ) => {
    const nodes = document.querySelectorAll<HTMLElement>(selector);
    if (nodes.length === 0) return;
    const container = nodes[0].parentElement ?? nodes[0];
    inView(
      container,
      () => {
        animate(
          nodes,
          {
            opacity: [0, 1],
            y: [opts?.y ?? 26, 0],
            scale: [opts?.scaleFrom ?? 0.96, 1],
          },
          {
            type: spring,
            stiffness: 300,
            damping: 24,
            delay: opts?.staggerStep ? stagger(opts.staggerStep) : 0,
          }
        );
      },
      { amount: 0.12 }
    );
  };

  animateRevealGroup('.studio-home .cards > .card', { y: 20, staggerStep: 0.085, scaleFrom: 0.985 });
  const hero = document.querySelector<HTMLElement>('.studio-home .hero');
  const art = hero?.querySelector<HTMLElement>('.art');
  if (hero && art) {
    scroll(animate(art, { y: ['-1.5%', '1.5%'], scale: [1.04, 1.04] }, { ease: 'linear' }), {
      target: hero, offset: ['start end', 'end start'],
    });
  }
  inView('.studio-home .about', (node) => {
    animate(node, { opacity: [0.2, 1], y: [26, 0] }, { duration: 0.6, ease: [0.22, 1, 0.36, 1] });
  });

  // Subpage reveals (Cheeky Roll & Legal pages)
  const gameHero = document.querySelector<HTMLElement>('.game-hero, .legal-sheet');
  if (gameHero) {
    animate(gameHero, { opacity: [0, 1], y: [22, 0] }, { type: spring, stiffness: 300, damping: 24 });
  }
  animateRevealGroup('.worlds a', { y: 20, staggerStep: 0.09, scaleFrom: 0.98 });
  const sunset = document.querySelector<HTMLElement>('.game-hero .sunset');
  if (sunset && gameHero && matchMedia('(min-width: 801px)').matches) {
    scroll(animate(sunset, { y: ['-1.5%', '1.5%'], scale: [1.04, 1.04] }, { ease: 'linear' }), {
      target: gameHero, offset: ['start end', 'end start'],
    });
  }
  animateRevealGroup('.shot-card', { y: 24, staggerStep: 0.08, scaleFrom: 0.96 });

  // Studio Notes Accordion items & Signal Footer
  animateRevealGroup('.lab-accordion > details', { y: 20, staggerStep: 0.08, scaleFrom: 0.98 });

  const signalPanel = document.querySelector<HTMLElement>('.signal-panel');
  if (signalPanel) {
    inView(
      signalPanel,
      () => {
        animate(signalPanel, { opacity: [0, 1], y: [28, 0], scale: [0.98, 1] }, { type: spring, stiffness: 280, damping: 24 });
      },
      { amount: 0.12 }
    );
  }

  // Tactile Spring Micro-Interactions (press & hover)
  press('.btn-tactile, .ctrl-btn', (el) => {
    animate(el, { scale: 0.95 }, { type: spring, stiffness: 700, damping: 26 });
    return () => {
      animate(el, { scale: 1 }, { type: spring, stiffness: 520, damping: 18 });
    };
  });

  hover('.brand-chip', (el) => {
    animate(el, { rotate: -3, scale: 1.04 }, { type: spring, stiffness: 500, damping: 16 });
    return () => {
      animate(el, { rotate: 0, scale: 1 }, { type: spring, stiffness: 420, damping: 20 });
    };
  });
}
