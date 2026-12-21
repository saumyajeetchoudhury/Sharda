import {
  SHARDA_LOCATION,
  BOOKING_CONFIG,
  GALLERY_PHOTOS,
  SUITE_ROOMS,
  BHUBANESWAR_SPOTS,
  HOUSE_RHYTHM,
  GUEST_WORDS
} from '../data/sharda-data.js?v=8';
import { initHero3D } from './hero3d.js?v=8';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1. Filigree Page-Entry Curtain */
function initCurtain() {
  const curtain = document.getElementById('page-curtain');
  if (!curtain) return;
  const delay = prefersReducedMotion ? 50 : 550;
  window.setTimeout(() => curtain.classList.add('is-done'), delay);
}

/* 2. Magnetic Brass-Dot Cursor */
function initCursor() {
  if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.opacity = '1';
    ring.style.opacity = '1';
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  const tick = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('input, textarea, select')) {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
      return;
    }
    if (e.target.closest('a, button, .hotspot, .map-pin, .gallery-item')) {
      ring.classList.add('is-hover');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, .hotspot, .map-pin, .gallery-item')) {
      ring.classList.remove('is-hover');
    }
  });
}

/* 3. Sticky Header, Mobile Drawer & Lenis Smooth Scroll */
function initNavigation() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');

  const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 180);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      drawer.hidden = open;
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        drawer.hidden = true;
      });
    });
  }

  let lenis = null;
  if (!prefersReducedMotion && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({ duration: 1.05, smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  } else if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  const navCurtain = document.getElementById('nav-curtain');
  const stripes = navCurtain ? navCurtain.querySelectorAll('.nav-curtain__stripe') : [];
  const curtainMark = navCurtain ? navCurtain.querySelector('.nav-curtain__mark') : null;
  let isTransitioning = false;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      const target = id && id.length > 1 ? document.querySelector(id) : null;
      if (!target) return;
      e.preventDefault();

      const jumpToTarget = () => {
        if (lenis) {
          lenis.scrollTo(target, { immediate: true, offset: -72 });
        } else {
          const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 72);
          window.scrollTo({ top, behavior: 'instant' });
        }
        onScroll();
        if (window.ScrollTrigger) window.ScrollTrigger.update();
      };

      if (prefersReducedMotion || !navCurtain || !stripes.length || !window.gsap) {
        jumpToTarget();
        return;
      }

      if (isTransitioning) return;
      isTransitioning = true;

      window.gsap.timeline({
        onComplete: () => {
          window.gsap.set(navCurtain, { visibility: 'hidden' });
          isTransitioning = false;
        }
      })
        .set(navCurtain, { visibility: 'visible' })
        .set(stripes, { scaleY: 0, transformOrigin: 'top center' })
        .set(curtainMark, { opacity: 0, y: 6 })
        .to(stripes, {
          scaleY: 1,
          duration: 0.42,
          stagger: 0.032,
          ease: 'power2.inOut'
        })
        .to(curtainMark, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }, '-=0.18')
        .call(jumpToTarget)
        .to(curtainMark, { opacity: 0, y: -6, duration: 0.18, ease: 'power2.in' }, '+=0.05')
        .set(stripes, { transformOrigin: 'bottom center' })
        .to(stripes, {
          scaleY: 0,
          duration: 0.46,
          stagger: 0.032,
          ease: 'power2.inOut'
        }, '-=0.06');
    });
  });
}

/* 4. Hero Logo Scroll Handoff & Unpinned French-Door Arch Reveal */
function initFrenchDoors() {
  const heroLogo = document.getElementById('hero-logo');
  const heroSection = document.getElementById('hero');
  if (heroLogo && heroSection && !prefersReducedMotion && window.gsap && window.ScrollTrigger) {
    window.gsap.to(heroLogo, {
      y: -90,
      scale: 0.52,
      opacity: 0,
      ease: 'power2.in',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: '+=240',
        scrub: 0.5
      }
    });
  }

  const left = document.getElementById('door-left');
  const right = document.getElementById('door-right');
  const stage = document.getElementById('room-stage');
  if (!left || !right || !stage) return;

  if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) {
    left.style.display = 'none';
    right.style.display = 'none';
    return;
  }

  const tl = window.gsap.timeline({
    scrollTrigger: {
      trigger: stage,
      start: 'top 84%',
      end: 'top 28%',
      scrub: 0.65
    }
  });

  tl.to(left, { xPercent: -102, ease: 'power2.out' }, 0)
    .to(right, { xPercent: 102, ease: 'power2.out' }, 0);
}

