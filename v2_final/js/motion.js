// "Tarakasi Drafting" — Hero and Suite choreography
import { heroEdgeScene, interludeScene, lowerScenes, staticRhythm } from './scenes.js?v=11';
import { dancerOrnament, introDrawing, doorDrawing, portalArch } from './ornaments.js';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Arch masks are driven by CSS variables (see motion.css); tweening inset() strings misparses
const ARCH_MASK = { '--t': '22%', '--s': '32%', '--r': '400px' };
const FULL_MASK = { '--t': '0%', '--s': '0%', '--r': '0px' };
const SHAPES = 'path, circle';

export function initMotion() {
  const { gsap, ScrollTrigger, DrawSVGPlugin, SplitText } = window;
  const hero = document.getElementById('hero');
  const frame = document.querySelector('.hero-dancer-frame');
  const stage = document.getElementById('room-stage');
  const left = document.getElementById('door-left');
  const right = document.getElementById('door-right');
  const img = document.getElementById('room-main-img');
  frame?.insertAdjacentHTML('beforeend', dancerOrnament());

  // Reduced motion or a library failed to load: show a still, fully open page
  if (reduced || !gsap || !ScrollTrigger || !DrawSVGPlugin) {
    left?.remove();
    right?.remove();
    staticRhythm();
    return;
  }
  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, SplitText, window.Flip);

  // one scene failing must never take the rest of the page down with it
  const safe = (name, fn, onFail) => {
    try { fn(); } catch (err) { console.warn(`[sharda] ${name} skipped`, err); onFail?.(); }
  };
  safe('hero', () => heroScene(gsap, SplitText, hero, frame));
  safe('heroEdge', () => heroEdgeScene(gsap, ScrollTrigger));
  safe('interlude', () => interludeScene(gsap, SplitText));
  if (stage && left && right && img) {
    safe('suite', () => suiteScene(gsap, stage, left, right, img), () => {
      left.remove();
      right.remove();
      gsap.set(['.room-view', '#room-main-img', '#hotspot-layer'], { clearProps: 'all' });
    });
  }
  safe('lower scenes', () => lowerScenes(gsap, ScrollTrigger, SplitText), staticRhythm);
  window.addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

function seenIntro() {
  try {
    const seen = sessionStorage.getItem('sharda-intro') === '1';
    sessionStorage.setItem('sharda-intro', '1');
    return seen;
  } catch { return false; }
}

function heroScene(gsap, SplitText, hero, frame) {
  if (!hero || !frame) return;
  const title = hero.querySelector('.hero__subtitle');
  const lines = frame.querySelectorAll(`.ornament--dancer :is(${SHAPES})`);
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
  let start = 0;

  if (!seenIntro() && window.scrollY < 40) {
    hero.insertAdjacentHTML('beforeend', `<div class="hero-intro">${introDrawing()}</div>`);
    const intro = hero.querySelector('.hero-intro');
    tl.fromTo('.hero__bg', { clipPath: 'inset(30% 36% 0% 36% round 600px 600px 0px 0px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', duration: 1.2, ease: 'expo.inOut', clearProps: 'clipPath' }, 0.75)
      .fromTo(intro.querySelectorAll(SHAPES), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.8, stagger: { amount: 0.25 } }, 0)
      .to(intro, { autoAlpha: 0, scale: 1.12, duration: 0.45, ease: 'power2.in' }, 1.05)
      .add(() => intro.remove(), 1.5);
    // Start hero content reveal right as the loading intro clears so nothing animates unseen behind it
    start = 1.4;
    const skip = () => { if (tl.time() < 1.5) tl.progress(1, false); };
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((e) =>
      window.addEventListener(e, skip, { once: true, passive: true }));
  }

  const words = SplitText && title ? new SplitText(title, { type: 'words' }).words : [title];
  tl.from(words, { y: 34, rotation: 4, autoAlpha: 0, duration: 0.7, stagger: 0.06, clearProps: 'transform,opacity,visibility' }, start)
    .from('.hero__eyebrow, .hero__journal, .hero__actions', { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.12, clearProps: 'transform,opacity,visibility' }, start + 0.22)
    .fromTo(lines, { drawSVG: '50% 50%' }, { drawSVG: '0% 100%', duration: 1.1, stagger: { amount: 0.9 } }, start + 0.1)
    .from(frame.querySelector('img'), { autoAlpha: 0, duration: 0.85, clearProps: 'opacity,visibility' }, start + 0.4);

  // Layers move at different speeds as the hero scrolls away
  const scrub = { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.5 };
  gsap.to('.hero__bg img', { yPercent: 12, scale: 1.14, ease: 'none', scrollTrigger: { ...scrub } });
  gsap.to('.hero__right', { y: -90, ease: 'none', scrollTrigger: { ...scrub } });
  gsap.to('.hero__left', { y: 50, ease: 'none', scrollTrigger: { ...scrub } });
  gsap.fromTo('#hero-logo', { y: 0, scale: 1, autoAlpha: 1 },
    { y: -60, scale: 0.6, autoAlpha: 0, ease: 'none', scrollTrigger: { ...scrub, end: '+=260' } });
}

