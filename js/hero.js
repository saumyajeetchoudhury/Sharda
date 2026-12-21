/**
 * Sharda Boutique Residence — Stage 2: Hero
 * Populates the hero photo from content/rooms.json, toggles the automatic
 * "Design visualisation" tag for renders, and drives the logo fade-in,
 * gold line draw, mascot line-draw, and slow Ken Burns photo zoom.
 */

export function initHero(manifest, prefersReducedMotion) {
  const heroSection = document.getElementById("hero");
  const photoEl = document.getElementById("hero-photo");
  const renderBadge = document.getElementById("hero-render-badge");

  if (!heroSection || !photoEl) return;

  // 1. Bind hero room image from rooms.json (zero hard-coded room paths)
  const rooms = manifest?.rooms ?? [];
  const heroRoom = rooms.find((room) => room.slot === "hero") || rooms[0];

  if (heroRoom && heroRoom.image) {
    photoEl.alt = heroRoom.alt || "Sharda Boutique Residence interior";

    const markLoaded = () => {
      photoEl.classList.add("is-loaded");
    };

    photoEl.addEventListener("load", markLoaded, { once: true });
    photoEl.src = heroRoom.image;

    if (photoEl.complete && photoEl.naturalWidth > 0) {
      markLoaded();
    }

    if (renderBadge) {
      renderBadge.hidden = heroRoom.type !== "render";
    }
  }

  // 2. Animations (respect prefers-reduced-motion & GSAP availability)
  const logoEl = heroSection.querySelector(".hero-logo");
  const goldLines = heroSection.querySelectorAll(".hero-gold-line");
  const goldDiamond = heroSection.querySelector(".hero-gold-diamond");
  const taglineEl = heroSection.querySelector(".hero-tagline");
  const mascotEl = heroSection.querySelector(".hero-mascot");

  const hasGsap = typeof window.gsap !== "undefined";
  if (prefersReducedMotion.matches || !hasGsap) {
    if (logoEl) logoEl.style.opacity = "1";
    if (goldDiamond) goldDiamond.style.opacity = "1";
    if (taglineEl) taglineEl.style.opacity = "1";
    if (mascotEl) mascotEl.style.opacity = "1";
    return;
  }

  const gsap = window.gsap;

  // Prepare SVG line-draw lengths
  goldLines.forEach((line) => {
    const length = line.getTotalLength();
    gsap.set(line, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });
  });

  const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

  tl.fromTo(
    logoEl,
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 1.0 }
  )
    .to(
      goldLines,
      { strokeDashoffset: 0, duration: 0.9, stagger: 0.08, ease: "power2.inOut" },
      "-=0.45"
    )
    .fromTo(
      goldDiamond,
      { opacity: 0, scale: 0.5 },
      { opacity: 1, scale: 1, duration: 0.45 },
      "-=0.35"
    )
    .fromTo(
      taglineEl,
      { opacity: 0, y: 6 },
      { opacity: 1, y: 0, duration: 0.7 },
      "-=0.25"
    );

  if (mascotEl) {
    tl.fromTo(
      mascotEl,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.9 },
      "-=0.55"
    );

    gsap.to(mascotEl, {
      y: -5,
      duration: 3.8,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      delay: 1.6,
    });
  }

  // Slow Ken Burns zoom on the hero photo
  gsap.fromTo(
    photoEl,
    { scale: 1.0, xPercent: 0, yPercent: 0 },
    {
      scale: 1.08,
      xPercent: -1.2,
      yPercent: -0.8,
      duration: 18,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    }
  );
}
