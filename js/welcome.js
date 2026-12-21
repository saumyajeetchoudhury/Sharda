/**
 * Sharda Boutique Residence — Stage 3: Welcome
 * Binds the arch-framed welcome visual from content/rooms.json,
 * toggles the automatic "Design visualisation" badge for renders,
 * and animates the Namaskar mascot placeholder + leaf sprig gently.
 */

export function initWelcome(manifest, prefersReducedMotion) {
  const section = document.getElementById("welcome");
  const photoEl = document.getElementById("welcome-photo");
  const renderBadge = document.getElementById("welcome-render-badge");

  if (!section || !photoEl) return;

  const rooms = manifest?.rooms ?? [];
  const welcomeRoom =
    rooms.find(
      (room) =>
        room.slot === "welcome" ||
        (Array.isArray(room.slots) && room.slots.includes("welcome"))
    ) || rooms.find((room) => room.id === "chambre-b");

  if (welcomeRoom && welcomeRoom.image) {
    photoEl.alt = welcomeRoom.alt || "Sharda Boutique Residence suite interior";
    photoEl.src = welcomeRoom.image;
    if (renderBadge) {
      renderBadge.hidden = welcomeRoom.type !== "render";
    }
  }

  const hasGsap = typeof window.gsap !== "undefined";
  const hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";
  if (prefersReducedMotion.matches || !hasGsap || !hasScrollTrigger) {
    return;
  }

  const gsap = window.gsap;
  const contentBlocks = section.querySelectorAll("[data-welcome-fade]");
  const leafSprig = section.querySelector(".leaf-sprig");

  if (contentBlocks.length) {
    gsap.from(contentBlocks, {
      opacity: 0,
      y: 18,
      duration: 0.85,
      stagger: 0.14,
      ease: "power2.out",
      scrollTrigger: {
        trigger: section,
        start: "top 78%",
        once: true,
      },
    });
  }

  if (leafSprig) {
    gsap.to(leafSprig, {
      rotation: 5,
      duration: 3.4,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  }
}