/* 5. Interactive Suite Explorer with Floating Hotspot Labels */
function initSuiteExplorer() {
  const tabs = document.querySelectorAll('.room-tab');
  const mainImg = document.getElementById('room-main-img');
  const hotspotLayer = document.getElementById('hotspot-layer');
  const anglesWrap = document.getElementById('room-angles');
  const roomFrench = document.getElementById('room-french');
  const roomTitle = document.getElementById('room-title');
  const roomDesc = document.getElementById('room-desc');
  const hsTag = document.getElementById('hotspot-tag');
  const hsTitle = document.getElementById('hotspot-title');
  const hsDesc = document.getElementById('hotspot-desc');

  let activeRoomId = 'salon';
  let activeAngleIndex = 0;

  function renderHotspotDetail(hs) {
    if (!hs) return;
    hsTag.textContent = hs.tag;
    hsTitle.textContent = hs.title;
    hsDesc.textContent = hs.desc;
  }

  function renderAngle(angle) {
    mainImg.src = angle.src;
    mainImg.alt = angle.alt;
    hotspotLayer.innerHTML = '';

    angle.hotspots.forEach((hs, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `hotspot${idx === 0 ? ' is-active' : ''}`;
      btn.style.left = `${hs.x}%`;
      btn.style.top = `${hs.y}%`;
      btn.setAttribute('aria-label', `${hs.title} — ${hs.tag}`);
      btn.innerHTML = `+ <span class="hotspot__label">${hs.title}</span>`;

      const activate = () => {
        hotspotLayer.querySelectorAll('.hotspot').forEach((el) => el.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderHotspotDetail(hs);
      };

      btn.addEventListener('click', activate);
      btn.addEventListener('mouseenter', activate);
      hotspotLayer.appendChild(btn);
    });

    renderHotspotDetail(angle.hotspots[0]);
  }

  function renderRoom(roomId) {
    const room = SUITE_ROOMS[roomId];
    if (!room) return;
    activeRoomId = roomId;
    activeAngleIndex = 0;

    tabs.forEach((t) => {
      const match = t.dataset.room === roomId;
      t.classList.toggle('is-active', match);
      t.setAttribute('aria-selected', String(match));
    });

    roomFrench.textContent = room.frenchLabel;
    roomTitle.textContent = room.title;
    roomDesc.textContent = room.description;

    anglesWrap.innerHTML = '';
    room.angles.forEach((angle, idx) => {
      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.className = `angle-thumb${idx === 0 ? ' is-active' : ''}`;
      thumb.setAttribute('aria-label', `View ${angle.label}`);
      thumb.innerHTML = `<img src="${angle.src}" alt="${angle.alt}" loading="lazy" /><span>${angle.label}</span>`;
      thumb.addEventListener('click', () => {
        activeAngleIndex = idx;
        anglesWrap.querySelectorAll('.angle-thumb').forEach((el) => el.classList.remove('is-active'));
        thumb.classList.add('is-active');
        renderAngle(angle);
      });
      anglesWrap.appendChild(thumb);
    });

    renderAngle(room.angles[activeAngleIndex]);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => renderRoom(tab.dataset.room));
  });

  renderRoom(activeRoomId);
}

