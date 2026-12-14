import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { translations } from '../../data/translations';
import { isAmbientPaused } from '../motion';

const STEP_HOLD_MS = 7500;

export function initProjectCarousel() {
  const root = document.querySelector<HTMLElement>('[data-project-carousel]');
  const stage = root?.querySelector<HTMLOListElement>('[data-project-stage]');
  if (!root || !stage) return () => {};

  // This component can start before the rest of the home animations.
  gsap.registerPlugin(ScrollTrigger);
  const slides = [...stage.querySelectorAll<HTMLElement>('[data-carousel-slide]')];
  const cards = slides.map(slide => slide.querySelector<HTMLAnchorElement>('[data-project-open]')!);
  const meters = slides.map(slide => slide.querySelector<HTMLElement>('.work__elapsed'));
  const viewBtn = root.querySelector<HTMLButtonElement>('[data-project-view]');
  const viewLabel = viewBtn?.querySelector('span');
  const captions = [...root.querySelectorAll<HTMLElement>('[data-caption]')];
  const showcase = root.querySelector<HTMLElement>('.work__showcase')!;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const { signal } = events;
  const count = slides.length;
  const orbit = { position: 0 };

  const offset = (value: number, center: number) =>
    gsap.utils.wrap(-count / 2, count / 2, value - center);

  let selection = 0;
  let width = stage.clientWidth;
  let listRequested = false;
  let onScreen = false;
  let hovered = false;
  let elapsedMs = 0;
  let ticking = false;
  let drag: { pointer: number; x: number; y: number; position: number; moving: boolean } | null = null;
  let suppressClickUntil = 0;

  const getLang = () => document.documentElement.lang === 'en' ? 'en' : 'es';

  function draw() {
    if (root!.dataset.view !== 'carousel') return;
    const radius = width * (width < 600 ? 0.52 : 0.396);
    const depthRadius = Math.min(240, width * 0.28);

    slides.forEach((slide, index) => {
      const distance = offset(index, orbit.position);
      const angle = (distance * Math.PI * 2) / count;
      const depth = Math.cos(angle);
      const side = Math.sin(angle);
      const absDist = Math.abs(distance);

      // Same horizontal axis (y = 0) with clean depth shading and zero foreground bleed-through.
      const x = side * radius;
      const z = (depth - 1) * depthRadius;
      const turn = -side * 29;
      const scale = 0.84 + 0.16 * Math.max(0, (depth + 1) / 2);
      const shade = 0.34 + 0.66 * Math.pow((depth + 1) / 2, 1.25);
      const frontOpacity = depth > -0.15 ? 1 : gsap.utils.clamp(0, 1, (depth + 0.7) / 0.55);

      slide.style.setProperty(
        '--carousel-transform',
        `translate3d(${x}px, 0px, ${z}px) rotateY(${turn}deg) scale(${scale})`,
      );
      slide.style.setProperty('--carousel-opacity', String(frontOpacity));
      slide.style.setProperty('--carousel-shade', String(shade));
      slide.style.zIndex = String(Math.round(100 + depth * 100));
      slide.toggleAttribute('data-reachable', depth > -0.15 && absDist < 1.85);
      slide.toggleAttribute('data-distant', frontOpacity < 0.05 && !slide.contains(document.activeElement));
    });
  }

  function select(position: number, force = false) {
    const index = gsap.utils.wrap(0, count, Math.round(position));
    if (index === selection && !force) return;
    selection = index;
    root!.dataset.feature = slides[index].dataset.projectId;
    slides.forEach((slide, i) => {
      const active = i === selection;
      slide.dataset.current = String(active);
      cards[i].tabIndex = active || root!.dataset.view === 'list' ? 0 : -1;
    });
    captions.forEach((caption, i) => {
      caption.toggleAttribute('inert', i !== selection);
      caption.dataset.active = String(i === selection);
    });
  }

  function stepTo(position: number, focusCard = false) {
    meters[selection]?.style.removeProperty('transform');
    select(position, true);
    elapsedMs = 0;

    gsap.killTweensOf(orbit);
    const target = orbit.position + offset(selection, orbit.position);
    if (reduced.matches || root!.dataset.view === 'list') {
      orbit.position = target;
      draw();
    } else {
      gsap.to(orbit, {
        position: target,
        duration: 0.82,
        ease: 'power3.inOut',
        onUpdate: draw,
      });
    }
    if (focusCard) {
      slides[selection].removeAttribute('data-distant');
      cards[selection].focus({ preventScroll: true });
    }
  }

  function tick(_time: number, delta: number) {
    if (gsap.isTweening(orbit) || drag) return;
    const focused = document.activeElement;
    const hasKeyboardFocus = focused instanceof HTMLElement && root!.contains(focused) && focused.matches(':focus-visible');
    if (hovered || hasKeyboardFocus || flight) return;

    elapsedMs += Math.min(delta, 80);
    const meter = meters[selection];
    if (meter) meter.style.transform = `scaleX(${elapsedMs / STEP_HOLD_MS})`;

    if (elapsedMs >= STEP_HOLD_MS) {
      stepTo(selection + 1);
    }
  }

  function syncTimer() {
    const canAdvance = root!.dataset.view === 'carousel' && !reduced.matches && !isAmbientPaused() && onScreen && !document.hidden;
    if (!canAdvance) {
      elapsedMs = 0;
      meters[selection]?.style.removeProperty('transform');
    }
    if (canAdvance !== ticking) {
      ticking = canAdvance;
      if (canAdvance) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    }
    draw();
  }

  function updateView() {
    const list = listRequested || reduced.matches;
    root!.dataset.view = list ? 'list' : 'carousel';
    if (list) stage!.removeAttribute('aria-describedby');
    else stage!.setAttribute('aria-describedby','carousel-help');
    width = stage!.clientWidth;
    if (viewBtn) {
      viewBtn.hidden = reduced.matches;
      const key = list ? 'work.carouselView' : 'work.indexView';
      if (viewLabel) {
        viewLabel.dataset.i18n = key;
        viewLabel.textContent = translations[getLang()][key];
      }
    }
    gsap.killTweensOf(orbit);
    orbit.position = selection;
    select(selection, true);
    syncTimer();
    ScrollTrigger.refresh(true);
  }

  // Clicking a side card brings it to the center first; clicking the active card opens its project page.
  cards.forEach((card, idx) => {
    card.addEventListener('click', event => {
      if (root!.dataset.view !== 'carousel' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (performance.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      if (idx !== selection) {
        event.preventDefault();
        event.stopImmediatePropagation();
        stepTo(idx);
      }
    }, { signal, capture: true });
  });

  // Measure both layouts once. Only the artwork travels, so focus and click
  // targets stay on the real controls and the carousel keeps its selection.
  const measure = () => {
    const box = showcase.getBoundingClientRect();
    return {
      height: box.height,
      items: cards.map((card, i) => {
        const rect = card.getBoundingClientRect();
        const style = getComputedStyle(slides[i]);
        return {
          x: rect.left - box.left + rect.width / 2,
          y: rect.top - box.top + rect.height / 2,
          w: rect.width, h: rect.height,
          opacity: Number(style.opacity), filter: style.filter,
        };
      }),
    };
  };
  let flight: gsap.core.Timeline | undefined;
  const finishFlight = () => flight?.progress(1);
  viewBtn?.addEventListener('click', () => {
    finishFlight();
    const animate = !reduced.matches && !isAmbientPaused();
    const before = animate ? measure() : null;
    listRequested = !listRequested;
    updateView();
    if (!before) return;

    const after = measure();
    const layer = document.createElement('div');
    layer.className = 'work__flight';
    layer.setAttribute('aria-hidden', 'true');
    showcase.append(layer);
    const content = [stage, root.querySelector<HTMLElement>('.work__captions')!];
    const direction = listRequested ? 1 : -1;
    const centerX = width / 2;
    const centerY = Math.min(before.height, after.height, width * .62) * .37;
    flight = gsap.timeline({ onComplete() {
      layer.remove();
      gsap.set(showcase, { clearProps: 'height,pointerEvents' });
      gsap.set(content, { clearProps: 'opacity' });
      flight = undefined;
      ScrollTrigger.refresh(true);
    } });
    gsap.set(showcase, { height: before.height, pointerEvents: 'none' });
    gsap.set(content, { opacity: 0 });
    flight.to(showcase, { height: after.height, duration: .87, ease: 'power3.inOut' }, 0);

    cards.forEach((card, i) => {
      const from = before.items[i], to = after.items[i];
      const art = card.firstElementChild!.cloneNode(true) as HTMLElement;
      layer.append(art);
      const position = (item: typeof from) => ({
        x: item.x - to.w / 2, y: item.y - to.h / 2,
        scaleX: item.w / to.w, scaleY: item.h / to.h,
        opacity: item.opacity, filter: item.filter,
      });
      const phase = (i - selection + count) % count;
      const angle = phase * 2 * Math.PI / count;
      const stagger = phase * .038;
      gsap.set(art, { width: to.w, height: to.h, ...position(from), zIndex: count - phase });
      flight!.to(art, {
        x: centerX - to.w / 2 + Math.sin(angle) * width * .14,
        y: centerY - to.h / 2 - Math.cos(angle) * centerY * .4,
        rotation: direction * (18 + phase * 9), scale: .48,
        opacity: .87, duration: .36, ease: 'power2.in',
      }, stagger).to(art, {
        ...position(to), rotation: 0, duration: .54, ease: 'power3.out',
      }, stagger + .36);
    });
    flight.to(content, { opacity: 1, duration: .23 }, .8)
      .to(layer, { opacity: 0, duration: .16 }, .87);
  }, { signal });
  window.addEventListener('resize', finishFlight, { signal });
  document.addEventListener('portfolio:motion-change', () => { finishFlight(); syncTimer(); }, { signal });

  root.addEventListener('keydown', event => {
    if (root!.dataset.view === 'list' || !showcase.contains(event.target as Node) || event.altKey || event.ctrlKey || event.metaKey) return;
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    stepTo(selection + step, true);
  }, { signal });

  showcase.addEventListener('pointerenter', event => { hovered = event.pointerType === 'mouse'; }, { signal });
  showcase.addEventListener('pointerleave', () => { hovered = false; }, { signal });

  stage.addEventListener('pointerdown', event => {
    if (root!.dataset.view === 'list' || !event.isPrimary || event.button !== 0) return;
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
      stage!.setPointerCapture(event.pointerId);
      stage!.dataset.dragging = 'true';
      gsap.killTweensOf(orbit);
    }
    orbit.position = drag.position - dx / Math.max(120, width * 0.24);
    draw();
  }, { signal, passive: true });

  const finishDrag = (event: PointerEvent) => {
    if (drag?.pointer !== event.pointerId) return;
    const gesture = drag;
    drag = null;
    delete stage!.dataset.dragging;
    if (!gesture.moving) return;
    suppressClickUntil = performance.now() + 350;
    const dx = event.clientX - gesture.x;
    const nearest = Math.round(orbit.position);
    const deliberateSwipe = event.type === 'pointerup' && Math.abs(dx) > 36;
    stepTo(deliberateSwipe && nearest === Math.round(gesture.position) ? nearest - Math.sign(dx) : nearest);
  };
  window.addEventListener('pointerup', finishDrag, { signal });
  window.addEventListener('pointercancel', finishDrag, { signal });

  const resize = new ResizeObserver(() => {
    width = stage!.clientWidth;
    draw();
  });
  resize.observe(stage);

  const viewport = new IntersectionObserver(entries => {
    const entry = entries.at(-1);
    if (!entry) return;
    onScreen = entry.isIntersecting && entry.intersectionRatio >= 0.15;
    syncTimer();
  }, { threshold: [0, 0.15] });
  viewport.observe(stage);


  reduced.addEventListener('change', () => { finishFlight(); updateView(); }, { signal });
  document.addEventListener('visibilitychange', syncTimer, { signal });

  updateView();
  return () => {
    finishFlight();
    events.abort();
    resize.disconnect();
    viewport.disconnect();
    gsap.ticker.remove(tick);
    gsap.killTweensOf(orbit);
  };
}
