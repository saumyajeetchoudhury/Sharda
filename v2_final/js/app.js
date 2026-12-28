import { initMotion } from './motion.js?v=14';
import { initChronicles } from './chronicles.js?v=12';
import {
  SHARDA_LOCATION,
  BOOKING_CONFIG,
  GALLERY_PHOTOS,
  SUITE_ROOMS,
  BHUBANESWAR_SPOTS,
  HOUSE_RHYTHM,
  HOUSE_FAQ,
  GUEST_WORDS
} from '../data/sharda-data.js?v=29';
import { ROUTES } from '../data/routes.js?v=1';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 2. Magnetic Brass-Dot Cursor */
function initCursor() {
  if (prefersReducedMotion || window.matchMedia('(pointer: coarse), (hover: none)').matches) return;
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  let running = false;
  const tick = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    if (Math.abs(mouseX - ringX) > 0.2 || Math.abs(mouseY - ringY) > 0.2) requestAnimationFrame(tick);
    else running = false;
  };

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    const typing = Boolean(e.target.closest?.('input, textarea, select'));
    dot.style.opacity = typing ? '0' : '1';
    ring.style.opacity = typing ? '0' : '1';
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    if (!running) { running = true; requestAnimationFrame(tick); }
  });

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
    if (e.target.closest('a, button, .hotspot, .sharda-pin, .landmark-pin, .gallery-item, .cb-cover, .cb-ph, .cb-slot, .cb-pills button, .cb-dia button')) {
      ring.classList.add('is-hover');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, .hotspot, .sharda-pin, .landmark-pin, .gallery-item, .cb-cover, .cb-ph, .cb-slot, .cb-pills button, .cb-dia button')) {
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
    const setDrawer = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      drawer.hidden = !open;
    };
    toggle.addEventListener('click', () => setDrawer(toggle.getAttribute('aria-expanded') !== 'true'));
    drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setDrawer(false)));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) { setDrawer(false); toggle.focus(); }
    });
    window.matchMedia('(min-width: 921px)').addEventListener('change', (e) => { if (e.matches) setDrawer(false); });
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

  window.__sharda = { lenis };

  const navCurtain = document.getElementById('nav-curtain');
  const stripes = navCurtain ? navCurtain.querySelectorAll('.nav-curtain__stripe') : [];
  const curtainMark = navCurtain ? navCurtain.querySelector('.nav-curtain__mark') : null;
  let isTransitioning = false;
  let currentTarget = null;
  const jumpTo = (y) => {
    if (lenis) lenis.scrollTo(y, { immediate: true });
    else window.scrollTo({ top: y, behavior: 'instant' });
  };
  const jumpToTarget = () => {
    const target = currentTarget;
    if (!target) return;
    // "The Suite" lands with the doors already open, not on a closed door
    const pin = target.id === 'suite' && window.innerWidth > 960 && window.ScrollTrigger
      ? window.ScrollTrigger.getAll().find((st) => st.pin && st.trigger && st.trigger.id === 'room-stage')
      : null;
    if (pin) jumpTo(pin.start + (pin.end - pin.start) * 0.97);
    else jumpTo(Math.max(0, target.getBoundingClientRect().top + window.scrollY - 72));
    onScroll();
    if (window.ScrollTrigger) window.ScrollTrigger.update();
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      const target = id && id.length > 1 ? document.querySelector(id) : null;
      if (!target) return;
      e.preventDefault();
      currentTarget = target;

      if (prefersReducedMotion || !navCurtain || !stripes.length || !window.gsap) {
        jumpToTarget();
        return;
      }

      if (isTransitioning) return; // the running curtain will land on the latest target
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
          duration: 0.26,
          stagger: 0.018,
          ease: 'power2.inOut'
        })
        .to(curtainMark, { opacity: 1, y: 0, duration: 0.14, ease: 'power2.out' }, '-=0.18')
        .call(jumpToTarget)
        .to(curtainMark, { opacity: 0, y: -6, duration: 0.12, ease: 'power2.in' }, '+=0.05')
        .set(stripes, { transformOrigin: 'bottom center' })
        .to(stripes, {
          scaleY: 0,
          duration: 0.3,
          stagger: 0.018,
          ease: 'power2.inOut'
        }, '-=0.06');
    });
  });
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
    document.dispatchEvent(new CustomEvent('sharda:angle'));
    mainImg.src = angle.src;
    mainImg.alt = angle.alt;
    hotspotLayer.innerHTML = '';

    angle.hotspots.forEach((hs, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `hotspot${idx === 0 ? ' is-active' : ''}${hs.tight ? ' hotspot--tight' : ''}`;
      btn.style.left = `${hs.x}%`;
      btn.style.top = `${hs.y}%`;
      btn.dataset.h = hs.h || (hs.x < 30 ? 'start' : hs.x > 70 ? 'end' : 'mid');
      btn.dataset.v = hs.v || (hs.y < 40 ? 'below' : 'above');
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
    anglesWrap.hidden = room.angles.length < 2;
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

  let lastFocused = null;

  function openLightbox(index) {
    const wasClosed = lightbox.hidden;
    if (wasClosed) lastFocused = document.activeElement;
    currentIndex = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[currentIndex];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = `${item.roomLabel} · ${item.title}`;
    lbCount.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(visibleItems.length).padStart(2, '0')}`;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    window.__sharda?.lenis?.stop();
    if (wasClosed) lbClose?.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    window.__sharda?.lenis?.start();
    lastFocused?.focus();
  }

  pills.forEach((pill) => {
    const key = pill.dataset.filter;
    const count = key === 'all' ? GALLERY_PHOTOS.length : GALLERY_PHOTOS.filter((p) => p.room === key).length;
    const baseLabel = pill.textContent.trim().replace(/\s*\(\d+\)$/, '');
    pill.textContent = `${baseLabel} (${count})`;
  });

  const cards = GALLERY_PHOTOS.map((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const classes = ['gallery-item'];
    if (item.featuredArch) classes.push('gallery-item--arch');
    if (item.orientation === 'portrait') classes.push('gallery-item--portrait');
    if (item.orientation === 'landscape') classes.push('gallery-item--landscape');
    btn.className = classes.join(' ');
    btn.innerHTML = `
      <span class="gallery-item__media">
        <img class="editorial-photo" src="${item.src}" alt="${item.title}" loading="lazy" />
      </span>
      <span class="gallery-item__caption">
        <span class="gallery-item__title">${item.title}</span>
        <span class="gallery-item__tag">${item.roomLabel}</span>
      </span>
    `;
    btn.addEventListener('click', () => openLightbox(visibleItems.indexOf(item)));
    grid.appendChild(btn);
    return { item, btn };
  });

  function renderGallery(filter) {
    visibleItems =
      filter === 'all' ? [...GALLERY_PHOTOS] : GALLERY_PHOTOS.filter((p) => p.room === filter);
    const { gsap, Flip, ScrollTrigger } = window;
    const animate = gsap && Flip && !prefersReducedMotion;
    const buttons = cards.map((c) => c.btn);
    // finish any reveal still running so no card is left clipped
    if (animate) buttons.forEach((b) => gsap.set(b, { clearProps: 'clipPath' }));
    const state = animate ? Flip.getState(buttons) : null;
    grid.dataset.filter = filter;
    cards.forEach(({ item, btn }) => { btn.hidden = !visibleItems.includes(item); });
    if (!animate) return;
    Flip.from(state, {
      duration: 0.8, ease: 'power3.inOut', stagger: 0.025, absolute: true, scale: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, duration: 0.6 }),
      onComplete: () => ScrollTrigger?.refresh()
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
    if (!e.target.closest('img, button')) closeLightbox();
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
    if (e.key === 'Tab') {
      // keep keyboard focus inside the open lightbox
      const items = [lbClose, lbPrev, lbNext];
      const step = e.shiftKey ? -1 : 1;
      const at = items.indexOf(document.activeElement);
      e.preventDefault();
      items[at === -1 ? 0 : (at + step + items.length) % items.length].focus();
    }
    if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
  });

}

/* Encoded polyline (precision 5) -> [[lat, lng], ...] */
function decodePolyline(str) {
  const out = [];
  let i = 0, lat = 0, lng = 0;
  while (i < str.length) {
    for (let k = 0; k < 2; k += 1) {
      let shift = 0, result = 0, b;
      do { b = str.charCodeAt(i++) - 63; result |= (b & 31) << shift; shift += 5; } while (b >= 32);
      const d = result & 1 ? ~(result >> 1) : result >> 1;
      if (k === 0) lat += d; else lng += d;
    }
    out.push([lat / 1e5, lng / 1e5]);
  }
  return out;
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
    driveEl.title = ROUTES[spot.id] ? 'By road, estimated without traffic' : '';
    nameEl.textContent = spot.name;
    noteEl.textContent = spot.note;
    tipEl.textContent = `Journal note: ${spot.tip}`;
    pillsWrap.querySelectorAll('.spot-pill').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.id === spot.id);
    });
  };

  let selectRef = null;
  BHUBANESWAR_SPOTS.forEach((spot, idx) => {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = `spot-pill${idx === 0 ? ' is-active' : ''}`;
    pill.dataset.id = spot.id;
    pill.textContent = spot.name;
    pill.addEventListener('click', () => (selectRef ? selectRef(spot, true) : updateJournal(spot)));
    pillsWrap.appendChild(pill);
  });
  const mapsLink = document.getElementById('sharda-maps-link');
  if (mapsLink && SHARDA_LOCATION.mapsUrl) mapsLink.href = SHARDA_LOCATION.mapsUrl;

  const mapNote = (text) => {
    if (mapEl.querySelector('.map-note')) return;
    const note = document.createElement('p');
    note.className = 'map-note';
    note.textContent = text;
    mapEl.appendChild(note);
  };

  if (typeof window.L !== 'object') {
    updateJournal(BHUBANESWAR_SPOTS[0]);
    if (recenterBtn) recenterBtn.hidden = true;
    mapNote('The map could not load. Open Sharda in Google Maps with the link below.');
    return;
  }

  const map = window.L.map(mapEl, {
    center: [SHARDA_LOCATION.lat, SHARDA_LOCATION.lng],
    zoom: 13,
    scrollWheelZoom: false
  });

  window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors · routes via routing.openstreetmap.de',
    maxZoom: 19
  }).addTo(map).once('tileerror', () => mapNote('Map tiles could not load. The landmarks below still work, and Google Maps is one tap away.'));

  window.setTimeout(() => map.invalidateSize(), 400);
  if (typeof ResizeObserver === 'function') new ResizeObserver(() => map.invalidateSize()).observe(mapEl);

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

    if (activeRoute) activeRoute.forEach((layer) => map.removeLayer(layer));
    activeRoute = [];
    const from = [SHARDA_LOCATION.lat, SHARDA_LOCATION.lng];
    const to = [spot.lat, spot.lng];
    let pts = null;
    try { pts = ROUTES[spot.id] ? decodePolyline(ROUTES[spot.id].p) : null; } catch (err) { pts = null; }
    let inked = [];
    if (pts && pts.length > 1) {
      // the real road: a brass casing under a solid emerald line
      const casing = window.L.polyline(pts, { color: '#d4b078', weight: 7, opacity: 0.55, lineCap: 'round', lineJoin: 'round', interactive: false }).addTo(map);
      const road = window.L.polyline(pts, { color: '#15281e', weight: 3.2, opacity: 0.92, lineCap: 'round', lineJoin: 'round', interactive: false }).addTo(map);
      activeRoute.push(casing, road);
      inked = [casing, road];
      // a short dashed step from the road's end to the place itself
      const end = pts[pts.length - 1];
      if (map.distance(end, to) > 25) {
        activeRoute.push(window.L.polyline([end, to], { color: '#15281e', weight: 2, dashArray: '2 6', opacity: 0.7, interactive: false }).addTo(map));
      }
    } else {
      // no stored road: fall back to a straight dashed line
      const line = window.L.polyline([from, to], { color: '#15281e', weight: 2.5, dashArray: '6 6', opacity: 0.78, interactive: false }).addTo(map);
      activeRoute.push(line);
    }

    if (fly) {
      map.invalidateSize();
      const bounds = window.L.latLngBounds(pts && pts.length > 1 ? pts.concat([to]) : [from, to]);
      const pad = window.innerWidth <= 768 ? 28 : 56;
      map.fitBounds(bounds, { paddingTopLeft: [pad, pad], paddingBottomRight: [pad, pad + 28], maxZoom: 15, animate: false });
      document.dispatchEvent(new CustomEvent('sharda:route', {
        detail: { paths: inked.map((l) => l.getElement()).filter(Boolean), animate: true }
      }));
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
      .bindTooltip(`${spot.name} · ${spot.driveTime}`, { direction: 'top', offset: [0, -8] });

    marker.on('click', () => selectSpot(spot, true));
    markersById.set(spot.id, marker);

  });
  selectRef = selectSpot;

  recenterBtn?.addEventListener('click', () => {
    map.invalidateSize();
    const at = [SHARDA_LOCATION.lat, SHARDA_LOCATION.lng];
    if (prefersReducedMotion) map.setView(at, 15, { animate: false });
    else map.flyTo(at, 15, { duration: 0.8 });
  });

  selectSpot(BHUBANESWAR_SPOTS[0], false);
}

/* 8. House Rhythm Tabs & Guest Words Crossfade */
function initRhythmAndReviews() {
  const tabs = document.querySelectorAll('.rhythm-tab');
  const heading = document.getElementById('rhythm-heading');
  const summary = document.getElementById('rhythm-summary');
  const list = document.getElementById('rhythm-list');
  const faqEl = document.getElementById('rhythm-faq');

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
    document.dispatchEvent(new CustomEvent('sharda:rhythm', { detail: { key } }));
  }

  tabs.forEach((tab) => tab.addEventListener('click', () => renderRhythm(tab.dataset.rhythm)));
  renderRhythm('morning');
  if (faqEl) {
    faqEl.innerHTML = HOUSE_FAQ.map((f, i) =>
      `<details class="faq__item" name="rhythm-faq"${i === 0 ? ' open' : ''}><summary>${f.q}</summary><p>${f.a}</p></details>`).join('');
    if (window.gsap && !prefersReducedMotion) {
      window.gsap.fromTo(faqEl.children, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.09, ease: 'power3.out', delay: 0.25, clearProps: 'transform' });
    }
  }
  // opening or closing an answer changes the section height
  faqEl?.addEventListener('toggle', () => window.ScrollTrigger?.refresh(), true);

  const quoteEl = document.getElementById('guest-quote');
  const sourceEl = document.getElementById('guest-source');
  let qIdx = 0;

  const showQuote = (i) => {
    quoteEl.textContent = GUEST_WORDS[i].quote;
    sourceEl.textContent = GUEST_WORDS[i].source;
  };
  showQuote(0);

  if (GUEST_WORDS.length > 1 && !prefersReducedMotion) {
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
  const bookingBtn = document.getElementById('booking-btn');
  const agodaBtn = document.getElementById('agoda-btn');
  const bookExpand = document.getElementById('book-expand');
  const platformsToggle = document.getElementById('book-platforms-toggle');
  const platformsPanel = document.getElementById('book-platforms-panel');
  const platformLinks = platformsPanel ? [...platformsPanel.querySelectorAll('a')] : [];
  const addressEl = document.getElementById('stay-address');

  if (addressEl) addressEl.textContent = BOOKING_CONFIG.addressLabel;
  if (airbnbBtn) airbnbBtn.href = BOOKING_CONFIG.airbnbUrl;
  if (bookingBtn) bookingBtn.href = BOOKING_CONFIG.bookingUrl;
  if (agodaBtn) agodaBtn.href = BOOKING_CONFIG.agodaUrl;

  if (bookExpand && platformsToggle && platformsPanel) {
    const setExpanded = (open) => {
      bookExpand.dataset.expanded = String(open);
      platformsToggle.setAttribute('aria-expanded', String(open));
      platformsPanel.setAttribute('aria-hidden', String(!open));
      platformLinks.forEach((link) => {
        link.tabIndex = open ? 0 : -1;
      });
    };
    platformsToggle.addEventListener('click', () => {
      setExpanded(bookExpand.dataset.expanded !== 'true');
    });
    document.addEventListener('click', (e) => {
      if (bookExpand.dataset.expanded === 'true' && !e.target.closest('#book-expand')) setExpanded(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && bookExpand.dataset.expanded === 'true') {
        setExpanded(false);
        platformsToggle.focus();
      }
    });
  }

  function updateMessage() {
    const inVal = checkin.value || 'flexible dates';
    const outVal = checkout.value ? ` to ${checkout.value}` : '';
    const extra = notes.value.trim() ? ` Note: ${notes.value.trim()}` : '';
    const message = `Namaskar! I would like to enquire about staying at Sharda (${inVal}${outVal}) for ${guests.value} (${purpose.value}).${extra}`;
    preview.textContent = `Message preview: “${message}”`;
    waBtn.href = `https://wa.me/${BOOKING_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  checkin?.addEventListener('input', () => {
    checkout.min = checkin.value || '';
    if (checkin.value && checkout.value && checkout.value < checkin.value) checkout.value = '';
  });
  [checkin, checkout, guests, purpose, notes].forEach((el) => {
    el?.addEventListener('input', updateMessage);
  });
  checkin?.closest('form')?.addEventListener('submit', (e) => e.preventDefault());
  updateMessage();
}

/* Arrow-key navigation for the tab rows */
function initTabKeys() {
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    list.addEventListener('keydown', (e) => {
      const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      const tabs = [...list.querySelectorAll('[role="tab"]')];
      const at = tabs.indexOf(document.activeElement);
      if (at === -1 || !(e.key in keys || e.key === 'Home' || e.key === 'End')) return;
      e.preventDefault();
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (at + keys[e.key] + tabs.length) % tabs.length;
      tabs[next].focus();
      tabs[next].click();
    });
  });
}

/* Boot */
initCursor();
initNavigation();
initSuiteExplorer();
initGalleryAndLightbox();
initBhubaneswarMap();
initRhythmAndReviews();
initStayForm();
initTabKeys();
initChronicles();
initMotion();
window.addEventListener('pageshow', (e) => { if (e.persisted) window.ScrollTrigger?.refresh(); });
