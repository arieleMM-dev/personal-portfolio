import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { translations } from '../../data/translations';
import { isAmbientPaused } from '../motion';

// This avoids a plain address in the initial HTML, not extraction by advanced bots.
function getContactEmail() {
  const local = ['arielmorillo', 'ct'].join('.');
  const domain = ['gmail', 'com'].join('.');
  return local + '@' + domain;
}

export function initPortfolioInteractions() {
  const abort = new AbortController();
  const signal = abort.signal;
  document.querySelectorAll('.career details').forEach(item => {
    item.addEventListener('transitionend', event => {
      if ((event as TransitionEvent).propertyName === 'block-size') ScrollTrigger.refresh();
    }, { signal });
    item.addEventListener('toggle', () => ScrollTrigger.refresh(), { signal });
  });

  // Damped, small pointer depth. Uses the existing GSAP ticker, not another render loop.
  const pointerMotion = gsap.matchMedia();
  pointerMotion.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
    const pointerEvents = new AbortController();
    document.querySelectorAll<HTMLElement>('[data-project-visual]').forEach(visual => {
      const media = visual.querySelector<HTMLElement>('[data-project-media]');
      if (!media) return;
      const rotateX = gsap.quickTo(media, 'rotationX', { duration: 1, ease: 'power3.out' });
      const rotateY = gsap.quickTo(media, 'rotationY', { duration: 1, ease: 'power3.out' });
      visual.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse' || isAmbientPaused()) return;
        const bounds = visual.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
        const y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
        rotateX(-y * 2.5);
        rotateY(x * 3.5);
      }, { signal: pointerEvents.signal, passive: true });
      visual.addEventListener('pointerleave', () => { rotateX(0); rotateY(0); }, { signal: pointerEvents.signal });
    });
    return () => {
      pointerEvents.abort();
    };
  });

  const feedback = document.querySelector<HTMLElement>('[data-copy-feedback]');
  let feedbackTimer: ReturnType<typeof setTimeout> | undefined;
  document.querySelector<HTMLButtonElement>('[data-copy-email]')?.addEventListener('click', () => {
    const email = getContactEmail();
    const lang = document.documentElement.lang === 'es' ? 'es' : 'en';
    const copy = navigator.clipboard?.writeText(email) ?? Promise.reject(new Error('Clipboard unavailable'));
    void copy.then(() => {
      if (feedback) feedback.textContent = `${email} · ${translations[lang]['contact.copied']}`;
    }).catch(() => {
      if (feedback) feedback.textContent = `${email} · ${translations[lang]['contact.copyError']}`;
    });
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => { if (feedback) feedback.textContent = ''; }, 7000);
  }, { signal });
  document.querySelector<HTMLButtonElement>('[data-compose-email]')?.addEventListener('click', () => {
    window.location.href = 'mailto:' + getContactEmail();
  }, { signal });
  document.addEventListener('portfolio:language-change', () => {
    if (feedback) feedback.textContent = '';
    ScrollTrigger.refresh();
  }, { signal });
  return () => {
    abort.abort();
    pointerMotion.revert();
    clearTimeout(feedbackTimer);
  };
}
