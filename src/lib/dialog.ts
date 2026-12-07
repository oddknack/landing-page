/**
 * Modern Web Guidance compliant native <dialog> helper:
 * - Supports closedby="any" with Safari bounding-box backdrop fallback
 * - Supports top-layer exit animation fallback via [data-closing] when `overlay` or discrete `display` transition is unsupported
 */

let supportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

export async function closeDialogSmoothly(dialog: HTMLDialogElement): Promise<void> {
  if (!dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 1200)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }

  dialog.close();
}

export function wireDialog(dialog: HTMLDialogElement): void {
  // Animate Esc / native light-dismiss requests via closeDialogSmoothly
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    void closeDialogSmoothly(dialog);
  });

  // Explicit close buttons inside dialog
  dialog.querySelectorAll<HTMLButtonElement>('[data-dialog-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      void closeDialogSmoothly(dialog);
    });
  });

  // Fallback for browsers without native `closedby` attribute support (e.g., Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (inside) return;
      void closeDialogSmoothly(dialog);
    });
  }
}
