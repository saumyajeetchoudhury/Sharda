/**
 * Sharda Boutique Residence — Stage 6: Gallery, Guest Words, Stay & Footer
 * Binds Gallery room visuals from content/rooms.json, powers the
 * gentle Guest Words crossfade, and handles booking placeholder CTAs.
 */

export function initStage6(manifest, prefersReducedMotion) {
  // 1. Bind Gallery render from rooms.json
  const salonImg = document.getElementById("gallery-salon-photo");
  const salonBadge = document.getElementById("gallery-salon-badge");

  if (salonImg) {
    const rooms = manifest?.rooms ?? [];
    const galleryRoom =
      rooms.find((room) => room.slot === "gallery") ||
      rooms.find((room) => room.id === "salon-b");

    if (galleryRoom && galleryRoom.image) {
      salonImg.alt =
        galleryRoom.alt || "Design visualisation of the drawing room";
      salonImg.src = galleryRoom.image;
      if (salonBadge) {
        salonBadge.hidden = galleryRoom.type !== "render";
      }
    }
  }

  // 2. Guest Words gentle crossfade
  const slides = Array.from(document.querySelectorAll(".review-slide"));
  const dots = Array.from(document.querySelectorAll(".review-dot"));

  if (slides.length > 1) {
    let activeIdx = 0;

    const showSlide = (idx) => {
      activeIdx = (idx + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const isActive = i === activeIdx;
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", String(!isActive));
      });
      dots.forEach((dot, i) => {
        const isActive = i === activeIdx;
        dot.classList.toggle("is-active", isActive);
        dot.setAttribute("aria-pressed", String(isActive));
      });
    };

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => showSlide(i));
    });

    if (!prefersReducedMotion.matches) {
      let timer = window.setInterval(() => showSlide(activeIdx + 1), 6500);
      const card = document.querySelector(".reviews-card");
      if (card) {
        card.addEventListener("mouseenter", () => window.clearInterval(timer));
        card.addEventListener("mouseleave", () => {
          window.clearInterval(timer);
          timer = window.setInterval(() => showSlide(activeIdx + 1), 6500);
        });
      }
    }
  }

  // 3. Booking placeholder button feedback (until real Airbnb/WhatsApp URLs arrive)
  const statusEl = document.getElementById("booking-status");
  document.querySelectorAll("[data-booking-placeholder]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const label = btn.getAttribute("data-booking-placeholder") || "Booking link";
      if (statusEl) {
        statusEl.textContent = `${label} will be linked here prior to opening.`;
      }
    });
  });
}
