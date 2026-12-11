import gsap from 'gsap';
import { PreloaderWebGL } from './preloaderWebGL';
import { isAmbientPaused } from '../motion';

const COUNTER_DURATION = 1.15;
const PRELOADER_FADE = 0.38;

export function initPreloader(onComplete: () => void) {
  const root = document.querySelector<HTMLElement>('[data-preloader]');
  const canvas = document.querySelector<HTMLCanvasElement>('[data-preloader-canvas]');
  const counter = document.querySelector<HTMLElement>('[data-preloader-counter]');
  const progressBar = document.querySelector<HTMLElement>('[data-preloader-progress-bar]');
  const uiWrap = document.querySelector<HTMLElement>('[data-preloader-ui]');
  const skipBtn = document.querySelector<HTMLElement>('[data-preloader-skip]');

  if (!root || !canvas || !counter) {
    onComplete();
    return () => {};
  }

  const background = [...document.querySelectorAll<HTMLElement>('.layout, [data-scroll-tracker], [data-back-to-top]')];
  function revealPage() {
    const moveFocus = root!.contains(document.activeElement);
    background.forEach(element => { element.inert = false; });
    if (moveFocus) document.querySelector<HTMLElement>('#main-content')?.focus({ preventScroll: true });
    root!.classList.add('is-hidden');
    root!.setAttribute('aria-hidden', 'true');
    root!.inert = true;
    document.body.classList.remove('is-loading');
    try { sessionStorage.setItem('portfolio-intro-seen', 'true'); } catch { /* Intro still works without storage. */ }
  }
  let seen = false;
  try { seen = sessionStorage.getItem('portfolio-intro-seen') === 'true'; } catch { /* First-visit behavior is the fallback. */ }
  if (seen || location.hash || isAmbientPaused() || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealPage();
    onComplete();
    return () => {};
  }

  document.body.classList.add('is-loading');
  background.forEach(element => { element.inert = true; });

  let webgl: PreloaderWebGL;
  try {
    webgl = new PreloaderWebGL(canvas);
    webgl.init();
  } catch {
    revealPage();
    onComplete();
    return () => {};
  }

  const counterState = { value: 0 };
  let fadeTriggered = false;
  const events = new AbortController();
  let released = false;
  function release() {
    if (released) return;
    released = true;
    webgl.destroy();
    events.abort();
  }

  const tl = gsap.timeline({
    onComplete: () => {
      release();
      revealPage();
      onComplete();
    },
  });

  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      tl.progress(1);
    }, { signal: events.signal });
  }
  document.querySelector('[data-skip-content]')?.addEventListener('click', () => tl.progress(1), { signal: events.signal });

  // Fast, direct boot counter straight into the 3D Hero (no blocking quote phase)
  tl.to(counterState, {
    value: 100,
    duration: COUNTER_DURATION,
    ease: 'power3.inOut',
    onUpdate: () => {
      const pct = Math.round(counterState.value);
      counter.textContent = `${pct}%`;
      if (progressBar) {
        progressBar.style.transform = `scaleX(${counterState.value / 100})`;
      }

      if (pct >= 88 && !fadeTriggered) {
        fadeTriggered = true;
        webgl.fadeOutRows();
      }
    },
  });

  tl.to([uiWrap, skipBtn].filter(Boolean), {
    autoAlpha: 0,
    duration: 0.22,
    ease: 'power2.inOut',
  });

  tl.to(
    root,
    {
      autoAlpha: 0,
      duration: PRELOADER_FADE,
      ease: 'power2.inOut',
    },
    '-=0.12',
  );

  return () => {
    tl.kill();
    release();
    document.body.classList.remove('is-loading');
    background.forEach(element => { element.inert = false; });
  };
}