/* 6. Editorial Gallery + Fullscreen Lightbox */
function initGalleryAndLightbox() {
  const grid = document.getElementById('gallery-grid');
  const pills = document.querySelectorAll('.filter-pill');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCount = document.getElementById('lightbox-count');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  let visibleItems = [...GALLERY_PHOTOS];
  let currentIndex = 0;
  let touchStartX = 0;

  function openLightbox(index) {
    currentIndex = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[currentIndex];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = `${item.roomLabel} · ${item.title}`;
    lbCount.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(visibleItems.length).padStart(2, '0')}`;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  function renderGallery(filter) {
    visibleItems =
      filter === 'all' ? [...GALLERY_PHOTOS] : GALLERY_PHOTOS.filter((p) => p.room === filter);

    grid.innerHTML = '';
    visibleItems.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const classes = ['gallery-item'];
      if (item.featuredArch) classes.push('gallery-item--arch');
      if (item.orientation === 'portrait') classes.push('gallery-item--portrait');
      btn.className = classes.join(' ');
      btn.innerHTML = `
        <img class="editorial-photo" src="${item.src}" alt="${item.title}" loading="lazy" />
        <span class="gallery-item__caption">
          <span class="gallery-item__title">${item.title}</span>
          <span class="gallery-item__tag">${item.roomLabel}</span>
        </span>
      `;
      btn.addEventListener('click', () => openLightbox(idx));
      grid.appendChild(btn);
    });
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      renderGallery(pill.dataset.filter);
    });
  });

  lbClose?.addEventListener('click', closeLightbox);
  lbPrev?.addEventListener('click', () => openLightbox(currentIndex - 1));
  lbNext?.addEventListener('click', () => openLightbox(currentIndex + 1));

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  lightbox?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  lightbox?.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) {
      openLightbox(dx > 0 ? currentIndex - 1 : currentIndex + 1);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
  });

  renderGallery('all');
}

/* 7. Real Interactive Bhubaneswar Map (Leaflet + OpenStreetMap/CartoDB) */
function initBhubaneswarMap() {
  const mapEl = document.getElementById('bhubaneswar-map');
  const pillsWrap = document.getElementById('spot-pills');
  const recenterBtn = document.getElementById('map-recenter-btn');
  const categoryEl = document.getElementById('spot-category');
  const driveEl = document.getElementById('spot-drive');
  const nameEl = document.getElementById('spot-name');
  const noteEl = document.getElementById('spot-note');
  const tipEl = document.getElementById('spot-tip');
  if (!mapEl || !pillsWrap) return;

  const updateJournal = (spot) => {
    categoryEl.textContent = spot.category;
    driveEl.textContent = spot.driveTime;
    nameEl.textContent = spot.name;
    noteEl.textContent = spot.note;
    tipEl.textContent = `Journal note: ${spot.tip}`;
    pillsWrap.querySelectorAll('.spot-pill').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.id === spot.id);
    });
  };

  if (typeof window.L !== 'object') {
    updateJournal(BHUBANESWAR_SPOTS[0]);
    return;
  }

  const map = window.L.map(mapEl, {
    center: [SHARDA_LOCATION.lat, SHARDA_LOCATION.lng],
    zoom: 13,
    scrollWheelZoom: false
  });

  window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
  }).addTo(map);

  window.setTimeout(() => map.invalidateSize(), 400);

  // Sharda Home Marker
  const shardaIcon = window.L.divIcon({
    className: 'sharda-pin-wrap',
    html: '<div class="sharda-pin">✦ SHARDA</div>',
    iconSize: [0, 0]
  });
  window.L.marker([SHARDA_LOCATION.lat, SHARDA_LOCATION.lng], { icon: shardaIcon, zIndexOffset: 500 })
    .addTo(map)
    .bindPopup(`<strong>${SHARDA_LOCATION.title}</strong><br/>${SHARDA_LOCATION.neighbourhood}`);

  let activeRoute = null;
  const markersById = new Map();

  function selectSpot(spot, fly = true) {
    updateJournal(spot);

    markersById.forEach((marker, id) => {
      const dot = marker.getElement()?.querySelector('.landmark-pin');
      dot?.classList.toggle('is-active', id === spot.id);
    });

    if (activeRoute) {
      map.removeLayer(activeRoute);
    }
    activeRoute = window.L.polyline(
      [
        [SHARDA_LOCATION.lat, SHARDA_LOCATION.lng],
        [spot.lat, spot.lng]
      ],
      {
        color: '#15281e',
        weight: 2.5,
        dashArray: '6 6',
        opacity: 0.78
      }
    ).addTo(map);

    if (fly) {
      map.invalidateSize();
      const bounds = window.L.latLngBounds([
        [SHARDA_LOCATION.lat, SHARDA_LOCATION.lng],
        [spot.lat, spot.lng]
      ]);
      map.fitBounds(bounds, { padding: [56, 56], maxZoom: 14, animate: false });
    }
  }

  BHUBANESWAR_SPOTS.forEach((spot, idx) => {
    const icon = window.L.divIcon({
      className: 'landmark-pin-wrap',
      html: `<div class="landmark-pin${idx === 0 ? ' is-active' : ''}" title="${spot.name}"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    const marker = window.L.marker([spot.lat, spot.lng], { icon })
      .addTo(map)
      .bindTooltip(`${spot.name} (${spot.driveTime})`, { direction: 'top', offset: [0, -8] });

    marker.on('click', () => selectSpot(spot, true));
    markersById.set(spot.id, marker);

    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = `spot-pill${idx === 0 ? ' is-active' : ''}`;
    pill.dataset.id = spot.id;
    pill.textContent = spot.name;
    pill.addEventListener('click', () => selectSpot(spot, true));
    pillsWrap.appendChild(pill);
  });

  recenterBtn?.addEventListener('click', () => {
    map.flyTo([SHARDA_LOCATION.lat, SHARDA_LOCATION.lng], 15, { duration: 0.8 });
  });

  selectSpot(BHUBANESWAR_SPOTS[0], false);
}

