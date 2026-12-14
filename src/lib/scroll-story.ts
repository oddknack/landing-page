// Let the browser handle scrolling. Only pin a stage when its content fits.
export function scrollStory(stage: HTMLElement, render: (progress: number, previous: number) => void) {
  const frame = stage.parentElement!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let previous = -1;
  let pending = false;

  function update() {
    pending = false;
    if (!frame.hasAttribute('data-pinned')) return;
    const distance = frame.offsetHeight - stage.offsetHeight;
    if (distance <= 0) return;
    const progress = Math.min(1, Math.max(0, -frame.getBoundingClientRect().top / distance));
    if (progress !== previous) render(progress, previous);
    previous = progress;
  }

  function measure() {
    // Measure the stacked captions in their compact layout, not the static fallback.
    frame.toggleAttribute('data-pinned', !reduced.matches);
    const pin = !reduced.matches && stage.offsetHeight <= innerHeight + 1;
    frame.toggleAttribute('data-pinned', pin);
    if (!pin) previous = -1;
    update();
  }

  addEventListener('scroll', () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }, { passive: true });
  new ResizeObserver(measure).observe(stage);
  reduced.addEventListener('change', measure);
  addEventListener('resize', measure);
  measure();
}
