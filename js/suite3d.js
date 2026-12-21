/**
 * Sharda Boutique Residence — Stage 7: Suite in 3D (Dollhouse)
 * Loads models/suite.glb (Draco-compressed), animates walls rising and
 * furniture dropping in on scroll, glides camera across Salon -> Bedroom -> Bath,
 * supports room focus pills + match-cut render crossfade, pauses off-screen,
 * and falls back to a static image under prefers-reduced-motion.
 */

import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const CAMERA_PRESETS = {
  overview: {
    pos: new THREE.Vector3(0.0, 10.2, 15.6),
    target: new THREE.Vector3(0.0, 0.7, 0.0),
    matchRoomId: null,
  },
  salon: {
    pos: new THREE.Vector3(-4.8, 3.8, 5.4),
    target: new THREE.Vector3(-4.8, 0.85, 0.1),
    matchRoomId: "salon-a",
  },
  bedroom: {
    pos: new THREE.Vector3(-0.2, 4.4, 6.8),
    target: new THREE.Vector3(0.1, 0.85, 0.2),
    matchRoomId: "chambre-b",
  },
  bath: {
    pos: new THREE.Vector3(4.8, 4.2, 5.0),
    target: new THREE.Vector3(4.8, 0.75, 0.3),
    matchRoomId: null,
  },
};

