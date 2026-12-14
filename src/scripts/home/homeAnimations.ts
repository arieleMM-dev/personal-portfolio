import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollTo } from '../lenis';
import type { HeroSceneController } from '../webgl/heroScene';
import { initScrollTracker } from './scrollTracker';
import { initHeroScrollCue } from './heroScrollCue';
import { initPortfolioInteractions } from './portfolioInteractions';
import { isAmbientPaused } from '../motion';
import { initSpatialNarrative } from './spatialNarrative';

gsap.registerPlugin(ScrollTrigger);

const DIRECTIONS = [
  { x: -48, y: 0 },
  { x: 48, y: 0 },
  { x: 0, y: -36 },
  { x: 0, y: 36 },
  { x: -32, y: 24 },
  { x: 32, y: -24 },
];

const CONFIG = {
  hero: {
    introDelay: 0.04,
    headerDuration: 0.8,
    lettersDuration: 0.84,
    lettersStagger: 0.032,
    subtitleDuration: 0.65,
    dotScale: 1.8,
    dotDuration: 0.3,
    dotElasticDuration: 0.5,
  },
  stickyHeader: {
    enterDuration: 0.55,
    leaveDuration: 0.45,
    offset: 80,
  }
};

export function initHome() {
  const events = new AbortController();
  const heroCanvas = document.querySelector<HTMLCanvasElement>('[data-hero-scene]');
  const header = document.querySelector<HTMLElement>('[data-header]');
  const headerSticky = document.querySelector<HTMLElement>('[data-header-sticky]');
  const heroTitle = document.querySelector<HTMLElement>('[data-hero-title]');
  const heroSubtitle = document.querySelector<HTMLElement>('[data-hero-subtitle]');
  const heroValue = document.querySelector<HTMLElement>('[data-hero-value]');
  const heroActions = document.querySelector<HTMLElement>('[data-hero-actions]');
  const letters = document.querySelectorAll<HTMLElement>('[data-hero-letter]');
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]');

  const destroyScrollCue = initHeroScrollCue();

  let heroScene: HeroSceneController | null = null;
  let heroScroll = 0;
  let disposed = false;
  let sceneObserver: IntersectionObserver | undefined;
  function loadScene(canvas: HTMLCanvasElement) {
    void import('../webgl/heroScene')
      .then((module) => disposed ? null : module.initHeroScene(canvas))
      .then((controller) => {
        if (disposed) controller?.destroy();
        else { heroScene = controller; heroScene?.setScrollProgress(heroScroll); }
      })
      .catch((error: unknown) => {
        console.warn('Hero background could not load; the page remains available.', error);
      });
  }
  if (heroCanvas) {
    if (location.hash && location.hash !== '#home') {
      sceneObserver = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || disposed) return;
        sceneObserver?.disconnect();
        loadScene(heroCanvas);
      }, { rootMargin: '150px' });
      // Native fragment navigation completes after the page load event.
      const observeHero = () => requestAnimationFrame(() => {
        if (!disposed) sceneObserver?.observe(heroCanvas);
      });
      if (document.readyState === 'complete') observeHero();
      else window.addEventListener('load', observeHero, { once: true, signal: events.signal });
    } else {
      loadScene(heroCanvas);
    }
  }
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const contentMedia = gsap.matchMedia();

  // ── GSAP Context for Memory Leak Prevention ──────────────────────────
  const ctx = gsap.context(() => {
    // ── Hero Intro Timeline ──────────────────────────────────────────────
    const introTl = gsap.timeline({ delay: CONFIG.hero.introDelay });

    if (header) {
      introTl.to(header, { autoAlpha: 1, duration: CONFIG.hero.headerDuration, ease: 'power2.out' }, 0);
    }

    // Letters: materialise from random directions with blur
    if (letters.length) {
      letters.forEach((letter, i) => {
        const dir = DIRECTIONS[i % DIRECTIONS.length];
        gsap.set(letter, {
          opacity: 0,
          x: dir.x,
          y: dir.y,
          filter: 'blur(8px)',
        });
      });

      introTl.to(
        letters,
        {
          opacity: 1,
          x: 0,
          y: 0,
          filter: 'blur(0px)',
          duration: CONFIG.hero.lettersDuration,
          stagger: { each: CONFIG.hero.lettersStagger, from: 'random' },
          ease: 'power3.out',
        },
        0.06,
      );
    }

    // Subtitle: smooth slide-up after letters
    if (heroSubtitle) {
      introTl.to(
        heroSubtitle,
        {
          opacity: 1,
          y: 0,
          duration: CONFIG.hero.subtitleDuration,
          ease: 'power2.out',
        },
        0.38,
      );
    }

    // Value proposition and CTAs follow cleanly after the subtitle
    const followUp = [heroValue, heroActions].filter((el): el is HTMLElement => Boolean(el));
    if (followUp.length) {
      introTl.to(
        followUp,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power2.out',
        },
        0.58,
      );
    }

    // ── Sticky Header ScrollTrigger ─────────────────────────────────────
    if (heroTitle && headerSticky) {
      ScrollTrigger.create({
        trigger: heroTitle,
        start: `bottom top+=${CONFIG.stickyHeader.offset}`,
        end: 'bottom top',
        onEnter: () => {
          if (header) {
            header.inert = true;
            header.setAttribute('aria-hidden', 'true');
          }
          headerSticky.inert = false;
          headerSticky.setAttribute('aria-hidden', 'false');
          gsap.to(headerSticky, {
            autoAlpha: 1,
            y: 0,
            duration: CONFIG.stickyHeader.enterDuration,
            ease: 'power2.out',
            overwrite: true,
          });
          headerSticky.classList.add('is-active');
        },
        onLeaveBack: () => {
          if (header) {
            header.inert = false;
            header.removeAttribute('aria-hidden');
          }
          if (headerSticky.contains(document.activeElement)) {
            header?.querySelector<HTMLElement>('[data-nav-link]')?.focus({ preventScroll: true });
          }
          headerSticky.inert = true;
          headerSticky.setAttribute('aria-hidden', 'true');
          gsap.to(headerSticky, {
            autoAlpha: 0,
            y: -12,
            duration: CONFIG.stickyHeader.leaveDuration,
            ease: 'power2.in',
            overwrite: true,
            onComplete: () => headerSticky.classList.remove('is-active'),
          });
        },
      });
    }

    // ── Nav Link Smooth Scroll ──────────────────────────────────────────
    navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        const href = link.getAttribute('href');
        if (!href?.startsWith('#')) return;
        e.preventDefault();
        
        if (href === '#home') {
          scrollTo(0, { duration: reducedMotion ? 0 : 1.2, hash: href, focus: e.detail === 0 });
          return;
        }

        const target = document.querySelector<HTMLElement>(href);
        if (!target) return;

        scrollTo(target, { duration: reducedMotion ? 0 : 1.2, offset: parseFloat(getComputedStyle(target).paddingTop) || 0, hash: href, focus: e.detail === 0 });
      }, { signal: events.signal });
    });

    introTl.set(letters, { clearProps: 'filter,willChange' });
    if (reducedMotion || (location.hash && location.hash !== '#home')) introTl.progress(1);
    initContentAnimations(contentMedia);
    ScrollTrigger.create({ trigger: '#home', start: 'top top', end: 'bottom top',
      onUpdate: self => { heroScroll = self.progress; heroScene?.setScrollProgress(heroScroll); },
    });

    initBackToTop(events.signal);
  }); // End GSAP Context

  const destroyTracker = initScrollTracker();
  const destroyInteractions = initPortfolioInteractions();
  const destroyNarrative = initSpatialNarrative();

  return () => {
    disposed = true;
    sceneObserver?.disconnect();
    events.abort();
    ctx.revert(); // Cleans up all GSAP timelines and ScrollTriggers created in this context
    heroScene?.destroy();
    destroyScrollCue();
    contentMedia.revert();
    destroyInteractions();
    destroyNarrative();
    destroyTracker?.();
  };
}

