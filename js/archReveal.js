/**
 * Sharda Boutique Residence — Reusable Arch-Mask Reveal Component
 * Used in Stage 3 (Welcome) and reused in Stage 6 (Gallery).
 */

export function initArchReveals(prefersReducedMotion) {
  const frames = document.querySelectorAll("[data-arch-reveal]");
  if (!frames.length) return;

  const hasGsap = typeof window.gsap !== "undefined";
  const hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";

  if (prefersReducedMotion.matches || !hasGsap || !hasScrollTrigger) {
    frames.forEach((frame) => {
      const inner = frame.querySelector(".arch-reveal-inner");
      if (inner) inner.style.clipPath = "inset(0% 0% 0% 0%)";
    });
    return;
  }

  const gsap = window.gsap;

  frames.forEach((frame) => {
    const inner = frame.querySelector(".arch-reveal-inner");
    const photo = frame.querySelector(".arch-photo");
    if (!inner) return;

    // Start closed at the sill so the arch opens upward on scroll
    gsap.set(inner, { clipPath: "inset(92% 0% 0% 0%)" });
    if (photo) {
      gsap.set(photo, { scale: 1.08 });
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: frame,
        start: "top 84%",
        once: true,
      },
    });

    tl.to(inner, {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 1.25,
      ease: "power3.out",
      clearProps: "clipPath,willChange",
    });

    if (photo) {
      tl.to(
        photo,
        {
          scale: 1,
          duration: 1.45,
          ease: "power2.out",
        },
        0
      );
    }
  });
}
