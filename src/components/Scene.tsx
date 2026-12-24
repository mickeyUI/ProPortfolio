import { useEffect, useRef } from "react";
import * as THREE from "three";
import { tech } from "../data";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

function makeLogoTexture(path: string) {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const draw = (img?: HTMLImageElement) => {
    ctx.clearRect(0, 0, size, size);
    ctx.beginPath();
    ctx.arc(128, 128, 118, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(16,16,18,0.94)";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "rgba(255,255,255,0.3)";
    ctx.stroke();
    if (img) ctx.drawImage(img, 70, 70, 116, 116);
    tex.needsUpdate = true;
  };
  draw();
  const img = new Image();
  img.onload = () => draw(img);
  img.src =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="240" height="240"><path fill="#e8e8ea" d="${path}"/></svg>`
    );
  return tex;
}

/**
 * One fixed WebGL canvas behind the whole page:
 *  - a drifting monochrome particle field
 *  - the circular technology orbit that scales/fades in with scroll
 */
export default function Scene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const tipName = useRef<HTMLSpanElement>(null);
  const tipKind = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mount = mountRef.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // no WebGL — the page still works
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const FOV = 45;
    const CAM_Z = 12;
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
    camera.position.set(0, 0, CAM_Z);

    // ── particles ──
    const COUNT = 650;
    const pos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const r = 6 + Math.random() * 14;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.7;
      pos[i * 3 + 2] = r * Math.cos(ph) - 4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xb8b8bd,
      size: 0.045,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    // ── orbit ──
    const orbitRoot = new THREE.Group();
    scene.add(orbitRoot);
    const tilt = new THREE.Group();
    tilt.rotation.x = 0.5;
    tilt.rotation.z = -0.14;
    orbitRoot.add(tilt);
    const spinner = new THREE.Group();
    tilt.add(spinner);

    const ringPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 160; i++) {
      const a = (i / 160) * Math.PI * 2;
      ringPts.push(new THREE.Vector3(Math.cos(a), 0, Math.sin(a)));
    }
    const ringMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 });
    const ring = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ringPts), ringMat);
    tilt.add(ring);

    // inner wireframe core
    const coreGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1, 1));
    const coreMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 });
    const core = new THREE.LineSegments(coreGeo, coreMat);
    orbitRoot.add(core);

    const sprites = tech.map((t) => {
      const mat = new THREE.SpriteMaterial({ map: makeLogoTexture(t.path), transparent: true, opacity: 0, depthWrite: false });
      const s = new THREE.Sprite(mat);
      spinner.add(s);
      return { sprite: s, mat, hover: 0 };
    });

    // ── state ──
    let w = 1, h = 1, R = 4, logoSize = 1.2;
    const mouse = new THREE.Vector2(9, 9);
    const mouseSm = new THREE.Vector2(0, 0);
    const ray = new THREE.Raycaster();
    let hovered = -1;
    let spin = 0;
    let speed = 0.36;
    const tmp = new THREE.Vector3();

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const visH = 2 * CAM_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
      const visW = visH * camera.aspect;
      R = Math.min(visW * 0.4, visH * 0.42);
      logoSize = w < 640 ? Math.max(R * 0.4, 0.8) : R * 0.3;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      mouse.set((e.clientX / w) * 2 - 1, -(e.clientY / h) * 2 + 1);
    };
    window.addEventListener("mousemove", onMove);

    const setHint = (name: string | null) => window.dispatchEvent(new CustomEvent("cursor:hint", { detail: name }));

    const clock = new THREE.Clock();
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(clock.getDelta(), 0.05);
      const time = clock.elapsedTime;

      // visibility from the orbit section's position in the page
      const el = document.getElementById("stack");
      let v = 0, enter = 0, t = 0;
      if (el) {
        const r = el.getBoundingClientRect();
        enter = smooth(clamp((h - r.top) / (h * 0.85)));
        const exit = smooth(clamp(r.bottom / (h * 0.9)));
        v = enter * exit;
        t = clamp(-r.top / Math.max(1, r.height - h));
      }
      const faint = 0.07 * (1 - enter);
      document.documentElement.style.setProperty("--orbit", v.toFixed(3));

      // pointer smoothing + parallax
      mouseSm.lerp(mouse.x > 5 ? mouseSm : mouse, 0.05);
      camera.position.x = mouseSm.x * 0.5;
      camera.position.y = mouseSm.y * 0.3;
      camera.lookAt(0, 0, 0);

      if (!reduced) points.rotation.y += dt * 0.012;
      points.rotation.x = Math.sin(time * 0.05) * 0.05;
      pMat.opacity = 0.45 * (0.55 + 0.45 * (1 - v));

      // orbit
      const scale = 0.72 + 0.28 * v;
      const Rc = R * scale;
      speed += ((hovered >= 0 ? 0.06 : 0.32) - speed) * 0.06;
      if (!reduced) spin += dt * speed;
      spinner.rotation.y = spin + t * Math.PI * 1.2;
      ringMat.opacity = Math.max(faint * 1.3, v * 0.22);
      ring.scale.setScalar(Rc);

      core.scale.setScalar(R * 0.2 * (0.6 + 0.4 * v));
      core.rotation.y = time * 0.3;
      core.rotation.x = time * 0.18;
      coreMat.opacity = Math.max(faint * 0.8, v * 0.28);

      // hover detection (only when the orbit is actually showing)
      let hit = -1;
      if (v > 0.7 && mouse.x < 5) {
        ray.setFromCamera(mouse, camera);
        const hits = ray.intersectObjects(sprites.map((s) => s.sprite), false);
        if (hits.length) hit = sprites.findIndex((s) => s.sprite === hits[0].object);
      }
      if (hit !== hovered) {
        hovered = hit;
        setHint(hit >= 0 ? tech[hit].name : null);
      }

      sprites.forEach((s, i) => {
        const a = (i / sprites.length) * Math.PI * 2;
        s.sprite.position.set(Math.cos(a) * Rc, 0, Math.sin(a) * Rc);
        const u = smooth(clamp((v - i * 0.05) / 0.6));
        s.hover += ((i === hovered ? 1 : 0) - s.hover) * 0.15;
        s.sprite.getWorldPosition(tmp);
        const depth = clamp((tmp.z / Rc + 1) / 2); // 0 back … 1 front
        const base = 0.4 + 0.6 * depth;
        s.mat.opacity = Math.max(faint, u * (0.42 + 0.58 * depth)) * (1 + s.hover * 0.2);
        const sc = logoSize * (0.35 + 0.65 * u) * (0.8 + 0.2 * base) * (1 + s.hover * 0.28);
        s.sprite.scale.set(sc, sc, 1);
      });

      // tooltip
      const tip = tipRef.current;
      if (tip) {
        if (hovered >= 0 && tipName.current && tipKind.current) {
          const s = sprites[hovered].sprite;
          s.getWorldPosition(tmp);
          tmp.y -= s.scale.y * 0.72;
          tmp.project(camera);
          const x = (tmp.x * 0.5 + 0.5) * w;
          const y = (-tmp.y * 0.5 + 0.5) * h;
          tipName.current.textContent = tech[hovered].name;
          tipKind.current.textContent = tech[hovered].kind;
          tip.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,0)`;
          tip.style.opacity = "1";
        } else {
          tip.style.opacity = "0";
        }
      }

      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      setHint(null);
      sprites.forEach((s) => { s.mat.map?.dispose(); s.mat.dispose(); });
      pGeo.dispose(); pMat.dispose(); coreGeo.dispose(); coreMat.dispose(); ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <>
      <div ref={mountRef} className="pointer-events-none fixed inset-0 z-0" aria-hidden />
      <div
        ref={tipRef}
        className="pointer-events-none fixed left-0 top-0 z-40 rounded-full border border-white/20 bg-black/60 px-4 py-2 backdrop-blur-md"
        style={{ opacity: 0, transition: "opacity 250ms ease" }}
      >
        <span ref={tipName} className="mr-2 text-[13px] font-normal text-white" />
        <span ref={tipKind} className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400" />
      </div>
    </>
  );
}
