import { useEffect, useRef } from 'react';
import { storyChapters } from '../data/story';

/**
 * Fixed, non-interactive animated backdrop.
 *  - Primary: three.js scene (lazy-loaded): rotating network graph with data packets travelling along
 *    edges, a counter-rotating wireframe torus-knot core, and a starfield. It travels, rotates and
 *    speeds up while you scroll, and is tinted by the active story chapter.
 *  - Fallback: if WebGL is unavailable, a 2D canvas network animates instead, so the page is never static.
 *  - "Reduce motion" users get a calmer, slower version (never a dead page).
 * No scroll listener: scroll position is read inside the animation loop. Paused while the tab is hidden.
 */
export default function Background3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const m = calm ? 0.4 : 1; // motion multiplier
      const small = window.innerWidth < 768;

      let THREE: typeof import('three');
      try {
        THREE = await import('three');
      } catch {
        if (!disposed) cleanup = startCanvasFallback(mount, m, small);
        return;
      }
      if (disposed) return;

      let renderer: import('three').WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !small, powerPreference: 'low-power' });
      } catch {
        cleanup = startCanvasFallback(mount, m, small);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.setAttribute('aria-hidden', 'true');
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
      camera.position.z = 10;

      const world = new THREE.Group();
      scene.add(world);
      const disposables: Array<{ dispose(): void }> = [];

      // ---- Network graph ----
      const nodeCount = small ? 46 : 78;
      const nodes: import('three').Vector3[] = [];
      for (let i = 0; i < nodeCount; i++) {
        const r = 3.2 + Math.random() * 1.1;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        nodes.push(new THREE.Vector3(r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi)));
      }
      const edges: Array<[number, number]> = [];
      const degree = new Array(nodeCount).fill(0);
      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
          if (nodes[i].distanceTo(nodes[j]) < 2.1 && degree[i] < 4 && degree[j] < 4) {
            edges.push([i, j]);
            degree[i]++;
            degree[j]++;
          }
        }
      }
      const linePos = new Float32Array(edges.length * 6);
      edges.forEach(([a, b], k) => {
        linePos.set([nodes[a].x, nodes[a].y, nodes[a].z, nodes[b].x, nodes[b].y, nodes[b].z], k * 6);
      });
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
      const lineMat = new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.3 });
      world.add(new THREE.LineSegments(lineGeo, lineMat));

      const nodePos = new Float32Array(nodeCount * 3);
      nodes.forEach((n, i) => nodePos.set([n.x, n.y, n.z], i * 3));
      const nodeGeo = new THREE.BufferGeometry();
      nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePos, 3));
      const nodeMat = new THREE.PointsMaterial({ color: 0x93c5fd, size: small ? 0.09 : 0.075, transparent: true, opacity: 0.9, depthWrite: false });
      world.add(new THREE.Points(nodeGeo, nodeMat));

      // Data packets travelling along random edges
      const packetCount = edges.length ? (small ? 10 : 18) : 0;
      const packets = Array.from({ length: packetCount }, () => ({
        edge: Math.floor(Math.random() * edges.length),
        t: Math.random(),
        speed: 0.25 + Math.random() * 0.45,
        dir: Math.random() < 0.5 ? 1 : -1,
      }));
      const packetPos = new Float32Array(packetCount * 3);
      const packetGeo = new THREE.BufferGeometry();
      packetGeo.setAttribute('position', new THREE.BufferAttribute(packetPos, 3));
      const packetMat = new THREE.PointsMaterial({ color: 0xffffff, size: small ? 0.17 : 0.14, transparent: true, opacity: 0.95, depthWrite: false });
      world.add(new THREE.Points(packetGeo, packetMat));

      // ---- Core ----
      const knotGeo = new THREE.TorusKnotGeometry(1.15, 0.32, small ? 90 : 160, 10, 2, 3);
      const knotMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa, wireframe: true, transparent: true, opacity: 0.22 });
      const knot = new THREE.Mesh(knotGeo, knotMat);
      world.add(knot);

      const shellGeo = new THREE.IcosahedronGeometry(2.3, 1);
      const shellMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6, wireframe: true, transparent: true, opacity: 0.1 });
      const shell = new THREE.Mesh(shellGeo, shellMat);
      world.add(shell);

      // ---- Starfield ----
      const starCount = small ? 350 : 800;
      const starPos = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        starPos[i * 3] = (Math.random() - 0.5) * 40;
        starPos[i * 3 + 1] = (Math.random() - 0.5) * 30;
        starPos[i * 3 + 2] = -Math.random() * 20;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      const starMat = new THREE.PointsMaterial({ color: 0x71717a, size: 0.035, transparent: true, opacity: 0.55, depthWrite: false });
      const stars = new THREE.Points(starGeo, starMat);
      scene.add(stars);

      disposables.push(lineGeo, lineMat, nodeGeo, nodeMat, packetGeo, packetMat, knotGeo, knotMat, shellGeo, shellMat, starGeo, starMat);

      let wide = window.innerWidth >= 1024;
      const layout = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        wide = w >= 1024;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        world.scale.setScalar(wide ? 1 : 0.78);
      };
      layout();
      window.addEventListener('resize', layout);

      const a = new THREE.Vector3();
      const b = new THREE.Vector3();
      const clock = new THREE.Clock();
      let last = 0;
      let smoothScroll = 0;
      let lastY = window.scrollY;
      let velocity = 0; // smoothed scroll speed, boosts spin and drift
      let spin = 0; // accumulated rotation, so speed changes never cause jumps
      let speed = 1;
      const tint = new THREE.Color(0x3b82f6);
      const tintTarget = new THREE.Color(0x3b82f6);
      const baseNodes = new THREE.Color(0x93c5fd);

      const update = (t: number, dt: number) => {
        // Scroll progress + velocity read each frame (no scroll listener).
        const y = window.scrollY;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        smoothScroll += (Math.min(1, y / max) - smoothScroll) * Math.min(1, dt * 3);
        const rawV = dt > 0 ? (y - lastY) / dt / 1000 : 0; // ~screens per second
        lastY = y;
        velocity += (Math.max(-3, Math.min(3, rawV)) - velocity) * Math.min(1, dt * 4);

        // Story chapters tint the scene and quicken it slightly.
        const ch = document.documentElement.dataset.chapter;
        const chapter = ch !== undefined ? storyChapters[Number(ch)] : undefined;
        tintTarget.set(chapter ? chapter.tint : 0x3b82f6);
        tint.lerp(tintTarget, Math.min(1, dt * 2));
        lineMat.color.copy(tint);
        knotMat.color.copy(tint).lerp(baseNodes, 0.35);
        shellMat.color.copy(tint);
        nodeMat.color.copy(tint).lerp(baseNodes, 0.6);
        speed += ((chapter ? 1.6 : 1) - speed) * Math.min(1, dt * 2);

        // Spin: idle drift + extra spin proportional to scroll velocity.
        spin += dt * (0.09 * speed * m + Math.abs(velocity) * 0.9 * m);
        world.rotation.y = spin + smoothScroll * Math.PI * 2.5 * m;
        world.rotation.x = Math.sin(t * 0.15 * m) * 0.2 + smoothScroll * 0.9 * m;

        // The whole scene travels across the viewport as the page scrolls.
        const homeX = wide ? 3.8 : 0;
        const sweep = Math.sin(smoothScroll * Math.PI * 2) * (wide ? 2.4 : 0.8) * m;
        world.position.x = homeX + sweep - velocity * 0.15 * m;
        world.position.y = (wide ? 0 : 1) + smoothScroll * 2.2 * m - Math.cos(smoothScroll * Math.PI * 3) * 0.5 * m;
        camera.position.z = 10 - smoothScroll * 2.2 * m + Math.abs(velocity) * 0.4 * m;

        knot.rotation.x = t * 0.2 * m;
        knot.rotation.y = -t * 0.14 * m;
        shell.rotation.y = -t * 0.06 * m;
        shell.rotation.z = t * 0.04 * m;
        stars.position.y = smoothScroll * 6 * m;
        stars.position.x = -smoothScroll * 2 * m;
        knot.scale.setScalar(1 + Math.sin(t * 0.8) * 0.03);

        for (let i = 0; i < packets.length; i++) {
          const p = packets[i];
          p.t += p.speed * dt * 0.6 * p.dir * (calm ? 0.5 : 1);
          if (p.t > 1 || p.t < 0) {
            p.edge = Math.floor(Math.random() * edges.length);
            p.t = p.dir > 0 ? 0 : 1;
          }
          const [ea, eb] = edges[p.edge];
          a.copy(nodes[ea]);
          b.copy(nodes[eb]);
          a.lerp(b, p.t);
          packetPos[i * 3] = a.x;
          packetPos[i * 3 + 1] = a.y;
          packetPos[i * 3 + 2] = a.z;
        }
        packetGeo.attributes.position.needsUpdate = true;
        lineMat.opacity = 0.26 + Math.sin(t * 0.9) * 0.07;
        renderer.render(scene, camera);
      };

      const tick = () => {
        const t = clock.getElapsedTime();
        const dt = Math.min(0.05, t - last);
        last = t;
        update(t, dt);
      };

      const start = () => renderer.setAnimationLoop(tick);
      const onVisibility = () => (document.hidden ? renderer.setAnimationLoop(null) : start());
      document.addEventListener('visibilitychange', onVisibility);
      start();

      cleanup = () => {
        renderer.setAnimationLoop(null);
        window.removeEventListener('resize', layout);
        document.removeEventListener('visibilitychange', onVisibility);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return <div ref={mountRef} className="pointer-events-none fixed inset-0 z-0" aria-hidden />;
}

