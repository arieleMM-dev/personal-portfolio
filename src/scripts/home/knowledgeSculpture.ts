import { isAmbientPaused } from '../motion';
import { sculptureShapes, particleCount as count, buildKnowledgeModel } from './knowledgeShapes';
import { advanceParticleOffset } from './knowledgeParticleMotion';

export function initKnowledgeSculpture() {
  const root = document.querySelector<HTMLButtonElement>('[data-particle-morph]');
  const canvas = root?.querySelector('canvas');
  const context = canvas?.getContext('2d');
  if (!root || !canvas || !context) return () => {};

  const events = new AbortController();
  const { signal } = events;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const models = sculptureShapes.map(buildKnowledgeModel);
  const points = models[0].map((p) => ({
    position: [...p.position],
    colorIndex: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    sx: 0,
    sy: 0,
    z: 0,
  }));
  const order = Array.from({ length: count }, (_, i) => i);
  const pointer = { x: 0, y: 0, active: false, movedAt: -Infinity };

  let active = 0;
  let elapsed = 0;
  let time = 0;
  let frame = 0;
  let last = 0;
  let visible = false;
  let disposed = false;
  let width = 1;
  let height = 1;
  let scale = 0;
  let tilt = 0.085;
  let rotation = 1;

  // Fit each silhouette including the nearest corner at maximum yaw.
  const framing: Record<(typeof sculptureShapes)[number], [number, number]> = {
    cloud: [0.49, 0.71],
    api: [0.49, 0.55],
    security: [0.64, 0.53],
    cache: [0.49, 0.53],
    containers: [0.51, 0.53],
    infrastructure: [0.58, 0.58],
    terminal: [0.49, 0.69],
    database: [0.63, 0.55],
  };

  const labels = root.querySelectorAll<HTMLElement>('[data-particle-name]');
  const dots = root.querySelectorAll('.knowledge-sculpture__dots i');

  function select(next: number) {
    active = next % models.length;
    elapsed = 0;
    root!.dataset.particleShape = String(active);
    labels.forEach((name, i) => { name.hidden = i !== active; });
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === active));
    wake();
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  }

  function wake() {
    stop();
    if (!disposed && visible && !document.hidden) {
      frame = requestAnimationFrame(draw);
    }
  }

  function draw(now: number) {
    frame = 0;
    if (disposed || !visible || document.hidden) return;

    const still = reduced.matches || isAmbientPaused();
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 30;
    last = now;

    if (!still) {
      time += dt;
      elapsed += dt;
      if (elapsed > 6.4 && now - pointer.movedAt > 1600 && !root!.matches(':focus-visible')) {
        select(active + 1);
        return;
      }
    }

    const gain = still ? 1 : 1 - Math.exp(-dt * 5.2);
    const swirl = still ? 0 : Math.sin(Math.PI * Math.min(1, elapsed / 1.25));
    const shape = sculptureShapes[active];
    rotation += ((shape === 'containers' ? 0.34 : 1) - rotation) * gain;
    const yaw = (-0.16 + (still ? 0 : Math.sin(time * 0.74) * 0.265 + swirl * 0.4)) * rotation;
    tilt += ((shape === 'database' ? 0.34 : 0.065) - tilt) * gain;
    const pitch = tilt + (still ? 0 : Math.sin(time * 0.63) * 0.072);

    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const centerY = height * 0.5;
    const [horizontal, vertical] = framing[shape];
    const fit = Math.min(width * horizontal, height * vertical);
    scale = scale ? scale + (fit - scale) * gain : fit;

    // Uncover the artwork after a click, even if the pointer stays over it.
    const idle = Math.max(0, now - pointer.movedAt - 120);
    const force = pointer.active ? Math.min(48, width * 0.11) * Math.exp(-idle / 280) : 0;
    const reach = Math.min(100, width * 0.25);

    context!.clearRect(0, 0, width, height);

    for (let i = 0; i < count; i++) {
      const p = points[i];
      const target = models[active][i].position;
      if (still || elapsed > 0.1 + (0.45 * (i % 31)) / 30) p.colorIndex = active;

      const response = gain * (1 - (swirl * 0.52 * (i % 17)) / 16);
      for (let axis = 0; axis < 3; axis++) {
        p.position[axis] += (target[axis] - p.position[axis]) * response;
      }

      const phase = i * 0.071 + time * 4;
      const spread = swirl * (0.08 + (0.14 * (i % 11)) / 10);
      const x = p.position[0] + spread * Math.cos(phase);
      const y = p.position[1] + spread * Math.sin(phase);
      const z = p.position[2];

      const rx = x * cy + z * sy;
      const rz = z * cy - x * sy;
      const ry = y * cp - rz * sp;
      p.z = rz * cp + y * sp;

      const perspective = 3.5 / (3.5 - p.z);
      const breathing = still ? 0 : Math.sin(time * 1.15 + i * 0.015) * 0.6;
      p.sx = width / 2 + rx * scale * perspective;
      p.sy = centerY + ry * scale * perspective + (still ? 0 : Math.sin(time * 0.8) * 4) + breathing;

      if (still) {
        p.x = 0;
        p.y = 0;
        p.vx = 0;
        p.vy = 0;
      } else if (force > 0.05 || Math.abs(p.x) + Math.abs(p.y) + Math.abs(p.vx) + Math.abs(p.vy) > 0.01) {
        advanceParticleOffset(p, p.sx - pointer.x, p.sy - pointer.y, reach, force, dt);
      }
    }

    order.sort((a, b) => points[a].z - points[b].z);

    for (const i of order) {
      const p = points[i];
      const dot = models[p.colorIndex][i];
      const pulse = dot.signal === undefined || still
        ? 0
        : Math.max(0, 1 - 8 * Math.abs(((dot.signal + time * 0.74) % 1) - 0.5));
      context!.globalAlpha = Math.max(0.45, Math.min(1, 0.82 + p.z * 0.31 + pulse));
      context!.fillStyle = pulse > 0.2 ? '#b5fff3' : dot.color;
      const radius = Math.max(1, scale / 112) * (1 + p.z * 0.18 + pulse * 0.82);
      context!.beginPath();
      context!.arc(p.sx + p.x, p.sy + p.y, radius, 0, Math.PI * 2);
      context!.fill();
    }

    context!.globalAlpha = 1;
    if (!canvas!.dataset.ready) canvas!.dataset.ready = 'true';
    if (!still) frame = requestAnimationFrame(draw);
  }

  root.addEventListener('click', () => select(active + 1), { signal });
  root.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const rect = canvas!.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
    pointer.movedAt = performance.now();
  }, { signal });

  const release = () => { pointer.active = false; };
  root.addEventListener('pointerleave', release, { signal });
  root.addEventListener('pointercancel', release, { signal });
  window.addEventListener('blur', release, { signal });

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  observer.observe(canvas);

  const resize = new ResizeObserver(() => {
    scale = 0;
    width = canvas!.clientWidth;
    height = canvas!.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas!.width = Math.round(width * dpr);
    canvas!.height = Math.round(height * dpr);
    context!.setTransform(dpr, 0, 0, dpr, 0, 0);
    wake();
  });
  resize.observe(canvas);

  document.addEventListener('visibilitychange', wake, { signal });
  document.addEventListener('portfolio:motion-change', wake, { signal });
  reduced.addEventListener('change', wake, { signal });

  select(0);

  return () => {
    disposed = true;
    stop();
    events.abort();
    observer.disconnect();
    resize.disconnect();
  };
}
