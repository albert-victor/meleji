import logoUrl from '../assets/images/brand/new_logo.png';

/** Loader pulse time before the curtain lifts (matches N5 feel). */
const LOAD_HOLD_MS = 2400;
const LIFT_MS = 500;

function setLogos(scope = document) {
  scope.querySelectorAll('[data-exit-logo], [data-exit-logo-fs]').forEach((img) => {
    img.src = logoUrl;
    img.alt = '';
  });
}

function resetLoader(loader) {
  if (!loader) return;
  loader.classList.remove('is-playing', 'is-exiting', 'is-done');
}

function revealStage(stage) {
  if (!stage) return;
  stage.classList.add('eep-stage--revealed');
}

function resetStage(stage) {
  if (!stage) return;
  stage.classList.remove('eep-stage--revealed');
}

/**
 * Play loader (logo + N5 dots), then slide cream up and reveal page underneath.
 */
export function playExitLoader(loader, { stage, onLiftStart, onComplete } = {}) {
  if (!loader) return;

  resetLoader(loader);
  resetStage(stage);
  void loader.offsetWidth;
  loader.classList.add('is-playing');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hold = reduced ? 120 : LOAD_HOLD_MS;
  const lift = reduced ? 16 : LIFT_MS;

  window.setTimeout(() => {
    loader.classList.add('is-exiting');
    onLiftStart?.();
    revealStage(stage);
  }, hold);

  window.setTimeout(() => {
    loader.classList.remove('is-playing', 'is-exiting');
    loader.classList.add('is-done');
    onComplete?.();
  }, hold + lift);
}

function playCardVariant(root, id) {
  const card = root.querySelector(`[data-exit-variant="${id}"]`);
  const loader = card?.querySelector('[data-exit-loader]');
  const stage = card?.querySelector('[data-exit-stage]');
  playExitLoader(loader, { stage });
}

function playFullscreen(id) {
  const shell = document.querySelector(`[data-eep-fs="${id}"]`);
  const loader = shell?.querySelector('[data-exit-loader-fs]');
  if (!shell || !loader) return;

  shell.hidden = false;
  shell.inert = false;
  shell.removeAttribute('aria-hidden');
  shell.classList.remove('eep-fs--revealed');
  document.body.classList.add('is-eep-fullscreen');

  playExitLoader(loader, {
    stage: shell.querySelector('.eep-fs__page')?.parentElement === shell ? shell : null,
    onLiftStart: () => shell.classList.add('eep-fs--revealed'),
    onComplete: () => {
      document.body.classList.remove('is-eep-fullscreen');
      window.setTimeout(() => {
        resetLoader(loader);
        shell.classList.remove('eep-fs--revealed');
        shell.hidden = true;
        shell.inert = true;
        shell.setAttribute('aria-hidden', 'true');
      }, 400);
    },
  });
}

export function initEntryExitPreview() {
  const root = document.querySelector('[data-exit-preview]');
  if (!root) return;

  setLogos(document);

  playCardVariant(root, 'e2');

  root.querySelectorAll('[data-exit-loader]').forEach((loader) => {
    if (loader.dataset.exitLoader === 'e2') return;
    loader.classList.add('is-playing');
  });

  root.querySelectorAll('[data-exit-replay]').forEach((btn) => {
    btn.addEventListener('click', () => playCardVariant(root, btn.dataset.exitReplay));
  });

  root.querySelectorAll('[data-exit-fullscreen]').forEach((btn) => {
    btn.addEventListener('click', () => playFullscreen(btn.dataset.exitFullscreen));
  });
}