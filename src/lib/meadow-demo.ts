import { cue } from './cheeky-sound';

const game = document.querySelector<HTMLElement>('.delivery-game');
if (game) {
  const boards = Array.from(game.querySelectorAll<HTMLButtonElement>('.step-demo'));
  const moves = Array.from(game.querySelectorAll<HTMLButtonElement>('.instruction'));
  const status = game.querySelector<HTMLElement>('.game-status strong')!;
  const reset = game.querySelector<HTMLButtonElement>('.restart')!;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let busy = false;
  let nextStep = 0;
  let invalidSwipe = false;
  let timers: number[] = [];
  function show(index: number) {
    timers.forEach(clearTimeout);
    timers = [];
    busy = false;
    active = index;
    if (index === 0) nextStep = 0;
    boards[2].setAttribute('aria-label', finalTitle);
    game!.classList.remove('won');
    status.textContent = boards[index].getAttribute('aria-label')!;
    boards.forEach((board, i) => {
      board.hidden = i !== index;
      board.classList.remove('playing');
      board.removeAttribute('aria-disabled');
      if (i === index) moves[i].setAttribute('aria-current', 'step');
      else moves[i].removeAttribute('aria-current');
      moves[i].classList.toggle('done', i < index);
      moves[i].querySelector('.counter')!.textContent = i < index ? '✓' : '0' + (i + 1);
    });
  }

  function run(index: number) {
    if (busy) return;
    if (active === 3) {
      show(0);
      boards[0].focus({ preventScroll: true });
      return;
    }
    if (active !== index) return;
    if (index === 0) {
      nextStep = 0;
      document.dispatchEvent(new Event('oddknack:demo-start'));
    }
    busy = true;
    const board = boards[index];
    const duration = reduced.matches ? 90 : [1000, 1080, 1400][index];
    board.style.setProperty('--play-time', duration + 'ms');
    board.classList.add('playing');
    if (!reduced.matches) {
      if (index === 1) cue('sfx-roll');
      if (index === 0) {
        timers.push(window.setTimeout(() => cue('sfx-pickup'), duration * 0.38));
        timers.push(window.setTimeout(() => cue('sfx-pickup', 1.13), duration * 0.78));
      } else {
        timers.push(window.setTimeout(() => cue('sfx-deliver'), duration * (index === 1 ? 0.55 : 0.87)));
      }
    }
    timers.push(
      window.setTimeout(() => {
        nextStep = index === nextStep ? index + 1 : -1;
        const focusNext = document.activeElement === board;
        if (index < 2) {
          show(index + 1);
          if (focusNext) boards[index + 1].focus({ preventScroll: true });
          return;
        }
        busy = false;
        active = 3;
        if (nextStep === 3) document.dispatchEvent(new Event('oddknack:demo-complete'));
        status.textContent = '★★★  ' + game!.dataset.complete;
        game!.classList.add('won');
        moves[2].removeAttribute('aria-current');
        moves[2].classList.add('done');
        moves[2].querySelector('.counter')!.textContent = '✓';
        board.setAttribute('aria-label', reset.title);
        cue('sfx-win');
      }, duration),
    );
  }

  const finalTitle = boards[2].getAttribute('aria-label')!;
  reset.addEventListener('click', () => show(0));
  boards.forEach((board, i) => {
    moves[i].addEventListener('click', () => {
      show(i);
      run(i);
    });
    board.addEventListener('click', (e) => {
      if (i === 1 && e.detail > 0 && invalidSwipe) return;
      if (active !== 3 && i !== 1 && e.detail > 0) {
        const rect = board.querySelector('.pulse')!.getBoundingClientRect();
        if (Math.hypot(e.clientX - rect.x - rect.width / 2, e.clientY - rect.y - rect.height / 2) > rect.width * 0.72) return;
      }
      run(i);
    });
  });
  const swipe = boards[1];
  let start: { x: number; y: number } | null = null;
  swipe.addEventListener('pointerdown', (e) => {
    invalidSwipe = false;
    if (!e.isPrimary || active !== 1) return;
    swipe.setPointerCapture(e.pointerId);
    start = { x: e.clientX, y: e.clientY };
  });
  swipe.addEventListener('pointercancel', () => {
    start = null;
  });
  swipe.addEventListener('pointerup', (e) => {
    if (!start || !e.isPrimary) return;
    const dx = e.clientX - start.x;
    const dy = Math.abs(e.clientY - start.y);
    start = null;
    if (dx > 25 && dx > dy) run(1);
    else invalidSwipe = Math.max(Math.abs(dx), dy) > 12;
  });
  swipe.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      run(1);
    }
  });
}
