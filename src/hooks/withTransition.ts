import { flushSync } from 'react-dom';

/** Runs a state update inside a browser view transition, or plainly where that is unsupported or unwanted. */
export function withTransition(update: () => void) {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || typeof document.startViewTransition !== 'function') {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}
