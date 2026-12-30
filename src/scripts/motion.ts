const MOTION_STORAGE_KEY = 'portfolio-motion';

export function isAmbientPaused(): boolean {
  return document.documentElement.dataset.motion === 'paused';
}

function readSavedMotion(): 'paused' | 'running' | null {
  try {
    const value = localStorage.getItem(MOTION_STORAGE_KEY);
    return value === 'paused' || value === 'running' ? value : null;
  } catch {
    /* Storage can be unavailable in private or restricted contexts. */
    return null;
  }
}

/** Synchronizes decorative motion with system reduced-motion and any stored preference. */
export function initMotionPreference() {
  const abort = new AbortController();
  const media = matchMedia('(prefers-reduced-motion: reduce)');

  const syncFromStorage = () => {
    const saved = readSavedMotion();
    if (saved) document.documentElement.dataset.motion = saved;
    else delete document.documentElement.dataset.motion;
  };

  const notify = () => {
    document.dispatchEvent(new CustomEvent('portfolio:motion-change'));
  };

  syncFromStorage();
  media.addEventListener('change', notify, { signal: abort.signal });
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    syncFromStorage();
    notify();
  }, { signal: abort.signal });

  return () => abort.abort();
}
