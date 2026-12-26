import { useEffect, useRef } from "react";
import * as THREE from "three";
import { tech } from "../data";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Softens a hex brand color toward neutral light gray so orbit icons stay understated. */
function muteColor(hex: string, amount = 0.48) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return hex;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const base = 224;
  const mix = (c: number) => Math.round(c + (base - c) * amount);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

/** Renders a circular logo badge texture tinted with a muted version of the brand color. */
function makeLogoTexture(path: string, color = "#e8e8ea") {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const softColor = muteColor(color, 0.48);
  const draw = (img?: HTMLImageElement) => {
    ctx.clearRect(0, 0, size, size);
    ctx.beginPath();
    ctx.arc(128, 128, 118, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(16,16,18,0.94)";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = softColor;
    ctx.globalAlpha = 0.28;
    ctx.stroke();
    ctx.globalAlpha = 1;
    if (img) ctx.drawImage(img, 70, 70, 116, 116);
    tex.needsUpdate = true;
  };
  draw();
  const img = new Image();
  img.onload = () => draw(img);
  img.src =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="240" height="240"><path fill="${softColor}" d="${path}"/></svg>`
    );
  return tex;
}

/**
 * One fixed WebGL canvas behind the whole page:
 *  - a drifting monochrome particle field
 *  - a tilted planetary technology orbit with sub-orbiting moon satellites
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
    const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPts);
    const ringMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 });
    const ring = new THREE.LineLoop(ringGeo, ringMat);
    tilt.add(ring);

    // inner wireframe core
    const coreGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1, 1));
    const coreMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 });
    const core = new THREE.LineSegments(coreGeo, coreMat);
    orbitRoot.add(core);

    // shared moon ring unit geometry
    const moonRingPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      moonRingPts.push(new THREE.Vector3(Math.cos(a), 0, Math.sin(a)));
    }
    const moonRingGeo = new THREE.BufferGeometry().setFromPoints(moonRingPts);

    // Distinct axial tilts for each planet's moon ring so they read like tilted planetary orbits
    const moonTilts: [number, number][] = [
      [0.42, 0.35],
      [-0.48, 0.28],
      [0.36, -0.52],
      [-0.38, -0.4],
      [0.55, 0.18],
      [-0.42, 0.48],
      [0.32, -0.34],
    ];

    type HoverTarget = { sprite: THREE.Sprite; name: string; kind: string; planetIndex: number; moonIndex: number };
    const hoverTargets: HoverTarget[] = [];

    const planets = tech.map((t, planetIndex) => {
      const group = new THREE.Group();
      spinner.add(group);

      const mat = new THREE.SpriteMaterial({ map: makeLogoTexture(t.path, t.color), transparent: true, opacity: 0, depthWrite: false });
      const sprite = new THREE.Sprite(mat);
      group.add(sprite);
      hoverTargets.push({ sprite, name: t.name, kind: t.kind, planetIndex, moonIndex: -1 });

      const moonTilt = new THREE.Group();
      const [rx, rz] = moonTilts[planetIndex % moonTilts.length];
      moonTilt.rotation.set(rx, 0, rz);
      group.add(moonTilt);

      const moonSpinner = new THREE.Group();
      moonTilt.add(moonSpinner);

      const moonRingMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 });
      const moonRing = new THREE.LineLoop(moonRingGeo, moonRingMat);
      const hasMoons = Boolean(t.moons?.length);
      if (hasMoons) moonTilt.add(moonRing);

      const moons = (t.moons ?? []).map((m, moonIndex) => {
        const mMat = new THREE.SpriteMaterial({ map: makeLogoTexture(m.path, m.color), transparent: true, opacity: 0, depthWrite: false });
        const mSprite = new THREE.Sprite(mMat);
        moonSpinner.add(mSprite);
        hoverTargets.push({ sprite: mSprite, name: m.name, kind: m.kind, planetIndex, moonIndex });
        return { sprite: mSprite, mat: mMat, hover: 0 };
      });

      return {
        group,
        sprite,
        mat,
        hover: 0,
        focus: 0,
        moonRing,
        moonRingMat,
        moonSpinner,
        moons,
        moonSpin: planetIndex * 0.9,
        moonSpeed: (planetIndex % 2 === 0 ? 1 : -1) * (0.48 + (planetIndex % 3) * 0.1),
      };
    });

    // ── state ──
    let w = 1, h = 1, R = 4.6, logoSize = 1.25, moonRadius = 1.25, moonSize = 0.5;
    const mouse = new THREE.Vector2(9, 9);
    const mouseSm = new THREE.Vector2(0, 0);
    const ray = new THREE.Raycaster();
    let hoveredTarget: HoverTarget | null = null;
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
      R = Math.min(visW * 0.43, visH * 0.45);
      logoSize = w < 640 ? Math.max(R * 0.36, 0.72) : R * 0.27;
      moonRadius = w < 640 ? Math.max(R * 0.34, 0.68) : Math.max(R * 0.29, 0.95);
      moonSize = logoSize * 0.46;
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
      speed += ((hoveredTarget ? 0.06 : 0.32) - speed) * 0.06;
      if (!reduced) spin += dt * speed;
      spinner.rotation.y = spin + t * Math.PI * 1.2;
      ringMat.opacity = Math.max(faint * 1.3, v * 0.22);
      ring.scale.setScalar(Rc);

      core.scale.setScalar(R * 0.18 * (0.6 + 0.4 * v));
      core.rotation.y = time * 0.3;
      core.rotation.x = time * 0.18;
      coreMat.opacity = Math.max(faint * 0.8, v * 0.28);

      // hover detection (only when the orbit is actually showing)
      let hitTarget: HoverTarget | null = null;
      if (v > 0.7 && mouse.x < 5) {
        ray.setFromCamera(mouse, camera);
        const hits = ray.intersectObjects(hoverTargets.map((ht) => ht.sprite), false);
        if (hits.length) {
          hitTarget = hoverTargets.find((ht) => ht.sprite === hits[0].object) ?? null;
        }
      }
      if (hitTarget !== hoveredTarget) {
        hoveredTarget = hitTarget;
        setHint(hitTarget ? hitTarget.name : null);
      }

      const activePlanet = hoveredTarget?.planetIndex ?? -1;

      planets.forEach((p, i) => {
        const a = (i / planets.length) * Math.PI * 2;
        p.group.position.set(Math.cos(a) * Rc, 0, Math.sin(a) * Rc);

        const isPlanetHovered = hoveredTarget?.planetIndex === i && hoveredTarget.moonIndex === -1;
        const isPlanetFocused = activePlanet === i;
        const dimOthers = activePlanet >= 0 && !isPlanetFocused ? 0.42 : 1;

        p.hover += ((isPlanetHovered ? 1 : 0) - p.hover) * 0.15;
        p.focus += ((isPlanetFocused ? 1 : 0) - p.focus) * 0.12;

        const u = smooth(clamp((v - i * 0.06) / 0.6));
        p.sprite.getWorldPosition(tmp);
        const depth = clamp((tmp.z / Rc + 1) / 2); // 0 back … 1 front
        const base = 0.4 + 0.6 * depth;
        p.mat.opacity = Math.max(faint, u * (0.46 + 0.54 * depth)) * (1 + p.hover * 0.18) * dimOthers;
        const sc = logoSize * (0.35 + 0.65 * u) * (0.82 + 0.18 * base) * (1 + p.hover * 0.22 + p.focus * 0.06);
        p.sprite.scale.set(sc, sc, 1);

        // tilted planetary moon orbit
        if (p.moons.length) {
          const mr = moonRadius * (0.72 + 0.28 * v) * (1 + p.focus * 0.22);
          p.moonRing.scale.setScalar(mr);
          p.moonRingMat.opacity = Math.max(faint * 0.9, u * (0.14 + p.focus * 0.28)) * dimOthers;

          const slowFactor = isPlanetFocused ? 0.32 : 1;
          if (!reduced) p.moonSpin += dt * p.moonSpeed * slowFactor;
          p.moonSpinner.rotation.y = p.moonSpin;

          p.moons.forEach((m, mi) => {
            const ma = (mi / p.moons.length) * Math.PI * 2;
            m.sprite.position.set(Math.cos(ma) * mr, 0, Math.sin(ma) * mr);

            const isMoonHovered = hoveredTarget?.planetIndex === i && hoveredTarget.moonIndex === mi;
            m.hover += ((isMoonHovered ? 1 : 0) - m.hover) * 0.18;

            m.sprite.getWorldPosition(tmp);
            const mDepth = clamp((tmp.z / Rc + 1) / 2);
            const mBase = 0.45 + 0.55 * mDepth;
            m.mat.opacity = Math.max(faint * 0.85, u * (0.42 + 0.52 * mDepth)) * (1 + p.focus * 0.2 + m.hover * 0.25) * dimOthers;
            const mSc = moonSize * (0.35 + 0.65 * u) * (0.84 + 0.16 * mBase) * (1 + p.focus * 0.16 + m.hover * 0.35);
            m.sprite.scale.set(mSc, mSc, 1);
          });
        }
      });

      // tooltip
      const tip = tipRef.current;
      if (tip) {
        if (hoveredTarget && tipName.current && tipKind.current) {
          hoveredTarget.sprite.getWorldPosition(tmp);
          tmp.y -= hoveredTarget.sprite.scale.y * 0.78;
          tmp.project(camera);
          const x = (tmp.x * 0.5 + 0.5) * w;
          const y = (-tmp.y * 0.5 + 0.5) * h;
          tipName.current.textContent = hoveredTarget.name;
          tipKind.current.textContent = hoveredTarget.kind;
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
      planets.forEach((p) => {
        p.mat.map?.dispose();
        p.mat.dispose();
        p.moonRingMat.dispose();
        p.moons.forEach((m) => {
          m.mat.map?.dispose();
          m.mat.dispose();
        });
      });
      pGeo.dispose(); pMat.dispose(); coreGeo.dispose(); coreMat.dispose(); ringGeo.dispose(); ringMat.dispose(); moonRingGeo.dispose();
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
        <span ref={tipKind} className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/80" />
      </div>
    </>
  );
}