/** 2D canvas network used when WebGL is unavailable. Drifts, links nearby nodes and parallaxes on scroll. */
function startCanvasFallback(mount: HTMLElement, m: number, small: boolean): () => void {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
  mount.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => canvas.remove();

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0;
  let h = 0;
  const count = small ? 38 : 80;
  const pts = Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00006,
    vy: (Math.random() - 0.5) * 0.00006,
    z: 0.4 + Math.random() * 0.9, // parallax depth
  }));

  const resize = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  let raf = 0;
  let prev = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(50, now - prev);
    prev = now;
    ctx.clearRect(0, 0, w, h);
    const scrollY = window.scrollY;
    const link = Math.min(w, h) * 0.2;
    const pos = pts.map((p) => {
      p.x = (p.x + p.vx * dt * m + 1) % 1;
      p.y = (p.y + p.vy * dt * m + 1) % 1;
      const y = (((p.y * h - scrollY * 0.18 * p.z * m) % h) + h) % h;
      return [p.x * w, y, p.z] as const;
    });
    ctx.lineWidth = 1;
    for (let i = 0; i < pos.length; i++) {
      for (let j = i + 1; j < pos.length; j++) {
        const dx = pos[i][0] - pos[j][0];
        const dy = pos[i][1] - pos[j][1];
        const d = Math.hypot(dx, dy);
        if (d < link) {
          ctx.strokeStyle = `rgba(59,130,246,${0.28 * (1 - d / link)})`;
          ctx.beginPath();
          ctx.moveTo(pos[i][0], pos[i][1]);
          ctx.lineTo(pos[j][0], pos[j][1]);
          ctx.stroke();
        }
      }
    }
    ctx.fillStyle = 'rgba(147,197,253,0.85)';
    for (const [x, y, z] of pos) {
      ctx.beginPath();
      ctx.arc(x, y, 1.2 * z, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  };
  const onVisibility = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) {
      prev = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  document.addEventListener('visibilitychange', onVisibility);
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', onVisibility);
    canvas.remove();
  };
}
