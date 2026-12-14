import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createHeroEnvironment } from './hero/environment';
import { createVideoCube, VIDEO_CUBE } from './hero/videoCube';
import { createHeroVideo, selectHeroVideo } from './hero/videoSource';
import { createCityscape } from './hero/cityscape';
import { HERO_PALETTE } from './hero/palette';
import { getHeartbeat } from './hero/heartbeat';
import { createDataParticles } from './hero/particles';
import { createHeroCameraRig, getHeroObjectScale } from './hero/cameraRig';
import { isAmbientPaused } from '../motion';

export interface HeroSceneController {
  destroy(): void;
  setScrollProgress(progress: number): void;
}

/** Browser-only entry point. No DOM text, layout or navigation is owned here. */
export async function initHeroScene(canvas: HTMLCanvasElement): Promise<HeroSceneController | null> {
  const normals = await new THREE.TextureLoader().loadAsync(
    `${import.meta.env.BASE_URL}assets/hero/waternormals.jpg`,
  );
  if (!canvas.isConnected) {
    normals.dispose();
    return null;
  }
  normals.wrapS = normals.wrapT = THREE.RepeatWrapping;
  normals.colorSpace = THREE.NoColorSpace;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: false, powerPreference: 'high-performance' });
  } catch (error) {
    normals.dispose();
    canvas.dataset.webglUnavailable = 'true';
    console.warn('Hero: WebGL unavailable; keeping the CSS background.', error);
    return null;
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.setClearColor(HERO_PALETTE.fog);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(HERO_PALETTE.fog, HERO_PALETTE.fogDensity);
  const focusZ = -2;
  const camera = new THREE.PerspectiveCamera(43, 1, 0.1, 650);
  const cameraRig = createHeroCameraRig(camera);
  const environment = createHeroEnvironment(scene, renderer, normals, focusZ);
  const videoName = selectHeroVideo(window.location.search);
  const video = createHeroVideo(import.meta.env.BASE_URL, videoName, () => {
    needsFrame = true;
    schedule();
  });
  const cube = createVideoCube(video.texture);
  cube.group.position.set(0, VIDEO_CUBE.centerY, focusZ);
  scene.add(cube.group);
  const city = createCityscape(scene.fog.color);
  scene.add(city.group);
  const particles = createDataParticles(scene.fog.density);
  scene.add(particles.points);

  // Half-float HDR retains emissive radiance above 1 until bloom and OutputPass.
  // Multisample the HDR scene so the thin circuitry remains stable in motion.
  const sceneTarget = new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.HalfFloatType,
    samples: Math.min(4, renderer.capabilities.maxSamples),
  });
  const composer = new EffectComposer(renderer, sceneTarget);
  const renderPass = new RenderPass(scene, camera);
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.6, 0.6, 1.05);
  const output = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloom);
  composer.addPass(output);

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = new THREE.Vector2();
  let pointerPresent = false;
  let elapsed = 0;
  let lastTimestamp: number | null = null;
  let rafId = 0;
  let visible = true;
  let destroyed = false;
  let contextLost = false;
  let mobile = false;
  let needsFrame = true;
  let scrollProgress = 0;
  // Development-only sampling, after shader warm-up. No production telemetry.
  let profile = import.meta.env.DEV ? { warmup: 20, intervals: [] as number[], submissions: [] as number[] } : null;

  function updateScene(delta: number): void {
    const reduced = motionPreference.matches || isAmbientPaused();
    if (!reduced) elapsed += delta;
    const heartbeat = getHeartbeat(elapsed);
    cameraRig.update(delta, pointer, reduced, mobile);
    cube.update(elapsed, heartbeat, reduced);
    // The cube retreats into the ocean as its visual vocabulary becomes the system chapter.
    cube.group.position.z = focusZ - (reduced ? 0 : scrollProgress * 8);
    cube.group.rotation.y += reduced ? 0 : scrollProgress * 0.6;
    cube.updateInteraction(delta, pointer, pointerPresent, camera, reduced);
    cube.setVideoState(video.ready, video.aspect);
    const launchedTower = city.update(elapsed, heartbeat, reduced);
    if (launchedTower >= 0) document.dispatchEvent(new CustomEvent('portfolio:tower-pulse'));
    environment.update(elapsed, heartbeat);
    particles.update(elapsed);
  }

  function frame(timestamp: number): void {
    rafId = 0;
    if (destroyed || contextLost || document.hidden || !visible) return;
    const frameInterval = lastTimestamp === null ? 0 : timestamp - lastTimestamp;
    const delta = Math.min(frameInterval / 1000, 0.05);
    lastTimestamp = timestamp;
    updateScene(delta);
    const submitStart = profile ? performance.now() : 0;
    composer.render(delta);
    if (profile) {
      if (profile.warmup > 0) profile.warmup--;
      else if (delta > 0) {
        profile.intervals.push(frameInterval);
        profile.submissions.push(performance.now() - submitStart);
        if (profile.intervals.length === 60) {
          const median = (values: number[]) => Math.round(values.sort((a, b) => a - b)[30] * 100) / 100;
          console.info('[Hero profile]', JSON.stringify({
            frameIntervalP50Ms: median(profile.intervals),
            cpuSubmitP50Ms: median(profile.submissions),
            renderPixels: canvas.width * canvas.height,
            pixelRatio: renderer.getPixelRatio(),
          }));
          profile = null;
        }
      }
    }
    needsFrame = false;
    if (!canvas.dataset.sceneReady) canvas.dataset.sceneReady = 'true';
    if (!motionPreference.matches && !isAmbientPaused()) rafId = requestAnimationFrame(frame);
  }

  function schedule(): void {
    if (destroyed || contextLost || document.hidden || !visible || rafId) return;
    video.setActive(!motionPreference.matches && !isAmbientPaused());
    if ((motionPreference.matches || isAmbientPaused()) && !needsFrame) return;
    lastTimestamp = null;
    rafId = requestAnimationFrame(frame);
  }

  function pause(): void {
    cancelAnimationFrame(rafId);
    rafId = 0;
    lastTimestamp = null;
    video.setActive(false);
  }

  function resize(): void {
    if (destroyed) return;
    const width = Math.max(1, canvas.clientWidth);
    const height = Math.max(1, canvas.clientHeight);
    mobile = width < 768;
    // Bound both DPR and total pixels for reflection + HDR bloom.
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5, Math.sqrt(2_600_000 / (width * height)));
    renderer.setPixelRatio(dpr);
    renderer.transmissionResolutionScale = mobile ? 0.5 : 0.75;
    renderer.setSize(width, height, false);
    composer.setPixelRatio(dpr);
    composer.setSize(width, height);
    camera.aspect = width / height;
    camera.fov = mobile ? 55 : 43;
    camera.updateProjectionMatrix();
    // Keep the full diagonal visible even on narrow portrait screens.
    cube.group.scale.setScalar(getHeroObjectScale(camera.aspect, mobile));
    particles.setPixelRatio(dpr);
    environment.resize(mobile ? 512 : 1024);
    needsFrame = true;
    schedule();
  }

  function onMouseMove(event: MouseEvent): void {
    if (motionPreference.matches || isAmbientPaused() || !visible) return;
    const bounds = canvas.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      resetPointer();
      return;
    }
    pointer.set(
      THREE.MathUtils.clamp((event.clientX - bounds.left) / bounds.width * 2 - 1, -1, 1),
      THREE.MathUtils.clamp((event.clientY - bounds.top) / bounds.height * 2 - 1, -1, 1),
    );
    pointerPresent = true;
  }
  function resetPointer(): void { pointer.set(0, 0); pointerPresent = false; }
  function onVisibility(): void { if (document.hidden) pause(); else schedule(); }
  function onMotionChange(): void { pause(); needsFrame = true; schedule(); }
  function onContextLost(event: Event): void {
    event.preventDefault();
    contextLost = true;
    pause();
    delete canvas.dataset.sceneReady;
  }
  function onContextRestored(): void { contextLost = false; resize(); }

  const resizeObserver = new ResizeObserver(resize);
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    // Edge contact (ratio 0) is still "intersecting" in browsers. Do not keep
    // the video decoder/GPU running after navigation lands exactly below Hero.
    visible = (entry?.intersectionRatio ?? 0) > 0.001;
    if (visible) schedule(); else pause();
  }, { threshold: 0.001 });
  resizeObserver.observe(canvas);
  intersectionObserver.observe(canvas);
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('mousemove', onMouseMove, { passive: true });
  window.addEventListener('blur', resetPointer);
  document.documentElement.addEventListener('mouseleave', resetPointer);
  document.addEventListener('visibilitychange', onVisibility);
  motionPreference.addEventListener('change', onMotionChange);
  document.addEventListener('portfolio:motion-change', onMotionChange);
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);
  resize();

  return {
    setScrollProgress(progress) { scrollProgress = THREE.MathUtils.clamp(progress, 0, 1); },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      pause();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('blur', resetPointer);
      document.documentElement.removeEventListener('mouseleave', resetPointer);
      document.removeEventListener('visibilitychange', onVisibility);
      motionPreference.removeEventListener('change', onMotionChange);
      document.removeEventListener('portfolio:motion-change', onMotionChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      video.dispose();
      environment.dispose();
      normals.dispose();
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        if (object instanceof THREE.InstancedMesh) object.dispose();
        if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points) {
          geometries.add(object.geometry);
          const entries = Array.isArray(object.material) ? object.material : [object.material];
          entries.forEach((material) => materials.add(material));
        }
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderPass.dispose();
      bloom.dispose();
      output.dispose();
      composer.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      delete canvas.dataset.sceneReady;
    },
  };
}
