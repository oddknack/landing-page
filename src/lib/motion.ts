import { animate, hover, inView, press, scroll, spring, stagger } from 'motion';

function prefersReduced(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Play a juicy spring squash-and-stretch chomp on the Hero cobalt mascot.
 */
export function playMascotChomp(target: Element): void {
  if (prefersReduced()) return;
  animate(
    target,
    {
      scaleX: [1, 1.18, 0.88, 1.05, 1],
      scaleY: [1, 0.82, 1.14, 0.96, 1],
      rotate: [0, 8, -6, 2, 0],
    },
    { duration: 0.44, ease: [0.22, 1.35, 0.36, 1] }
  );
}

/**
 * Animate a floating comic pop sticker chip when chomping the mascot.
 */
export function playComicPopChip(chip: HTMLElement, rotDeg: number): void {
  if (prefersReduced()) {
    chip.remove();
    return;
  }
  const controls = animate(
    chip,
    {
      opacity: [0, 1, 1, 0],
      y: [14, -28, -56, -90],
      scale: [0.45, 1.16, 1.02, 0.9],
      rotate: [rotDeg - 10, rotDeg, rotDeg + 4, rotDeg + 8],
    },
    { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
  );
  controls.finished.then(() => chip.remove()).catch(() => chip.remove());
}

/**
 * Play a tactile 360-degree cheeky barrel-roll spin on the Cheeky Roll poster character.
 */
export function playCheekySpin(roller: Element): void {
  if (prefersReduced()) return;
  animate(
    roller,
    {
      rotate: [0, 190, 372, 360],
      scale: [1, 1.12, 0.94, 1],
      y: [0, -16, 4, 0],
    },
    { duration: 0.68, ease: [0.22, 1.28, 0.36, 1] }
  );
}

/**
 * Animate sticker bounce-settle when released or tidied.
 */
export function playStickerSettle(inner: Element): void {
  if (prefersReduced()) return;
  animate(
    inner,
    { scale: [1.08, 0.95, 1] },
    { type: spring, stiffness: 520, damping: 20 }
  );
}

/**
 * Initialize all page-wide Motion spring choreographies, scroll links, and micro-interactions.
 */
export function initStudioMotion(): void {
  const reduced = prefersReduced();
  const header = document.getElementById('site-header');
  if (header && (!reduced || document.querySelector('.game-main'))) {
    let previous = -1;
    scroll((_, { y }) => {
      const progress = Math.max(0, Math.min(1, y.current / 120));
      if (progress === previous) return;
      previous = progress;
      header.style.setProperty('--rail-progress', String(reduced ? Number(progress > 0) : 1 - (1 - progress) ** 2));
    });
  }

  if (reduced) return;

  // 1. Hero Entrance Choreography
  const mascotSpring = document.getElementById('hero-mascot-spring');
  if (mascotSpring) {
    animate(
      mascotSpring,
      { opacity: [0, 1], scale: [0.62, 1], rotate: [-14, 0] },
      { type: spring, stiffness: 340, damping: 16 }
    );
  }

  const letters = document.querySelectorAll('.letter-hop');
  if (letters.length > 0) {
    animate(
      letters,
      { opacity: [0, 1], y: [24, 0], scale: [0.82, 1] },
      {
        type: spring,
        stiffness: 420,
        damping: 19,
        delay: stagger(0.04, { startDelay: 0.1 }),
      }
    );

    // Individual bouncy letter hover
    hover('.letter-hop', (el) => {
      animate(el, { y: -11, scale: 1.07 }, { type: spring, stiffness: 520, damping: 16 });
      return () => {
        animate(el, { y: 0, scale: 1 }, { type: spring, stiffness: 420, damping: 20 });
      };
    });
  }

  const stickerInners = document.querySelectorAll('.sticker-inner');
  if (stickerInners.length > 0) {
    animate(
      stickerInners,
      { opacity: [0, 1], scale: [1.32, 1], y: [-14, 0] },
      {
        type: spring,
        stiffness: 380,
        damping: 18,
        delay: stagger(0.075, { startDelay: 0.24 }),
      }
    );
  }

  const heroCopyParts = document.querySelectorAll('.hero-headline, .hero-sub, .hero-actions');
  if (heroCopyParts.length > 0) {
    animate(
      heroCopyParts,
      { opacity: [0, 1], y: [20, 0] },
      {
        type: spring,
        stiffness: 320,
        damping: 24,
        delay: stagger(0.08, { startDelay: 0.18 }),
      }
    );
  }

  const oddBadge = document.querySelector('.highlight-odd');
  if (oddBadge) {
    animate(
      oddBadge,
      { scale: [0.8, 1.08, 1], rotate: [-5, -1.6] },
      { type: spring, stiffness: 420, damping: 15, delay: 0.32 }
    );
  }

  // 2. Scroll-Linked Cobalt Marquee Tape (cross-browser via Motion scroll())
  const tapeTrack = document.querySelector<HTMLElement>('.tape-track');
  if (tapeTrack) {
    scroll(animate(tapeTrack, { x: ['0%', '-26%'] }, { ease: 'linear' }));
  }

  // 3. Scroll-Linked Cheeky Roller Parallax Micro-Roll!
  const debutSection = document.getElementById('debut');
  const rollerParallax = document.getElementById('cheeky-roller-parallax');
  if (debutSection && rollerParallax) {
    scroll(
      animate(rollerParallax, { rotate: [-22, 22], x: [-14, 14] }, { ease: 'linear' }),
      {
        target: debutSection,
        offset: ['start end', 'end start'],
      }
    );
  }

  // 4. Section Entrance Choreography via inView()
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

  // Section heads
  document.querySelectorAll<HTMLElement>('.about-head, .debut-head, .manifesto-head, .devlog-head').forEach((head) => {
    inView(
      head,
      () => {
        animate(head, { opacity: [0, 1], y: [22, 0] }, { type: spring, stiffness: 320, damping: 24 });
      },
      { amount: 0.2 }
    );
  });

  // Who We Are cards + formula + milestones
  animateRevealGroup('.about-grid > *', { y: 30, staggerStep: 0.1 });
  animateRevealGroup('.formula-chip', { y: 16, staggerStep: 0.1, scaleFrom: 0.9 });
  animateRevealGroup('.milestone', { y: 18, staggerStep: 0.09, scaleFrom: 0.96 });

  // Cheeky Roll Showcase + Poster Slap + Roadmap
  const debutShowcase = document.querySelector<HTMLElement>('.debut-showcase');
  if (debutShowcase) {
    inView(
      debutShowcase,
      () => {
        animate(debutShowcase, { opacity: [0, 1], y: [30, 0], scale: [0.97, 1] }, { type: spring, stiffness: 280, damping: 24 });
        const poster = document.getElementById('cheeky-poster');
        if (poster) {
          animate(poster, { rotate: [-5, 0], scale: [0.92, 1] }, { type: spring, stiffness: 340, damping: 18, delay: 0.1 });
        }
        const steps = debutShowcase.querySelectorAll('.rm-step');
        if (steps.length > 0) {
          animate(steps, { opacity: [0, 1], y: [12, 0] }, { type: spring, stiffness: 380, damping: 22, delay: stagger(0.07, { startDelay: 0.18 }) });
        }
      },
      { amount: 0.14 }
    );
  }

  // Manifesto 3 Tilted Pillars (slap in staggered & restore natural card tilt!)
  const pillarGrid = document.querySelector<HTMLElement>('.pillar-grid');
  if (pillarGrid) {
    const cards = Array.from(pillarGrid.querySelectorAll<HTMLElement>('.pillar-card'));
    inView(
      pillarGrid,
      () => {
        cards.forEach((card, idx) => {
          const tilt = parseFloat(card.style.getPropertyValue('--p-tilt') || '0') || 0;
          animate(
            card,
            { opacity: [0, 1], y: [32, 0], scale: [0.93, 1], rotate: [tilt * 2.5, tilt] },
            { type: spring, stiffness: 310, damping: 20, delay: idx * 0.09 }
          );
        });
      },
      { amount: 0.15 }
    );

    // Tactile hover straightening & lift
    cards.forEach((card) => {
      const tilt = parseFloat(card.style.getPropertyValue('--p-tilt') || '0') || 0;
      hover(card, () => {
        animate(card, { y: -7, rotate: 0, scale: 1.02 }, { type: spring, stiffness: 420, damping: 20 });
        return () => {
          animate(card, { y: 0, rotate: tilt, scale: 1 }, { type: spring, stiffness: 360, damping: 22 });
        };
      });
    });
  }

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

  // 5. Tactile Spring Micro-Interactions (press & hover)
  press('.btn-tactile, .ctrl-btn, .swatch-btn', (el) => {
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
