import gsap from 'gsap';
import { translations } from '../../data/translations';
import { isAmbientPaused } from '../motion';

export function initProjectHelix() {
  const section = document.querySelector<HTMLElement>('[data-project-helix]');
  const stageElement = section?.querySelector<HTMLOListElement>('[data-project-stage]');
  if (!section || !stageElement) return () => {};
  const root = section;
  const stage = stageElement;

  const slides = [...stage.querySelectorAll<HTMLElement>('[data-helix-slide]')];
  const cards = slides.map(slide => slide.querySelector<HTMLButtonElement>('[data-project-open]')!);
  const view = root.querySelector<HTMLButtonElement>('[data-project-view]')!;
  const viewLabel = view.querySelector('span')!;
  const prevBtn = root.querySelector<HTMLButtonElement>('[data-helix-prev]');
  const nextBtn = root.querySelector<HTMLButtonElement>('[data-helix-next]');
  const counterEl = root.querySelector<HTMLElement>('[data-helix-counter]');
  const dialog = document.querySelector<HTMLDialogElement>('#work-modal');
  const thoughtOverlay = root.querySelector<HTMLElement>('[data-project-thoughts]')!;
  const thoughts = [...thoughtOverlay.querySelectorAll<HTMLElement>('[data-project-thought]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const { signal } = events;
  const count = slides.length;
  const offset = (value: number, center: number) =>
    gsap.utils.wrap(-count / 2, count / 2, value - center);
  const orbit = { position: 0 };
  let selection = 0;
  let width = stage.clientWidth;
  let height = stage.clientHeight;
  let listRequested = false;
  let onScreen = false;
  let ticking = false;
  let entrance = 0;
  let entranceCenter = 0;
  let speed = 0;
  let holdUntil = 0;
  let thoughtClock = 0;
  let visibleThought = -1;
  let drag: { pointer: number; x: number; y: number; position: number; moving: boolean } | null = null;
  let suppressClickUntil = 0;

  function draw() {
    if (root.dataset.view !== 'helix') return;
    const radius = width * 0.43;
    const rise = Math.min(height * 0.185, width * 0.14 + 40);
    const depthRadius = Math.min(280, width * 0.38);
    slides.forEach((slide, index) => {
      const distance = offset(index, orbit.position);
      const angle = distance * Math.PI * 2 / count;
      const depth = Math.cos(angle);
      const side = Math.sin(angle);
      // The card wraps to the other end of the helix while it is fully behind the front row.
      const edge = gsap.utils.clamp(0, 1, (count / 2 - Math.abs(distance)) / 0.65);
      // Keep foreground cards fully opaque so rear cards never bleed through them;
      // express depth via shading (brightness) instead of semi-transparency.
      const shade = 0.24 + 0.76 * Math.pow((depth + 1) / 2, 1.35);
      const startingDistance = offset(index, entranceCenter);
      const delay = Math.abs(startingDistance) * 0.075 + (startingDistance > 0.5 ? 0.035 : 0);
      const reveal = gsap.utils.clamp(0, 1, (entrance - delay) / 0.74);
      const open = reveal * reveal * (3 - 2 * reveal);
      const frontOpacity = depth > -0.15 ? 1 : gsap.utils.clamp(0, 1, (depth + 0.85) / 0.7);
      const opacity = edge * edge * (3 - 2 * edge) * frontOpacity * open;
      const x = side * radius * (0.62 + 0.38 * open);
      const y = distance * rise * (0.64 + 0.36 * open) + (1 - open) * 72;
      const z = (depth - 1) * depthRadius - (1 - open) * 190;
      const turn = side * 51;
      const tilt = -3 + side * 3;
      slide.style.setProperty('--helix-transform', `translate3d(${x}px,${y}px,${z}px) rotateY(${turn}deg) rotateZ(${tilt}deg)`);
      slide.style.setProperty('--helix-opacity', String(opacity));
      slide.style.setProperty('--helix-shade', String(shade));
      slide.style.zIndex = String(Math.round(100 + depth * 100));
      slide.toggleAttribute('data-reachable', depth > -0.15 && opacity > 0.3);
      slide.toggleAttribute('data-distant', edge < 0.06 || opacity < 0.04);
    });
  }

  function drawThought(seconds: number, rotating: boolean) {
    if (rotating) thoughtClock += seconds;
    const cycle = 8.5;
    const phase = thoughtClock % cycle;
    const index = rotating && phase >= 3.9 && phase < 7.4
      ? Math.floor(thoughtClock / cycle) % thoughts.length
      : -1;
    if (index !== visibleThought) {
      thoughts.forEach((thought, i) => { thought.hidden = index !== i; });
      visibleThought = index;
    }
    if (index === -1) {
      thoughtOverlay.style.removeProperty('--thought-opacity');
      return;
    }
    const reveal = Math.min(1, (phase - 3.9) / 0.62, (7.4 - phase) / 0.62);
    const eased = reveal * reveal * (3 - 2 * reveal);
    thoughtOverlay.style.setProperty('--thought-opacity', String(eased));
    thoughtOverlay.style.setProperty('--thought-offset', `${(1 - eased) * 10}px`);
  }

  function select(position: number, force = false) {
    const index = gsap.utils.wrap(0, count, Math.round(position));
    if (index === selection && !force) return;
    selection = index;
    slides.forEach((slide, index) => {
      const active = index === selection;
      slide.dataset.current = String(active);
      cards[index].tabIndex = active || root.dataset.view === 'list' ? 0 : -1;
    });
    if (counterEl) {
      counterEl.textContent = `${String(selection + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;
    }
  }

  function tick(_time: number, delta: number) {
    const seconds = Math.min(delta, 40) / 1000;
    entrance = Math.min(1, entrance + seconds / 1.15);
    if (gsap.isTweening(orbit)) return;
    const focused = document.activeElement;
    const keyboard = focused instanceof HTMLElement && root.contains(focused) && focused.matches(':focus-visible');
    if (drag || keyboard || performance.now() < holdUntil) {
      speed = 0;
      drawThought(0, false);
    } else {
      const rhythm = (0.255 + Math.sin(orbit.position * Math.PI) * 0.035) * Math.min(1, entrance * 1.6);
      speed += (rhythm - speed) * (1 - Math.exp(-seconds * 2.7));
      orbit.position -= speed * seconds;
      select(orbit.position);
      drawThought(seconds, entrance >= 1);
    }
    draw();
  }

  function syncMotion() {
    const staticMotion = reduced.matches || isAmbientPaused();
    const canRun = root.dataset.view === 'helix' && !staticMotion;
    const animate = canRun && onScreen && !document.hidden && !dialog?.open;
    if (staticMotion) entrance = 1;
    if (!animate) {
      speed = 0;
      drawThought(0, false);
    }
    if (animate !== ticking) {
      ticking = animate;
      if (animate) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    }
    draw();
  }

  function goTo(position: number, focusCard = false) {
    select(position, true);
    drawThought(0, false);
    holdUntil = performance.now() + 1700;
    gsap.killTweensOf(orbit);
    const target = orbit.position + offset(selection, orbit.position);
    if (reduced.matches || isAmbientPaused() || root.dataset.view === 'list') {
      orbit.position = target;
      draw();
    } else {
      gsap.to(orbit, { position: target, duration: 0.74, ease: 'power3.out', onUpdate: draw });
    }
    if (focusCard) cards[selection].focus({ preventScroll: true });
  }

  function updateView() {
    const list = listRequested || reduced.matches;
    const previousFocus = document.activeElement;
    root.dataset.view = list ? 'list' : 'helix';
    width = stage.clientWidth;
    height = stage.clientHeight;
    view.hidden = reduced.matches;
    const key = list ? 'work.helixView' : 'work.indexView';
    const language = document.documentElement.lang === 'en' ? 'en' : 'es';
    viewLabel.dataset.i18n = key;
    viewLabel.textContent = translations[language][key];
    gsap.killTweensOf(orbit);
    select(selection, true);
    if (list) orbit.position = selection;
    syncMotion();
    if (reduced.matches && previousFocus === view) {
      cards[selection].focus({ preventScroll: true });
    }
  }

  view.addEventListener('click', () => { listRequested = !listRequested; updateView(); }, { signal });
  prevBtn?.addEventListener('click', () => goTo(selection - 1), { signal });
  nextBtn?.addEventListener('click', () => goTo(selection + 1), { signal });
  root.addEventListener('keydown', event => {
    if (root.dataset.view === 'list' || event.altKey || event.ctrlKey || event.metaKey) return;
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    goTo(selection + step, stage.contains(document.activeElement));
  }, { signal });

  stage.addEventListener('pointerdown', event => {
    if (root.dataset.view === 'list' || !event.isPrimary || event.button !== 0) return;
    drag = { pointer: event.pointerId, x: event.clientX, y: event.clientY, position: orbit.position, moving: false };
    suppressClickUntil = 0;
  }, { signal });
  window.addEventListener('pointermove', event => {
    if (!drag || drag.pointer !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moving) {
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy)) return;
      drag.moving = true;
      stage.setPointerCapture(event.pointerId);
      stage.dataset.dragging = 'true';
      gsap.killTweensOf(orbit);
    }
    orbit.position = drag.position - dx / Math.max(105, width * 0.22);
    draw();
  }, { signal, passive: true });
  const finishDrag = (event: PointerEvent) => {
    if (drag?.pointer !== event.pointerId) return;
    const gesture = drag;
    drag = null;
    delete stage.dataset.dragging;
    if (!gesture.moving) return;
    suppressClickUntil = performance.now() + 350;
    const dx = event.clientX - gesture.x;
    const nearest = Math.round(orbit.position);
    const deliberateSwipe = event.type === 'pointerup' && Math.abs(dx) > 34;
    goTo(deliberateSwipe && nearest === Math.round(gesture.position) ? nearest - Math.sign(dx) : nearest);
  };
  window.addEventListener('pointerup', finishDrag, { signal });
  window.addEventListener('pointercancel', finishDrag, { signal });
  stage.addEventListener('click', event => {
    if (event.detail > 0 && performance.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, { signal, capture: true });

  const resize = new ResizeObserver(() => {
    width = stage.clientWidth;
    height = stage.clientHeight;
    draw();
  });
  resize.observe(stage);
  const viewport = new IntersectionObserver(entries => {
    const entry = entries.at(-1);
    if (!entry) return;
    if (!entry.isIntersecting && !reduced.matches && !isAmbientPaused()) {
      entrance = 0;
      entranceCenter = selection;
      thoughtClock = 0;
    }
    onScreen = entry.isIntersecting && entry.intersectionRatio >= 0.12;
    syncMotion();
  }, { threshold: [0, 0.12] });
  viewport.observe(stage);
  const modalState = new MutationObserver(() => {
    if (dialog?.open) {
      gsap.killTweensOf(orbit);
      select(orbit.position);
    }
    syncMotion();
  });
  if (dialog) modalState.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  reduced.addEventListener('change', updateView, { signal });
  document.addEventListener('visibilitychange', syncMotion, { signal });
  document.addEventListener('portfolio:motion-change', syncMotion, { signal });
  updateView();
  return () => {
    events.abort();
    resize.disconnect();
    viewport.disconnect();
    modalState.disconnect();
    gsap.ticker.remove(tick);
    gsap.killTweensOf(orbit);
  };
}