/* 8. House Rhythm Tabs & Guest Words Crossfade */
function initRhythmAndReviews() {
  const tabs = document.querySelectorAll('.rhythm-tab');
  const heading = document.getElementById('rhythm-heading');
  const summary = document.getElementById('rhythm-summary');
  const list = document.getElementById('rhythm-list');

  function renderRhythm(key) {
    const data = HOUSE_RHYTHM[key];
    if (!data) return;
    tabs.forEach((t) => {
      const active = t.dataset.rhythm === key;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    heading.textContent = data.title;
    summary.textContent = data.summary;
    list.innerHTML = data.points.map((pt) => `<li>${pt}</li>`).join('');
  }

  tabs.forEach((tab) => tab.addEventListener('click', () => renderRhythm(tab.dataset.rhythm)));
  renderRhythm('morning');

  const quoteEl = document.getElementById('guest-quote');
  const sourceEl = document.getElementById('guest-source');
  let qIdx = 0;

  const showQuote = (i) => {
    quoteEl.textContent = GUEST_WORDS[i].quote;
    sourceEl.textContent = GUEST_WORDS[i].source;
  };
  showQuote(0);

  if (GUEST_WORDS.length > 1) {
    window.setInterval(() => {
      qIdx = (qIdx + 1) % GUEST_WORDS.length;
      showQuote(qIdx);
    }, 6000);
  }
}

/* 9. Interactive Plan Your Stay Inquiry Builder */
function initStayForm() {
  const checkin = document.getElementById('checkin');
  const checkout = document.getElementById('checkout');
  const guests = document.getElementById('guests');
  const purpose = document.getElementById('purpose');
  const notes = document.getElementById('notes');
  const preview = document.getElementById('stay-preview');
  const waBtn = document.getElementById('whatsapp-btn');
  const airbnbBtn = document.getElementById('airbnb-btn');
  const addressEl = document.getElementById('stay-address');

  if (addressEl) addressEl.textContent = BOOKING_CONFIG.addressLabel;
  if (airbnbBtn) airbnbBtn.href = BOOKING_CONFIG.airbnbUrl;

  function updateMessage() {
    const inVal = checkin.value || 'flexible dates';
    const outVal = checkout.value ? ` to ${checkout.value}` : '';
    const extra = notes.value.trim() ? ` Note: ${notes.value.trim()}` : '';
    const message = `Namaskar! I would like to inquire about staying at Sharda (${inVal}${outVal}) for ${guests.value} (${purpose.value}).${extra}`;
    preview.textContent = `Message preview: "${message}"`;
    waBtn.href = `https://wa.me/${BOOKING_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  [checkin, checkout, guests, purpose, notes].forEach((el) => {
    el?.addEventListener('input', updateMessage);
  });
  updateMessage();
}

/* Boot */
initCurtain();
initHero3D();
initCursor();
initNavigation();
initFrenchDoors();
initSuiteExplorer();
initGalleryAndLightbox();
initBhubaneswarMap();
initRhythmAndReviews();
initStayForm();
