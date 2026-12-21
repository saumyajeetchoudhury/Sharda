// Sharda v2 — Three.js 3D Ambient Golden Light Motes for Hero Backdrop

export async function initHero3D() {
  const hero = document.getElementById('hero');
  const canvas = document.getElementById('hero-3d-canvas');
  if (!hero || !canvas) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  try {
    const THREE = await import('https://esm.sh/three@0.170.0');

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    const moteCount = 65;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i += 1) {
      motePos[i * 3] = (Math.random() - 0.5) * 18;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }

    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xd4b078,
      size: 0.06,
      transparent: true,
      opacity: 0.65
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    function resize() {
      const w = hero.clientWidth || window.innerWidth;
      const h = hero.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    let targetRotX = 0;
    let targetRotY = 0;

    window.addEventListener('mousemove', (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetRotY = nx * 0.12;
      targetRotX = -ny * 0.08;
    });

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(hero);

    let rafId = 0;
    const clock = new THREE.Clock();

    function animate() {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const scrollProgress = Math.min(Math.max(window.scrollY / (window.innerHeight * 0.85), 0), 1);

      motes.rotation.x += (targetRotX - scrollProgress * 0.25 - motes.rotation.x) * 0.06;
      motes.rotation.y += (targetRotY + t * 0.025 + scrollProgress * 0.35 - motes.rotation.y) * 0.06;

      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('beforeunload', () => cancelAnimationFrame(rafId));
  } catch {
    // Graceful fallback
  }
}