export function initSuite3D(manifest, prefersReducedMotion) {
  const section = document.getElementById("suite-3d");
  const stage = document.getElementById("suite3d-stage");
  const canvas = document.getElementById("suite3d-canvas");
  const statusOverlay = document.getElementById("suite3d-status");
  const matchcutWrap = document.getElementById("suite3d-matchcut");
  const matchcutImg = document.getElementById("suite3d-matchcut-img");
  const matchcutBadge = document.getElementById("suite3d-matchcut-badge");
  const matchcutBtn = document.getElementById("suite3d-matchcut-btn");
  const roomButtons = Array.from(document.querySelectorAll("[data-suite3d-room]"));

  if (!section || !stage || !canvas) return;

  const rooms = manifest?.rooms ?? [];
  const getRoomById = (id) => rooms.find((r) => r.id === id);

  // Reduced-motion fallback: show static hero render instead of WebGL
  if (prefersReducedMotion.matches) {
    const fallbackRoom = getRoomById("chambre-a") || rooms[0];
    if (fallbackRoom && fallbackRoom.image && matchcutWrap && matchcutImg) {
      matchcutImg.src = fallbackRoom.image;
      matchcutImg.alt = fallbackRoom.alt || "Sharda suite visualisation";
      matchcutWrap.classList.add("is-visible");
      if (matchcutBadge) matchcutBadge.hidden = fallbackRoom.type !== "render";
    }
    if (statusOverlay) statusOverlay.classList.add("is-hidden");
    if (matchcutBtn) matchcutBtn.hidden = true;
    return;
  }

  // Scene & Renderer
  const isPhone = window.innerWidth < 768;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isPhone,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isPhone ? 1.25 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    38,
    Math.max(1, stage.clientWidth) / Math.max(1, stage.clientHeight),
    0.1,
    60
  );
  camera.position.copy(CAMERA_PRESETS.overview.pos);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 3.5;
  controls.maxDistance = 17;
  controls.maxPolarAngle = Math.PI * 0.46;
  controls.minPolarAngle = Math.PI * 0.14;
  controls.target.copy(CAMERA_PRESETS.overview.target);
  controls.update();

  // Warm daylight lighting matching brand palette
  const hemiLight = new THREE.HemisphereLight(0xfff7ea, 0xcab89d, 1.35);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.45);
  keyLight.position.set(6, 12, 8);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xe5eedf, 0.55);
  fillLight.position.set(-7, 6, -5);
  scene.add(fillLight);

  // State for scroll assembly & camera glide
  const walls = [];
  const furniture = [];
  let isVisible = false;
  let rafId = null;
  let userInteracted = false;
  let activeRoomKey = "overview";
  let matchcutActive = false;

  controls.addEventListener("start", () => {
    userInteracted = true;
  });

  // Resize handler
  const resize = () => {
    const w = Math.max(1, stage.clientWidth);
    const h = Math.max(1, stage.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);

  // Render loop (paused when off-screen)
  const renderLoop = () => {
    if (!isVisible) {
      rafId = null;
      return;
    }
    controls.update();
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(renderLoop);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(renderLoop);
        }
      });
    },
    { threshold: 0.05 }
  );
  io.observe(section);

  // Apply scroll assembly progress (0 -> 1)
  const applyScrollProgress = (progress) => {
    // 1. Walls rise (0.0 -> 0.42)
    const wallT = Math.max(0.05, Math.min(1, progress / 0.42));
    walls.forEach((w) => {
      w.scale.y = wallT;
    });

    // 2. Furniture drops in (0.28 -> 0.68)
    const furnBase = Math.max(0, Math.min(1, (progress - 0.28) / 0.40));
    furniture.forEach((f, idx) => {
      const stagger = (idx / Math.max(1, furniture.length)) * 0.22;
      const localT = Math.max(0, Math.min(1, (furnBase - stagger) / 0.78));
      const eased = 1 - Math.pow(1 - localT, 3);
      f.position.y = f.userData.baseY + (1 - eased) * 0.9;
    });

    // 3. Camera glide across Salon -> Bedroom -> Bath (0.45 -> 1.0) if user hasn't orbited
    if (!userInteracted && progress > 0.45) {
      const camT = Math.max(0, Math.min(1, (progress - 0.45) / 0.55));
      const p0 = CAMERA_PRESETS.overview;
      const p1 = CAMERA_PRESETS.salon;
      const p2 = CAMERA_PRESETS.bedroom;
      const p3 = CAMERA_PRESETS.bath;

      if (camT < 0.33) {
        const k = camT / 0.33;
        camera.position.lerpVectors(p0.pos, p1.pos, k);
        controls.target.lerpVectors(p0.target, p1.target, k);
      } else if (camT < 0.66) {
        const k = (camT - 0.33) / 0.33;
        camera.position.lerpVectors(p1.pos, p2.pos, k);
        controls.target.lerpVectors(p1.target, p2.target, k);
      } else {
        const k = (camT - 0.66) / 0.34;
        camera.position.lerpVectors(p2.pos, p3.pos, k);
        controls.target.lerpVectors(p2.target, p3.target, k);
      }
    }
  };

  // Match-cut helper
  const updateMatchcutUI = (roomKey) => {
    const preset = CAMERA_PRESETS[roomKey] || CAMERA_PRESETS.overview;
    const matched = preset.matchRoomId ? getRoomById(preset.matchRoomId) : null;

    if (matchcutBtn) {
      matchcutBtn.hidden = !matched;
      matchcutBtn.textContent = matchcutActive ? "Back to 3D Dollhouse" : "Match with Render";
    }

    if (!matchcutActive || !matched || !matched.image) {
      if (matchcutWrap) matchcutWrap.classList.remove("is-visible");
      return;
    }

    if (matchcutImg && matchcutWrap) {
      matchcutImg.src = matched.image;
      matchcutImg.alt = matched.alt || matched.title;
      if (matchcutBadge) matchcutBadge.hidden = matched.type !== "render";
      matchcutWrap.classList.add("is-visible");
    }
  };

  const focusRoom = (roomKey) => {
    const preset = CAMERA_PRESETS[roomKey];
    if (!preset) return;
    activeRoomKey = roomKey;
    userInteracted = true;
    matchcutActive = false;

    roomButtons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-suite3d-room") === roomKey;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    updateMatchcutUI(roomKey);

    if (typeof window.gsap !== "undefined") {
      window.gsap.to(camera.position, {
        x: preset.pos.x,
        y: preset.pos.y,
        z: preset.pos.z,
        duration: 1.0,
        ease: "power2.inOut",
      });
      window.gsap.to(controls.target, {
        x: preset.target.x,
        y: preset.target.y,
        z: preset.target.z,
        duration: 1.0,
        ease: "power2.inOut",
      });
    } else {
      camera.position.copy(preset.pos);
      controls.target.copy(preset.target);
    }
  };

  roomButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-suite3d-room");
      if (key) focusRoom(key);
    });
  });

  if (matchcutBtn) {
    matchcutBtn.addEventListener("click", () => {
      matchcutActive = !matchcutActive;
      updateMatchcutUI(activeRoomKey);
    });
  }

  // Load Draco-compressed GLB
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");

  const gltfLoader = new GLTFLoader();
  gltfLoader.setDRACOLoader(dracoLoader);

  gltfLoader.load(
    "models/suite.glb?v=7",
    (gltf) => {
      const root = gltf.scene;
      scene.add(root);

      root.traverse((obj) => {
        if (!obj.isMesh) return;
        if (obj.name.startsWith("Wall_")) {
          walls.push(obj);
        } else if (obj.name.startsWith("Furn_")) {
          obj.userData.baseY = obj.position.y;
          furniture.push(obj);
        }
      });

      if (statusOverlay) statusOverlay.classList.add("is-hidden");

      // Wire ScrollTrigger assembly & camera glide
      if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
        window.ScrollTrigger.create({
          trigger: section,
          start: "top 80%",
          end: "bottom 55%",
          scrub: 0.6,
          onUpdate: (self) => applyScrollProgress(self.progress),
        });
      } else {
        applyScrollProgress(1);
      }

      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(renderLoop);
      }
    },
    undefined,
    (err) => {
      console.warn("[Sharda] Could not load models/suite.glb:", err);
      if (statusOverlay) {
        statusOverlay.innerHTML =
          '<span class="placeholder-tag">[[3D: models/suite.glb unavailable]]</span>';
      }
    }
  );
}
