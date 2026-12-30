import { translations } from '../../i18n';
import { projects, type ProjectId, type Project, type Language } from '../../data/work';

export function initProjectGallery() {
  const viewer = document.querySelector<HTMLElement>('[data-case-viewer]');
  const dialog = document.querySelector<HTMLDialogElement>('#work-modal');
  if (!viewer || !dialog) return () => {};

  const modal: HTMLDialogElement = dialog;
  const abort = new AbortController();
  const { signal } = abort;
  const activeProject: Project | undefined = projects[viewer.dataset.project as ProjectId];
  if (!activeProject?.gallery.length) return () => {};

  const screens = activeProject.gallery;
  const language = (): Language => (document.documentElement.lang === 'es' ? 'es' : 'en');

  // Inline viewer elements
  const inlineImage = viewer.querySelector<HTMLImageElement>('[data-viewer-image]')!;
  const inlineCounter = viewer.querySelector<HTMLElement>('[data-viewer-counter]')!;
  const inlineLabel = viewer.querySelector<HTMLElement>('[data-viewer-label]')!;
  const inlineCaption = viewer.querySelector<HTMLElement>('[data-viewer-caption]')!;
  const inlineThumbs = [...viewer.querySelectorAll<HTMLButtonElement>('[data-viewer-thumb]')];

  // Lightbox modal elements
  const modalImage = modal.querySelector<HTMLImageElement>('#modal-gallery-main-img')!;
  const viewport = modal.querySelector<HTMLElement>('#modal-gallery-viewport')!;
  const zoomButton = modal.querySelector<HTMLButtonElement>('#modal-gallery-zoom')!;
  const imageError = modal.querySelector<HTMLElement>('#modal-gallery-error')!;
  const modalCounter = modal.querySelector<HTMLElement>('#modal-gallery-counter')!;
  const modalDesc = modal.querySelector<HTMLElement>('#modal-gallery-context-desc')!;

  let index = 0;
  let zoomed = false;
  let returnFocus: HTMLElement | null = null;
  let previousOverflow = '';
  let touchStart: { x: number; y: number; id: number } | null = null;

  function formatCounter(current: number) {
    return `${String(current + 1).padStart(2, '0')} / ${String(screens.length).padStart(2, '0')}`;
  }

  function renderInline() {
    const lang = language();
    const item = screens[index];
    inlineImage.width = item.width;
    inlineImage.height = item.height;
    inlineImage.src = item.image;
    inlineImage.alt = item.description[lang];
    inlineCounter.textContent = formatCounter(index);
    inlineLabel.textContent = item.label[lang];
    inlineCaption.textContent = item.description[lang];
    inlineThumbs.forEach((button, i) => {
      const active = i === index;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function setZoom(value: boolean) {
    zoomed = value;
    viewport.classList.toggle('is-zoomed', value);
    zoomButton.setAttribute('aria-pressed', String(value));
    zoomButton.textContent = translations[language()][value ? 'work.gallery.reset' : 'work.gallery.zoom'];
    viewport.scrollTo({ left: 0, top: 0, behavior: 'instant' });
  }

  function settleModalImage() {
    viewport.classList.remove('is-loading');
    imageError.hidden = modalImage.naturalWidth > 0;
  }

  function renderModal() {
    const lang = language();
    const item = screens[index];
    setZoom(false);
    imageError.hidden = true;
    viewport.classList.add('is-loading');
    modalImage.width = item.width;
    modalImage.height = item.height;
    modalImage.src = item.image;
    modalImage.alt = item.description[lang];
    if (modalImage.complete) settleModalImage();
    modalCounter.textContent = `${formatCounter(index)} · ${item.label[lang]}`;
    modalDesc.textContent = item.description[lang];
  }

  function goTo(nextIndex: number) {
    index = (nextIndex + screens.length) % screens.length;
    renderInline();
    if (modal.open) renderModal();
  }

  function openModal(opener: HTMLElement) {
    returnFocus = opener;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modal.showModal();
    renderModal();
  }

  viewer.querySelector('[data-viewer-prev]')?.addEventListener('click', () => goTo(index - 1), { signal });
  viewer.querySelector('[data-viewer-next]')?.addEventListener('click', () => goTo(index + 1), { signal });
  inlineThumbs.forEach((button) => {
    button.addEventListener('click', () => goTo(Number(button.dataset.viewerThumb)), { signal });
  });
  viewer.querySelectorAll<HTMLElement>('[data-viewer-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => openModal(trigger), { signal });
  });

  modalImage.addEventListener('load', settleModalImage, { signal });
  modalImage.addEventListener('error', settleModalImage, { signal });
  zoomButton.addEventListener('click', () => setZoom(!zoomed), { signal });
  modal.querySelector('#modal-gallery-prev')?.addEventListener('click', () => goTo(index - 1), { signal });
  modal.querySelector('#modal-gallery-next')?.addEventListener('click', () => goTo(index + 1), { signal });
  modal.querySelector('#modal-gallery-back')?.addEventListener('click', () => modal.close(), { signal });
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  }, { signal });
  modal.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    returnFocus?.focus({ preventScroll: true });
  }, { signal });

  const bindSwipe = (target: HTMLElement, allow: () => boolean) => {
    target.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'touch' || !allow() || !event.isPrimary) return;
      touchStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
    }, { signal, passive: true });
    target.addEventListener('pointercancel', () => { touchStart = null; }, { signal });
    target.addEventListener('pointerup', (event) => {
      if (!touchStart || event.pointerId !== touchStart.id) return;
      const dx = event.clientX - touchStart.x;
      const dy = event.clientY - touchStart.y;
      touchStart = null;
      if (allow() && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        goTo(dx < 0 ? index + 1 : index - 1);
      }
    }, { signal, passive: true });
  };

  bindSwipe(viewport, () => !zoomed);
  const inlineFrame = viewer.querySelector<HTMLElement>('.case-viewer__frame');
  if (inlineFrame) bindSwipe(inlineFrame, () => true);

  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (modal.open && zoomed) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      if (!modal.open && !viewer.contains(document.activeElement)) return;
      event.preventDefault();
      goTo(event.key === 'ArrowRight' ? index + 1 : index - 1);
    }
  }, { signal });

  return () => {
    if (modal.open) modal.close();
    abort.abort();
  };
}
