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
  let invalidSwipe = false;
  let timers: number[] = [];
  function show(index: number) {
    timers.forEach(clearTimeout);
    timers = [];
    busy = false;
    active = index;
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
    busy = true;
    const board = boards[index];
    const duration = reduced.matches ? 90 : index === 2 ? 1350 : 800;
    board.style.setProperty('--play-time', duration + 'ms');
    board.classList.add('playing');
    if (index === 2) {
      cue('sfx-roll');
      if (!reduced.matches) timers.push(window.setTimeout(() => cue('sfx-deliver'), duration * 0.59));
    } else {
      cue('sfx-pickup', index ? 1.13 : 1);
    }
    timers.push(
      window.setTimeout(() => {
        const focusNext = document.activeElement === board;
        if (index < 2) {
          show(index + 1);
          if (focusNext) boards[index + 1].focus({ preventScroll: true });
          return;
        }
        busy = false;
        active = 3;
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
      if (i === 2 && e.detail > 0 && invalidSwipe) return;
      if (i < 2 && e.detail > 0) {
        const rect = board.getBoundingClientRect();
        const x = ((e.clientX - rect.left) * 420) / rect.width;
        const y = ((e.clientY - rect.top) * 210) / rect.height;
        if (Math.hypot(x - (i === 0 ? 82 : 146), y - 82) > 49) return;
      }
      run(i);
    });
  });
  const end = boards[2];
  let start: { x: number; y: number } | null = null;
  end.addEventListener('pointerdown', (e) => {
    invalidSwipe = false;
    if (!e.isPrimary || active !== 2) return;
    end.setPointerCapture(e.pointerId);
    start = { x: e.clientX, y: e.clientY };
  });
  end.addEventListener('pointercancel', () => {
    start = null;
  });
  end.addEventListener('pointerup', (e) => {
    if (!start || !e.isPrimary) return;
    const dx = e.clientX - start.x;
    const dy = Math.abs(e.clientY - start.y);
    start = null;
    if (dx > 25 && dx > dy) run(2);
    else invalidSwipe = Math.max(Math.abs(dx), dy) > 12;
  });
  end.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      run(2);
    }
  });
}