function suiteScene(gsap, stage, left, right, img) {
  const view = document.createElement('div');
  view.className = 'room-view';
  img.before(view);
  view.append(img);

  left.innerHTML = `<div class="leaf-fill"></div>${doorDrawing('left')}`;
  right.innerHTML = `<div class="leaf-fill"></div>${doorDrawing('right')}`;
  stage.insertAdjacentHTML('beforeend', portalArch());

  const leaves = [left, right];
  const lines = leaves.flatMap((l) => [...l.querySelectorAll(SHAPES)].filter((n) => !n.closest('defs')));
  const fills = stage.querySelectorAll('.leaf-fill');
  const portal = stage.querySelector('.ornament--portal');
  const hotspots = document.getElementById('hotspot-layer');
  const section = stage.closest('.suite-section');

  gsap.set(view, { autoAlpha: 0, scale: 1.25, ...ARCH_MASK });
  gsap.set([hotspots, portal], { autoAlpha: 0 });

  const open = (tl) => tl
    .to(fills, { opacity: 1, duration: 0.6 }, 0)
    .to(view, { autoAlpha: 1, duration: 0.2 }, 0.55)
    .to(left, { rotationY: 104, duration: 1.2, ease: 'power1.inOut' }, 0.65)
    .to(right, { rotationY: -104, duration: 1.2, ease: 'power1.inOut' }, 0.65)
    .to(portal, { autoAlpha: 1, duration: 0.3 }, 0.9)
    .to(portal, { scale: 4.2, duration: 1.3, ease: 'power2.in' }, 1.35)
    .to(view, { scale: 1, ...FULL_MASK, duration: 1.3, ease: 'power2.in' }, 1.35)
    .to(portal, { autoAlpha: 0, duration: 0.3 }, 2.35)
    .to(leaves, { autoAlpha: 0, duration: 0.3 }, 2.35)
    .to(hotspots, { autoAlpha: 1, duration: 0.35 }, 2.65);

  const draft = (trigger) => gsap.fromTo(lines, { drawSVG: '0%' }, {
    drawSVG: '100%', ease: 'none', stagger: { amount: 1 }, duration: 0.6,
    scrollTrigger: trigger
  });

  const mm = gsap.matchMedia();
  // Desktop: lines draft on approach, then the scene pins while the doors open
  mm.add('(min-width: 961px) and (min-height: 640px)', () => {
    const inner = section.querySelector('.container');
    draft({ trigger: stage, start: 'top 95%', end: 'top 45%', scrub: 0.5 });
    open(gsap.timeline({
      scrollTrigger: {
        trigger: stage, pin: inner, scrub: 0.6, anticipatePin: 1, end: '+=1300', invalidateOnRefresh: true,
        // pin with the doorway centred, so short laptop screens see all of it
        start: () => {
          // keep the room tabs below the top bar while pinned
          const tabs = section.querySelector('.room-tabs');
          const gap = stage.getBoundingClientRect().top - tabs.getBoundingClientRect().top;
          return `top ${Math.round(Math.max(84 + gap, (window.innerHeight - stage.offsetHeight) / 2))}px`;
        }
      }
    }));
  });
  // Phones and short screens: same story, no pin
  mm.add('not all and (min-width: 961px) and (min-height: 640px)', () => {
    draft({ trigger: stage, start: 'top 95%', end: 'top 60%', scrub: 0.4 });
    open(gsap.timeline({ scrollTrigger: { trigger: stage, start: 'top 60%', end: 'top 15%', scrub: 0.4 } }));
  });

  // Arch-shaped wipe when the room or camera angle changes
  document.addEventListener('sharda:angle', () => {
    if (!img.getAttribute('src')) return;
    view.querySelectorAll('.wipe-old').forEach((n) => n.remove());
    const old = img.cloneNode();
    old.removeAttribute('id');
    old.removeAttribute('style');
    old.classList.add('wipe-old');
    view.prepend(old);
    gsap.fromTo(img, { '--wt': '100%', '--ws': '18%', '--wr': '400px' },
      { '--wt': '0%', '--ws': '0%', '--wr': '0px', duration: 0.95, ease: 'power3.inOut', overwrite: true, onComplete: () => old.remove() });
  });
}
