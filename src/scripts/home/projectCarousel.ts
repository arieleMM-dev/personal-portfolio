import gsap from 'gsap';
import { translations } from '../../data/translations';
import { projects, projectOrder, type Language, type Project } from '../../data/work';

const STEP_HOLD_MS = 4800;

export function initProjectCarousel() {
  const root = document.querySelector<HTMLElement>('[data-project-carousel]');
  const stage = root?.querySelector<HTMLOListElement>('[data-project-stage]');
  if (!root || !stage) return () => {};

  const slides = [...stage.querySelectorAll<HTMLElement>('[data-carousel-slide]')];
  const cards = slides.map(slide => slide.querySelector<HTMLButtonElement>('[data-project-open]')!);
  const viewBtn = root.querySelector<HTMLButtonElement>('[data-project-view]');
  const viewLabel = viewBtn?.querySelector('span');
  const prevBtn = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const nextBtn = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const counterEl = root.querySelector<HTMLElement>('[data-carousel-counter]');
  const progressBar = root.querySelector<HTMLElement>('[data-carousel-progress]');
  const infoPanel = root.querySelector<HTMLElement>('[data-carousel-spotlight]');
  const infoStatus = infoPanel?.querySelector<HTMLElement>('[data-spotlight-status]');
  const infoTitle = infoPanel?.querySelector<HTMLElement>('[data-spotlight-title]');
  const infoShort = infoPanel?.querySelector<HTMLElement>('[data-spotlight-short]');
  const infoTraits = infoPanel?.querySelector<HTMLElement>('[data-spotlight-traits]');
  const infoRepo = infoPanel?.querySelector<HTMLAnchorElement>('[data-spotlight-repo]');
  const infoOpen = infoPanel?.querySelector<HTMLButtonElement>('[data-spotlight-open]');
  const dialog = document.querySelector<HTMLDialogElement>('#work-modal');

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

  const getLang = (): Language => (document.documentElement.lang === 'en' ? 'en' : 'es');

  function updateSpotlight() {
    const id = projectOrder[selection];
    const project: Project = projects[id];
    const lang = getLang();
    if (!project) return;

    if (counterEl) {
      counterEl.textContent = `${String(selection + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;
    }
    if (infoStatus) infoStatus.textContent = translations[lang][`work.status.${project.status}`];
    if (infoTitle) infoTitle.textContent = project.displayTitle[lang];
    if (infoShort) infoShort.textContent = project.short[lang];
    if (infoTraits) {
      const traits = project.evidence?.[lang] ?? project.tags.slice(0, 4);
      infoTraits.replaceChildren(...traits.map(item => {
        const li = document.createElement('li');
        li.textContent = item;
        return li;
      }));
    }
    if (infoRepo) {
      if (project.repoUrl) {
        infoRepo.href = project.repoUrl;
        infoRepo.hidden = false;
      } else {
        infoRepo.hidden = true;
      }
    }
    if (infoOpen) {
      infoOpen.dataset.projectOpen = id;
    }
  }

  function draw() {
    if (root!.dataset.view !== 'carousel') return;
    const radius = Math.min(420, Math.max(150, width * 0.36));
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
      const turn = -side * 34;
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
      slide.toggleAttribute('data-distant', frontOpacity < 0.05);
    });
  }

  function select(position: number, force = false) {
    const index = gsap.utils.wrap(0, count, Math.round(position));
    if (index === selection && !force) return;
    selection = index;
    slides.forEach((slide, i) => {
      const active = i === selection;
      slide.dataset.current = String(active);
      cards[i].tabIndex = active || root!.dataset.view === 'list' ? 0 : -1;
    });
    updateSpotlight();
  }

  function stepTo(position: number, focusCard = false) {
    select(position, true);
    elapsedMs = 0;
    if (progressBar) progressBar.style.transform = 'scaleX(0)';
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
    if (focusCard) cards[selection].focus({ preventScroll: true });
  }

  function tick(_time: number, delta: number) {
    if (gsap.isTweening(orbit) || drag) return;
    const focused = document.activeElement;
    const hasKeyboardFocus = focused instanceof HTMLElement && root!.contains(focused) && focused.matches(':focus-visible');
    if (hovered || hasKeyboardFocus) return;

    elapsedMs += Math.min(delta, 80);
    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(1, elapsedMs / STEP_HOLD_MS)})`;
    }
    if (elapsedMs >= STEP_HOLD_MS) {
      stepTo(selection + 1);
    }
  }

  function syncTimer() {
    const canAdvance = root!.dataset.view === 'carousel' && !reduced.matches && onScreen && !document.hidden && !dialog?.open;
    if (!canAdvance) {
      elapsedMs = 0;
      if (progressBar) progressBar.style.transform = 'scaleX(0)';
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
  }

  // Clicking a side card brings it to the center first; clicking the active card opens the modal.
  cards.forEach((card, idx) => {
    card.addEventListener('click', event => {
      if (root!.dataset.view !== 'carousel') return;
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

  viewBtn?.addEventListener('click', () => { listRequested = !listRequested; updateView(); }, { signal });
  prevBtn?.addEventListener('click', () => stepTo(selection - 1), { signal });
  nextBtn?.addEventListener('click', () => stepTo(selection + 1), { signal });

  root.addEventListener('keydown', event => {
    if (root!.dataset.view === 'list' || event.altKey || event.ctrlKey || event.metaKey) return;
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    stepTo(selection + step, stage!.contains(document.activeElement));
  }, { signal });

  const pauseZone = [stage, infoPanel].filter((el): el is HTMLElement => Boolean(el));
  pauseZone.forEach(zone => {
    zone.addEventListener('pointerenter', () => { hovered = true; }, { signal });
    zone.addEventListener('pointerleave', () => { hovered = false; }, { signal });
  });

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

  const modalState = new MutationObserver(() => { syncTimer(); });
  if (dialog) modalState.observe(dialog, { attributes: true, attributeFilter: ['open'] });

  reduced.addEventListener('change', updateView, { signal });
  document.addEventListener('visibilitychange', syncTimer, { signal });
  document.addEventListener('portfolio:language-change', () => {
    updateSpotlight();
    if (viewBtn && viewLabel) {
      const key = root!.dataset.view === 'list' ? 'work.carouselView' : 'work.indexView';
      viewLabel.textContent = translations[getLang()][key];
    }
  }, { signal });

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
