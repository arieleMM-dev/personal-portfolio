import assert from 'node:assert/strict';
import test from 'node:test';
import { initMotionPreference, isAmbientPaused } from '../src/scripts/motion.ts';

function environment(storage) {
  const media = Object.assign(new EventTarget(), { matches: false });
  const document = Object.assign(new EventTarget(), {
    documentElement: { dataset: {} },
  });
  const window = new EventTarget();
  const values = { document, window, localStorage: storage, matchMedia: () => media };
  const originals = new Map(Object.keys(values).map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  Object.entries(values).forEach(([key, value]) => Object.defineProperty(globalThis, key, { configurable: true, value }));
  return {
    media,
    document,
    window,
    restore() {
      originals.forEach((descriptor, key) => {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else delete globalThis[key];
      });
    },
  };
}

test('restores persisted pause preference and notifies on system reduced-motion changes', () => {
  const data = new Map([['portfolio-motion', 'paused']]);
  const env = environment({ getItem: (key) => data.get(key) });
  let destroy;
  try {
    let notifications = 0;
    env.document.addEventListener('portfolio:motion-change', () => notifications++);
    destroy = initMotionPreference();
    assert.equal(isAmbientPaused(), true);
    env.media.matches = true;
    env.media.dispatchEvent(new Event('change'));
    assert.equal(notifications, 1);
    destroy();
    env.media.dispatchEvent(new Event('change'));
    assert.equal(notifications, 1);
  } finally {
    destroy?.();
    env.restore();
  }
});

test('blocked storage does not fail initialization and defaults to running', () => {
  const env = environment({
    getItem() {
      throw new Error('Storage blocked');
    },
  });
  let destroy;
  try {
    destroy = initMotionPreference();
    assert.equal(isAmbientPaused(), false);
  } finally {
    destroy?.();
    env.restore();
  }
});

test('returning from BFCache restores the stored motion preference and releases listeners on destroy', () => {
  const data = new Map([['portfolio-motion', 'running']]);
  const env = environment({ getItem: (key) => data.get(key) });
  let destroy;
  try {
    destroy = initMotionPreference();
    assert.equal(isAmbientPaused(), false);
    data.set('portfolio-motion', 'paused');
    env.window.dispatchEvent(Object.assign(new Event('pageshow'), { persisted: true }));
    assert.equal(isAmbientPaused(), true);
    destroy();
    data.set('portfolio-motion', 'running');
    env.window.dispatchEvent(Object.assign(new Event('pageshow'), { persisted: true }));
    assert.equal(isAmbientPaused(), true);
  } finally {
    destroy?.();
    env.restore();
  }
});
