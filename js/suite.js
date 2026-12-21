/**
 * Sharda Boutique Residence — Stage 4: The Suite Gallery
 * Builds suite room cards dynamically from content/rooms.json,
 * animates the French-door reveal on Le Salon, and sets up
 * ScrollTrigger horizontal scroll on desktop + touch swipe on tablet/mobile.
 */

function createSuiteCard(room, index, total) {
  const card = document.createElement("article");
  card.className = "suite-card";
  card.setAttribute("data-room-id", room.id);

  const media = document.createElement("div");
  media.className = "suite-card-media";

  if (room.image && room.type !== "placeholder") {
    const img = document.createElement("img");
    img.className = "suite-card-photo";
    img.src = room.image;
    img.alt = room.alt || room.title || room.room;
    img.loading = index === 0 ? "eager" : "lazy";
    img.decoding = "async";
    media.appendChild(img);

    if (room.type === "render") {
      const badge = document.createElement("div");
      badge.className = "render-tag";
      badge.innerHTML =
        '<span class="render-tag-dot" aria-hidden="true"></span><span>Design visualisation</span>';
      media.appendChild(badge);
    }

    if (room.slot === "suite-french-door") {
      const doors = document.createElement("div");
      doors.className = "french-doors";
      doors.setAttribute("aria-hidden", "true");
      doors.innerHTML =
        '<div class="french-door french-door--left"></div>' +
        '<div class="french-door french-door--right"></div>';
      media.appendChild(doors);
    }
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "suite-card-placeholder";
    const tag = document.createElement("span");
    tag.className = "placeholder-tag";
    tag.textContent = room.alt || `[[PHOTO: ${room.room} — pending]]`;
    const note = document.createElement("p");
    note.className = "placeholder-note";
    note.textContent = "16:9 frame — ready for Phase 2 photography.";
    placeholder.append(tag, note);
    media.appendChild(placeholder);
  }

  const body = document.createElement("div");
  body.className = "suite-card-body";

  const textGroup = document.createElement("div");
  const label = document.createElement("p");
  label.className = "suite-card-label";
  label.lang = "fr";
  label.textContent = room.frenchLabel || room.room;

  const title = document.createElement("h3");
  title.className = "suite-card-title";
  title.textContent = room.title || room.room;

  textGroup.append(label, title);

  const counter = document.createElement("span");
  counter.className = "suite-card-index";
  counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  body.append(textGroup, counter);
  card.append(media, body);
  return card;
}

export function initSuite(manifest, prefersReducedMotion, scrollToY) {
  const section = document.getElementById("suite");
  const stage = section?.querySelector(".suite-stage");
  const viewport = document.getElementById("suite-viewport");
  const track = document.getElementById("suite-track");
  const progressFill = document.getElementById("suite-progress-fill");
  const counterEl = document.getElementById("suite-counter");
  const prevBtn = document.getElementById("suite-prev");
  const nextBtn = document.getElementById("suite-next");

  if (!section || !stage || !viewport || !track) return;

  const rooms = manifest?.rooms ?? [];
  const suiteRooms = rooms.filter(
    (room) =>
      room.slot === "suite-french-door" ||
      room.slot === "suite" ||
      (Array.isArray(room.slots) && room.slots.includes("suite"))
  );

  track.innerHTML = "";
  suiteRooms.forEach((room, idx) => {
    track.appendChild(createSuiteCard(room, idx, suiteRooms.length));
  });

  const total = suiteRooms.length;
  if (!total) return;

  const updateReadout = (progress, activeIndex) => {
    const clamped = Math.max(0, Math.min(1, progress));
    if (progressFill) {
      const minScale = 1 / total;
      const scale = minScale + clamped * (1 - minScale);
      progressFill.style.transform = `scaleX(${scale.toFixed(4)})`;
    }
    if (counterEl) {
      const idx = Math.max(0, Math.min(total - 1, activeIndex));
      counterEl.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      if (prevBtn) prevBtn.disabled = idx === 0;
      if (nextBtn) nextBtn.disabled = idx === total - 1;
    }
  };

  updateReadout(0, 0);

  // French-door reveal on Le Salon
  const hasGsap = typeof window.gsap !== "undefined";
  const hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";
  const doorsWrap = track.querySelector(".french-doors");

  if (doorsWrap && !prefersReducedMotion.matches && hasGsap && hasScrollTrigger) {
    const leftDoor = doorsWrap.querySelector(".french-door--left");
    const rightDoor = doorsWrap.querySelector(".french-door--right");
    const gsap = window.gsap;

    const doorTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 72%",
        once: true,
      },
    });

    doorTl
      .to(leftDoor, {
        rotateY: -82,
        opacity: 0,
        duration: 1.15,
        ease: "power3.inOut",
      })
      .to(
        rightDoor,
        {
          rotateY: 82,
          opacity: 0,
          duration: 1.15,
          ease: "power3.inOut",
        },
        0
      )
      .set(doorsWrap, { display: "none" });
  } else if (doorsWrap) {
    doorsWrap.style.display = "none";
  }

  let horizontalTrigger = null;

  // Desktop pinned horizontal scroll via gsap.matchMedia
  if (!prefersReducedMotion.matches && hasGsap && hasScrollTrigger) {
    const gsap = window.gsap;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 64rem)", () => {
      const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          pin: true,
          scrub: 0.75,
          start: "top 72px",
          end: () => `+=${Math.max(400, getDistance())}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.round(self.progress * (total - 1));
            updateReadout(self.progress, idx);
          },
        },
      });

      horizontalTrigger = tween.scrollTrigger;

      return () => {
        horizontalTrigger = null;
        gsap.set(track, { clearProps: "transform" });
      };
    });
  }

  // Native horizontal swipe tracking (mobile / tablet / reduced motion)
  const syncSwipeProgress = () => {
    if (horizontalTrigger) return;
    const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
    const progress = viewport.scrollLeft / maxScroll;
    const idx = Math.round(progress * (total - 1));
    updateReadout(progress, idx);
  };

  viewport.addEventListener("scroll", syncSwipeProgress, { passive: true });

  // Prev / Next buttons (work in both swipe mode and desktop pinned mode)
  const stepToIndex = (delta) => {
    const cards = Array.from(track.querySelectorAll(".suite-card"));
    if (!cards.length) return;

    if (horizontalTrigger) {
      const currentIdx = Math.round(horizontalTrigger.progress * (total - 1));
      const targetIdx = Math.max(0, Math.min(total - 1, currentIdx + delta));
      const targetProgress = total > 1 ? targetIdx / (total - 1) : 0;
      const targetY =
        horizontalTrigger.start +
        targetProgress * (horizontalTrigger.end - horizontalTrigger.start);
      if (typeof scrollToY === "function") {
        scrollToY(targetY);
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
      return;
    }

    const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
    const currentIdx = Math.round((viewport.scrollLeft / maxScroll) * (total - 1));
    const targetIdx = Math.max(0, Math.min(total - 1, currentIdx + delta));
    const targetCard = cards[targetIdx];
    const gutter = cards[0].offsetLeft;
    viewport.scrollTo({
      left: Math.max(0, targetCard.offsetLeft - gutter),
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
  };

  if (prevBtn) prevBtn.addEventListener("click", () => stepToIndex(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepToIndex(1));
}