/**
 * Content stays readable without JavaScript. Motion is progressively added
 * only after the preloader, with a scroll reveal that adapts to the viewport.
 */
function initContentAnimations(media: gsap.MatchMedia) {
  media.add({
    reduced: '(prefers-reduced-motion: reduce)',
    all: '(min-width: 0px)',
  }, context => {
    const conditions = context.conditions!;
    if (conditions.reduced) {
      gsap.set('[data-reveal]', { clearProps: 'opacity,transform' });
      return;
    }
    // Scroll-linked rather than one-shot: the entrance also reverses on the way back.
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(element => {
      gsap.fromTo(element, { opacity: 0, y: 24 }, {
        opacity: 1, y: 0, ease: 'none',
        scrollTrigger: { trigger: element, start: 'top 96%', end: 'top 68%', scrub: 0.6, invalidateOnRefresh: true },
      });
    });

  });
}

/**
 * Premium Back To Top Button Animation
 */
function initBackToTop(signal: AbortSignal) {
  const btn = document.querySelector<HTMLElement>('[data-back-to-top]');
  if (!btn) return;

  const svg = btn.querySelector('svg');

  // Curvilinear Levitation (continuous float) on SVG
  if (svg && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const float = gsap.fromTo(svg,
      { y: -6 },
      {
        y: 6,
        duration: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      }
    );
    const updateFloat = () => { float.paused(isAmbientPaused() || matchMedia('(prefers-reduced-motion: reduce)').matches); };
    document.addEventListener('portfolio:motion-change', updateFloat, { signal });
    updateFloat();
  }

  // ScrollTrigger to show/hide the button only after the Hero (and its bottom-right control) leaves view
  const heroSection = document.querySelector<HTMLElement>('#home');
  ScrollTrigger.create({
    trigger: heroSection ?? document.body,
    start: heroSection ? 'bottom top' : 'top -100%',
    end: 'max',
    onEnter: () => {
      gsap.to(btn, {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        ease: 'power3.out',
        overwrite: true,
        onStart: () => { btn.style.pointerEvents = 'auto'; }
      });
    },
    onLeaveBack: () => {
      btn.style.pointerEvents = 'none';
      gsap.to(btn, {
        autoAlpha: 0,
        y: 50,
        duration: 0.3,
        ease: 'power3.in',
        overwrite: true,
      });
    }
  });

  btn.addEventListener('click', (event) => {
    scrollTo(0, { duration: 1.2, hash: '#home', focus: event.detail === 0 });
  }, { signal });
}
