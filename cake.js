import * as THREE from './three.module.min.js?v=4';

/* ================================================================
   3D 生日蛋糕 · Three.js
   奶油、莓果、金色烛台；支持左右拖动旋转
   ================================================================ */

export function createCake(container) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 100);
  camera.position.set(0, 3.5, 8.0);
  camera.lookAt(0, 1.85, 0);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const group = new THREE.Group();
  group.rotation.y = -0.35;
  scene.add(group);

  /* ---------------- 材质 ---------------- */
  const cream = new THREE.MeshStandardMaterial({
    color: 0xfff3e2,
    roughness: 0.62,
    metalness: 0.01
  });
  const creamLight = new THREE.MeshStandardMaterial({
    color: 0xfffbf3,
    roughness: 0.55,
    metalness: 0.01
  });
  const blush = new THREE.MeshStandardMaterial({
    color: 0xf1c0ca,
    roughness: 0.58,
    metalness: 0.01
  });
  const frosting = new THREE.MeshStandardMaterial({
    color: 0xfffaf1,
    roughness: 0.48,
    metalness: 0.01
  });
  const berry = new THREE.MeshStandardMaterial({
    color: 0xa8445a,
    roughness: 0.45,
    metalness: 0.02
  });
  const gold = new THREE.MeshStandardMaterial({
    color: 0xc49a63,
    roughness: 0.28,
    metalness: 0.72
  });
  const sage = new THREE.MeshStandardMaterial({
    color: 0x8b9a80,
    roughness: 0.65,
    metalness: 0.01
  });

  /* ---------------- 光 ---------------- */
  scene.add(new THREE.HemisphereLight(0xfff8ee, 0xd8b2a7, 0.7));
  scene.add(new THREE.AmbientLight(0xfff4e8, 0.22));

  const key = new THREE.DirectionalLight(0xfff1dd, 2.1);
  key.position.set(5, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 24;
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 7;
  key.shadow.camera.bottom = -3;
  key.shadow.bias = -0.0004;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xffc9d4, 0.75);
  fill.position.set(-5, 3.5, 4);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffdfb1, 1.0);
  rim.position.set(0, 4.5, -6);
  scene.add(rim);

  /* ---------------- 地面阴影 ---------------- */
  const shadowPlane = new THREE.Mesh(
    new THREE.CircleGeometry(4.8, 64),
    new THREE.ShadowMaterial({ color: 0x4a1f2a, opacity: 0.16 })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.005;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  /* ---------------- 工具 ---------------- */
  function addCylinder(radius, height, y, material, segments = 64) {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, height, segments),
      material
    );
    mesh.position.y = y;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }

  function addTorus(radius, tube, y, material) {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(radius, tube, 8, 96),
      material
    );
    mesh.rotation.x = Math.PI / 2;
    mesh.position.y = y;
    mesh.castShadow = true;
    group.add(mesh);
    return mesh;
  }

  function addSphere(x, y, z, radius, material, scale = [1, 1, 1]) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 16, 12),
      material
    );
    mesh.position.set(x, y, z);
    mesh.scale.set(scale[0], scale[1], scale[2]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }

  /* ---------------- 烛台 ---------------- */
  addCylinder(0.92, 0.08, 0.04, gold);
  addCylinder(0.17, 0.5, 0.31, gold, 32);
  addCylinder(2.0, 0.09, 0.59, gold, 80);
  addTorus(2.0, 0.025, 0.64, gold);
  addCylinder(1.94, 0.04, 0.655, creamLight, 80);

  /* ---------------- 三层蛋糕 ---------------- */
  const tiers = [
    { r: 1.7, h: 0.74, y: 1.03, body: cream, top: blush },
    { r: 1.34, h: 0.64, y: 1.7, body: blush, top: cream },
    { r: 1.0, h: 0.56, y: 2.28, body: cream, top: blush }
  ];

  tiers.forEach((tier, index) => {
    addCylinder(tier.r, tier.h, tier.y, tier.body, 80);

    const topY = tier.y + tier.h / 2;
    const bottomY = tier.y - tier.h / 2;

    // 顶部奶油盖与金边
    addCylinder(tier.r + 0.02, 0.055, topY - 0.01, frosting, 80);
    addCylinder(tier.r - 0.08, 0.07, topY + 0.025, tier.top, 80);
    addTorus(tier.r + 0.01, 0.013, bottomY + 0.035, gold);

    // 顶部裱花小球
    const dots = 20;
    for (let i = 0; i < dots; i++) {
      const a = (i / dots) * Math.PI * 2;
      const x = Math.cos(a) * (tier.r - 0.02);
      const z = Math.sin(a) * (tier.r - 0.02);
      addSphere(x, topY + 0.025, z, 0.062, frosting, [1, 0.7, 1]);
    }

    // 侧面奶油滴落
    const drips = 12;
    for (let i = 0; i < drips; i++) {
      const a = (i / drips) * Math.PI * 2 + 0.12;
      const x = Math.cos(a) * (tier.r + 0.006);
      const z = Math.sin(a) * (tier.r + 0.006);
      addSphere(x, topY - 0.075 - (i % 3) * 0.014, z, 0.052, frosting, [0.64, 1.3, 0.4]);
    }

    // 侧面细小的金色/莓果装饰
    const beads = index === 1 ? 18 : 14;
    for (let i = 0; i < beads; i++) {
      const a = (i / beads) * Math.PI * 2 + index;
      const x = Math.cos(a) * (tier.r + 0.008);
      const z = Math.sin(a) * (tier.r + 0.008);
      addSphere(x, tier.y, z, 0.028, index === 1 ? gold : berry);
    }
  });

  // 顶层三朵小玫瑰
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.35;
    const cx = Math.cos(a) * 0.76;
    const cz = Math.sin(a) * 0.76;
    const cy = 2.58;
    addSphere(cx, cy, cz, 0.085, berry, [1, 0.72, 1]);
    for (let j = 0; j < 5; j++) {
      const p = (j / 5) * Math.PI * 2;
      addSphere(
        cx + Math.cos(p) * 0.075,
        cy + 0.015,
        cz + Math.sin(p) * 0.075,
        0.055,
        berry,
        [1, 0.7, 1]
      );
    }
  }

  // 盘子上的马卡龙
  const macarons = [
    { a: 0.3, color: blush },
    { a: 2.35, color: sage },
    { a: 4.55, color: gold }
  ];
  macarons.forEach((m) => {
    const x = Math.cos(m.a) * 1.82;
    const z = Math.sin(m.a) * 1.82;
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.07, 24), m.color);
    top.position.set(x, 0.81, z);
    top.castShadow = true;
    group.add(top);
    const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.035, 24), creamLight);
    fill.position.set(x, 0.765, z);
    group.add(fill);
    const bottom = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.06, 24), m.color);
    bottom.position.set(x, 0.72, z);
    bottom.castShadow = true;
    group.add(bottom);
  });

  /* ---------------- 蜡烛与火焰 ---------------- */
  const flames = [];
  const candleCount = 5;
  const candleTopY = 2.58;
  const candleHeight = 0.52;

  function makeGlowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    g.addColorStop(0, 'rgba(255, 244, 210, 0.95)');
    g.addColorStop(0.22, 'rgba(255, 204, 122, 0.55)');
    g.addColorStop(0.55, 'rgba(255, 155, 72, 0.18)');
    g.addColorStop(1, 'rgba(255, 130, 60, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  const glowTexture = makeGlowTexture();

  for (let i = 0; i < candleCount; i++) {
    const a = (i / candleCount) * Math.PI * 2 + 0.18;
    const radius = 0.56;
    const x = Math.cos(a) * radius;
    const z = Math.sin(a) * radius;

    const candle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.048, candleHeight, 16),
      i % 2 === 0 ? blush : creamLight
    );
    candle.position.set(x, candleTopY + candleHeight / 2, z);
    candle.castShadow = true;
    group.add(candle);

    const stripe = new THREE.Mesh(
      new THREE.TorusGeometry(0.045, 0.007, 6, 20),
      gold
    );
    stripe.rotation.x = Math.PI / 2;
    stripe.position.set(x, candleTopY + candleHeight * 0.6, z);
    group.add(stripe);

    const wick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.07, 6),
      new THREE.MeshBasicMaterial({ color: 0x3a2229 })
    );
    wick.position.set(x, candleTopY + candleHeight + 0.03, z);
    group.add(wick);

    const flame = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 14, 12),
      new THREE.MeshStandardMaterial({
        color: 0xffd27a,
        emissive: 0xff7a2f,
        emissiveIntensity: 2.2,
        roughness: 0.25,
        transparent: true,
        opacity: 0.96
      })
    );
    flame.scale.set(1, 1.85, 1);
    flame.position.set(x, candleTopY + candleHeight + 0.12, z);
    group.add(flame);

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    glow.scale.set(0.42, 0.5, 1);
    glow.position.set(x, candleTopY + candleHeight + 0.12, z);
    group.add(glow);

    const light = new THREE.PointLight(0xffb36b, 0.35, 1.6, 2);
    light.position.set(x, candleTopY + candleHeight + 0.18, z);
    group.add(light);

    flames.push({
      flame,
      glow,
      light,
      base: new THREE.Vector3(x, candleTopY + candleHeight + 0.12, z)
    });
  }

  /* ---------------- 18 蛋糕牌 ---------------- */
  function makeTopperTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(185, 137, 82, 0.5)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(256, 256, 218, 0, Math.PI * 2);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 300px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#a8445a';
    ctx.shadowColor = 'rgba(255,255,255,0.7)';
    ctx.shadowBlur = 18;
    ctx.fillText('18', 256, 262);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const topper = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: makeTopperTexture(),
      transparent: true,
      depthWrite: false
    })
  );
  topper.scale.set(0.68, 0.68, 1);
  topper.position.set(0, 3.6, 0);
  group.add(topper);

  const stick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 0.9, 8),
    gold
  );
  stick.position.set(0, 3.12, 0);
  group.add(stick);

  /* ---------------- 烟雾 ---------------- */
  const smokeGroup = new THREE.Group();
  group.add(smokeGroup);
  let smoke = [];
  let lit = true;

  function spawnSmoke(base) {
    for (let i = 0; i < 5; i++) {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 6, 6),
        new THREE.MeshBasicMaterial({
          color: 0xbba9a0,
          transparent: true,
          opacity: 0.5,
          depthWrite: false
        })
      );
      mesh.position.copy(base);
      mesh.position.x += (Math.random() - 0.5) * 0.08;
      mesh.position.z += (Math.random() - 0.5) * 0.08;
      smokeGroup.add(mesh);
      smoke.push({
        mesh,
        vy: 0.28 + Math.random() * 0.25,
        vx: (Math.random() - 0.5) * 0.12,
        vz: (Math.random() - 0.5) * 0.12,
        life: 1
      });
    }
  }

  function blow() {
    if (!lit) return false;
    lit = false;
    flames.forEach((f) => {
      f.flame.visible = false;
      f.glow.visible = false;
      f.light.intensity = 0;
      spawnSmoke(f.base);
    });
    return true;
  }

  function reset() {
    lit = true;
    flames.forEach((f) => {
      f.flame.visible = true;
      f.glow.visible = true;
      f.light.intensity = 0.35;
    });
    smoke.forEach((p) => {
      smokeGroup.remove(p.mesh);
      p.mesh.geometry.dispose();
      p.mesh.material.dispose();
    });
    smoke = [];
  }

  /* ---------------- 旋转交互 ---------------- */
  let target = -0.35;
  let current = -0.35;
  let velocity = 0;
  let dragging = false;
  let lastX = 0;
  let lastPointer = null;
  let hasRotated = false;

  container.style.touchAction = 'none';
  container.setAttribute('tabindex', '0');

  container.addEventListener('pointerdown', (event) => {
    dragging = true;
    lastX = event.clientX;
    lastPointer = event.pointerId;
    velocity = 0;
    container.classList.add('is-dragging');
    if (container.setPointerCapture) {
      try { container.setPointerCapture(event.pointerId); } catch (err) { /* ignore */ }
    }
  });

  container.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    lastX = event.clientX;
    target += dx * 0.008;
    velocity = dx * 0.0009;
    if (!hasRotated && Math.abs(dx) > 2) {
      hasRotated = true;
      const stage = container.closest('.cake-stage');
      if (stage) stage.classList.add('has-rotated');
    }
  });

  function endDrag() {
    dragging = false;
    lastPointer = null;
    container.classList.remove('is-dragging');
  }

  container.addEventListener('pointerup', endDrag);
  container.addEventListener('pointercancel', endDrag);
  container.addEventListener('lostpointercapture', endDrag);

  container.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      target += event.key === 'ArrowLeft' ? 0.22 : -0.22;
      const stage = container.closest('.cake-stage');
      if (stage) stage.classList.add('has-rotated');
    }
  });

  /* ---------------- 尺寸与可见性 ---------------- */
  function resize() {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = camera.aspect < 0.95 ? 9.7 : 8.0;
    camera.position.y = camera.aspect < 0.95 ? 3.8 : 3.5;
    camera.lookAt(0, 1.85, 0);
    camera.updateProjectionMatrix();
  }

  resize();
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(resize);
    ro.observe(container);
  } else {
    window.addEventListener('resize', resize, { passive: true });
  }

  let visible = true;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      visible = entries[0] && entries[0].isIntersecting;
    }, { threshold: 0.03 });
    io.observe(container);
  }

  /* ---------------- 渲染 ---------------- */
  const clock = new THREE.Clock();
  let raf = 0;

  function animate() {
    raf = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!visible) return;

    if (!dragging) {
      target += 0.1 * dt;
      target += velocity;
      velocity *= 0.92;
    }
    current += (target - current) * 0.14;
    group.rotation.y = current;

    flames.forEach((f, i) => {
      if (!lit) return;
      const t = performance.now() / 1000;
      const s = 1 + Math.sin(t * 8 + i * 1.7) * 0.08;
      f.flame.scale.set(1, 1.85 * s, 1);
      f.glow.scale.set(0.42 * s, 0.5 * s, 1);
    });

    for (let i = smoke.length - 1; i >= 0; i--) {
      const p = smoke[i];
      p.life -= dt * 0.55;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.scale.multiplyScalar(1 + dt * 0.8);
      p.mesh.material.opacity = Math.max(0, p.life * 0.45);
      if (p.life <= 0) {
        smokeGroup.remove(p.mesh);
        p.mesh.geometry.dispose();
        p.mesh.material.dispose();
        smoke.splice(i, 1);
      }
    }

    renderer.render(scene, camera);
  }

  animate();

  return {
    blow,
    reset,
    isLit: () => lit,
    destroy() {
      cancelAnimationFrame(raf);
      renderer.dispose();
      container.innerHTML = '';
    }
  };
}
