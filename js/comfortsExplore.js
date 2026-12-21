/**
 * Sharda Boutique Residence — Stage 5: Comforts & Explore Bhubaneswar
 * Binds the Comforts feature render from content/rooms.json,
 * runs staggered fade-up on Comforts items, and adds subtle
 * ScrollTrigger parallax depth on Explore Bhubaneswar cards (desktop).
 */

export function initComfortsAndExplore(manifest, prefersReducedMotion) {
  const comfortsSection = document.getElementById("comforts");
  const comfortsPhoto = document.getElementById("comforts-photo");
  const comfortsBadge = document.getElementById("comforts-render-badge");

  if (comfortsSection && comfortsPhoto) {
    const rooms = manifest?.rooms ?? [];
    const comfortsRoom =
      rooms.find((room) => room.slot === "comforts") ||
      rooms.find((room) => room.id === "chambre-d");

    if (comfortsRoom && comfortsRoom.image) {
      comfortsPhoto.alt =
        comfortsRoom.alt || "Bedroom pantry unit, study desk, and television wall";
      comfortsPhoto.src = comfortsRoom.image;
      if (comfortsBadge) {
        comfortsBadge.hidden = comfortsRoom.type !== "render";
      }
    }
  }

  const hasGsap = typeof window.gsap !== "undefined";
  const hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";
  if (prefersReducedMotion.matches || !hasGsap || !hasScrollTrigger) {
    return;
  }

  const gsap = window.gsap;

  // Staggered fade-up on Comforts items
  if (comfortsSection) {
    const comfortItems = comfortsSection.querySelectorAll("[data-comfort-item]");
    if (comfortItems.length) {
      gsap.from(comfortItems, {
        opacity: 0,
        y: 22,
        duration: 0.75,
        stagger: 0.09,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: comfortsSection,
          start: "top 76%",
          once: true,
        },
      });
    }
  }

  // Subtle parallax depth on Explore Bhubaneswar (desktop only to keep mobile grids flush)
  const exploreSection = document.getElementById("explore");
  if (exploreSection) {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 64rem)", () => {
      const parallaxItems = exploreSection.querySelectorAll("[data-parallax-speed]");
      parallaxItems.forEach((el) => {
        const speed = Number(el.getAttribute("data-parallax-speed")) || 0;
        if (!speed) return;
        gsap.fromTo(
          el,
          { y: -speed },
          {
            y: speed,
            ease: "none",
            scrollTrigger: {
              trigger: exploreSection,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    });
  }
}
