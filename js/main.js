/**
 * Sharda Boutique Residence — Stage 1 Foundation
 * Sets up GSAP + ScrollTrigger, Lenis smooth scroll (respecting reduced motion),
 * responsive navigation, and the rooms.json manifest loader.
 */

import { initHero } from "./hero.js?v=7";
import { initWelcome } from "./welcome.js";
import { initArchReveals } from "./archReveal.js";
import { initSuite } from "./suite.js";
import { initComfortsAndExplore } from "./comfortsExplore.js";
import { initStage6 } from "./stage6.js";
import { initSuite3D } from "./suite3d.js?v=8";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let lenisInstance = null;

/**
 * Initialize GSAP ScrollTrigger and Lenis smooth scrolling.
 * Falls back cleanly if CDN globals fail to load or reduced motion is enabled.
 */
function initSmoothScroll() {
  const hasGsap = typeof window.gsap !== "undefined";
  const hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";

  if (hasGsap && hasScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  if (prefersReducedMotion.matches || typeof window.Lenis === "undefined") {
    return;
  }

  lenisInstance = new window.Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  if (hasGsap && hasScrollTrigger) {
    lenisInstance.on("scroll", window.ScrollTrigger.update);
    window.gsap.ticker.add((time) => {
      lenisInstance.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
}

/**
 * Load the single-source-of-truth room media manifest.
 * @returns {Promise<object|null>}
 */
export async function loadRoomsManifest() {
  try {
    const response = await fetch("content/rooms.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} loading content/rooms.json`);
    }
    return await response.json();
  } catch (err) {
    console.warn("[Sharda] Could not load rooms manifest:", err);
    return null;
  }
}

/**
 * Wire mobile drawer toggle and smooth anchor scrolling.
 */
function initNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const header = document.querySelector(".site-header");
  const headerOffset = header ? -header.offsetHeight : 0;

  if (toggle && mobileNav) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      mobileNav.hidden = !open;
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileNav.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      if (lenisInstance) {
        event.preventDefault();
        lenisInstance.scrollTo(targetEl, { offset: headerOffset });
      }
    });
  });
}

async function init() {
  initSmoothScroll();
  initNavigation();

  const manifest = await loadRoomsManifest();
  if (manifest) {
    window.__SHARDA_ROOMS__ = manifest;
  }
  initHero(manifest, prefersReducedMotion);
  initWelcome(manifest, prefersReducedMotion);
  initArchReveals(prefersReducedMotion);
  initSuite(manifest, prefersReducedMotion, (y) => {
    if (lenisInstance) {
      lenisInstance.scrollTo(y);
    } else {
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  });
  initComfortsAndExplore(manifest, prefersReducedMotion);
  initStage6(manifest, prefersReducedMotion);
  initSuite3D(manifest, prefersReducedMotion);

  if (typeof window.ScrollTrigger !== "undefined") {
    window.ScrollTrigger.refresh();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
