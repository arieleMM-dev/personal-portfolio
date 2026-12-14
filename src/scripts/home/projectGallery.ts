import { translations } from '../../data/translations';
import { projects, type ProjectId, type Project, type Language } from '../../data/work';

export function initProjectGallery() {
  const dialog = document.querySelector<HTMLDialogElement>('#work-modal');
  if (!dialog) return () => {};
  const modal: HTMLDialogElement = dialog;
  const abort = new AbortController();
  const signal = abort.signal;
  const image = modal.querySelector<HTMLImageElement>('#modal-gallery-main-img')!;
  const thumbnails = modal.querySelector<HTMLElement>('#modal-gallery-thumbs')!;
  const viewport = modal.querySelector<HTMLElement>('#modal-gallery-viewport')!;
  const zoomButton = modal.querySelector<HTMLButtonElement>('#modal-gallery-zoom')!;
  const imageError = modal.querySelector<HTMLElement>('#modal-gallery-error')!;
  const progress = modal.querySelector<HTMLElement>('#modal-gallery-progress')!;
  let zoomed = false;
  let touchStart: { x: number; y: number; id: number } | null = null;
  const activeProject: Project = projects[modal.dataset.project as ProjectId];
  let index = 0;
  let returnFocus: HTMLElement | null = null;
  let previousOverflow = '';
  const language = (): Language => document.documentElement.lang === 'es' ? 'es' : 'en';
  const setText = (selector: string, value: string) => {
    const el = modal.querySelector<HTMLElement>(selector);
    if (el) el.textContent = value;
  };

  function setZoom(value: boolean) {
    zoomed = value;
    viewport.classList.toggle('is-zoomed', value);
    zoomButton.setAttribute('aria-pressed', String(value));
    zoomButton.textContent = translations[language()][value ? 'work.gallery.reset' : 'work.gallery.zoom'];
    viewport.scrollTo({ left: 0, top: 0, behavior: 'instant' });
  }
  function settleImage() {
    viewport.classList.remove('is-loading');
    imageError.hidden = image.naturalWidth > 0;
  }
  image.addEventListener('load', settleImage, { signal });
  image.addEventListener('error', settleImage, { signal });
  zoomButton.addEventListener('click', () => setZoom(!zoomed), { signal });

  function renderImage() {
    if (!activeProject?.gallery.length) return;
    const item = activeProject.gallery[index];
    const description = item.description[language()];
    setZoom(false);
    imageError.hidden = true;
    viewport.classList.add('is-loading');
    image.width = item.width;
    image.height = item.height;
    image.src = item.image;
    if (image.complete) settleImage();
    progress.style.transform = `scaleX(${(index + 1) / activeProject.gallery.length})`;
    image.alt = description;
    setText('#modal-gallery-context-desc', description);
    setText('#modal-gallery-counter', `${String(index + 1).padStart(2, '0')} / ${String(activeProject.gallery.length).padStart(2, '0')}`);
    thumbnails.querySelectorAll<HTMLButtonElement>('button').forEach((button, i) => {
      button.classList.toggle('is-active', i === index);
      button.setAttribute('aria-pressed', String(i === index));
      button.setAttribute('aria-label', activeProject.gallery[i].description[language()]);
      if (i === index) {
        const left = button.offsetLeft - thumbnails.offsetLeft;
        if (left < thumbnails.scrollLeft || left + button.offsetWidth > thumbnails.scrollLeft + thumbnails.clientWidth) {
          thumbnails.scrollTo({ left: Math.max(0, left - thumbnails.clientWidth / 2 + button.offsetWidth / 2), behavior: 'instant' });
        }
      }
    });
  }

  document.querySelectorAll<HTMLAnchorElement>('a[data-screen]').forEach(link=>{
    link.addEventListener('click',event=>{
      if(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      index=Number(link.dataset.screen);
      returnFocus=link;
      previousOverflow=document.body.style.overflow;
      document.body.style.overflow='hidden';
      modal.showModal();
      renderImage();
    },{signal});
  });
  modal.querySelector('#modal-gallery-back')?.addEventListener('click',()=>modal.close(),{signal});
  modal.addEventListener('click',event=>{if(event.target===modal)modal.close();},{signal});
  modal.addEventListener('close',()=>{
    document.body.style.overflow=previousOverflow;
    returnFocus?.focus({preventScroll:true});
  },{signal});

  function navigate(direction: number) {
    const count = activeProject?.gallery.length ?? 0;
    if (!count) return;
    index = (index + direction + count) % count;
    renderImage();
  }
  modal.querySelector('#modal-gallery-prev')?.addEventListener('click', () => navigate(-1), { signal });
  modal.querySelector('#modal-gallery-next')?.addEventListener('click', () => navigate(1), { signal });
  thumbnails.addEventListener('click', event => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('button[data-index]');
    if (!button) return;
    index = Number(button.dataset.index);
    renderImage();
  }, { signal });
  // Keep vertical scrolling and native pinch zoom; horizontal swipes only change
  // screens when the image is not enlarged.
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch' || zoomed || !event.isPrimary) return;
    touchStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
  }, { signal, passive: true });
  viewport.addEventListener('pointercancel', () => { touchStart = null; }, { signal });
  viewport.addEventListener('pointerup', event => {
    if (!touchStart || event.pointerId !== touchStart.id) return;
    const dx = event.clientX - touchStart.x;
    const dy = event.clientY - touchStart.y;
    touchStart = null;
    if (!zoomed && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) navigate(dx < 0 ? 1 : -1);
  }, { signal, passive: true });
  modal.addEventListener('keydown', event => {
    if (zoomed || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      navigate(event.key === 'ArrowRight' ? 1 : -1);
    }
  }, { signal });
  return () => {
    if (modal.open) modal.close();
    abort.abort();
  };
}
