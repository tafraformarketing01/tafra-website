"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Interactive WebGL hero: a breathing particle sphere ("the audience"),
 * a red wireframe core ("the strategy") and rising particles ("growth").
 * Pauses off-screen, caps pixel ratio, and falls back to a static visual
 * when WebGL is missing or the user prefers reduced motion.
 */
const vert = /* glsl */ `
  uniform float uTime; uniform vec2 uMouse; uniform float uSize;
  attribute float aRand; attribute float aRed;
  varying float vRed; varying float vAlpha;
  void main() {
    vec3 p = position;
    float n = sin(p.x * 2.1 + uTime * 0.7) * cos(p.y * 2.3 + uTime * 0.5) * sin(p.z * 1.9 + uTime * 0.6);
    p += normalize(p) * n * 0.22;
    p += normalize(p) * (aRand - 0.5) * 0.08;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    // mouse "lens": points near the cursor push outward
    vec4 clip = projectionMatrix * mv;
    vec2 ndc = clip.xy / clip.w;
    float d = distance(ndc, uMouse);
    float push = smoothstep(0.45, 0.0, d);
    mv.xyz += normalize(mv.xyz) * -push * 0.35;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.6 + aRand) * (1.0 + push * 1.6) / -mv.z;
    vRed = max(aRed, push * step(0.7, aRand));
    vAlpha = 0.35 + 0.65 * smoothstep(-2.5, 1.5, mv.z + 4.0);
  }
`;
const frag = /* glsl */ `
  varying float vRed; varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    vec3 col = mix(vec3(1.0), vec3(0.89, 0.02, 0.07), vRed);
    gl_FragColor = vec4(col, a * vAlpha);
  }
`;

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

export default function HeroScene({ rtl }: { rtl: boolean }) {
  const mount = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !supportsWebGL()) { setFallback(true); return; }
    const el = mount.current!;
    const mobile = innerWidth < 768;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.6));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 6);

    const group = new THREE.Group();
    scene.add(group);
    const place = () => {
      const wide = el.clientWidth > 900;
      const x = wide ? 2.4 : 0;
      group.position.set(rtl ? -x : x, wide ? 0 : 0.6, 0);
      group.scale.setScalar(wide ? 1 : 0.82);
    };
    place();

    // Particle sphere (fibonacci distribution)
    const count = mobile ? 2600 : 6500;
    const pos = new Float32Array(count * 3), rand = new Float32Array(count), red = new Float32Array(count);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      const R = 1.75;
      pos.set([Math.cos(th) * r * R, y * R, Math.sin(th) * r * R], i * 3);
      rand[i] = Math.random();
      red[i] = Math.random() < 0.06 ? 1 : 0;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
    geo.setAttribute("aRed", new THREE.BufferAttribute(red, 1));
    const uniforms = { uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(9, 9) }, uSize: { value: (mobile ? 28 : 34) * renderer.getPixelRatio() } };
    const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const points = new THREE.Points(geo, mat);
    group.add(points);

    // Red wireframe core + white outer ring
    const core = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.85, 1)),
      new THREE.LineBasicMaterial({ color: 0xe30613, transparent: true, opacity: 0.9 }),
    );
    group.add(core);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.004, 8, 200), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 }));
    ring.rotation.x = Math.PI / 2.3;
    group.add(ring);
    const ring2 = new THREE.Mesh(ring.geometry.clone(), new THREE.MeshBasicMaterial({ color: 0xe30613, transparent: true, opacity: 0.45 }));
    ring2.scale.setScalar(1.12);
    ring2.rotation.set(Math.PI / 1.8, 0.4, 0);
    group.add(ring2);

    // Rising growth particles
    const gCount = mobile ? 120 : 260;
    const gPos = new Float32Array(gCount * 3), gSpeed = new Float32Array(gCount);
    for (let i = 0; i < gCount; i++) {
      gPos.set([(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4 - 1], i * 3);
      gSpeed[i] = 0.004 + Math.random() * 0.012;
    }
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute("position", new THREE.BufferAttribute(gPos, 3));
    const growth = new THREE.Points(gGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.025, transparent: true, opacity: 0.55, depthWrite: false }));
    scene.add(growth);

    // Interaction
    const target = { x: 0, y: 0 }, mouse = new THREE.Vector2(9, 9);
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1, ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
      target.x = nx; target.y = ny; mouse.set(nx, ny);
    };
    addEventListener("pointermove", onMove, { passive: true });

    let raf = 0, running = true, t = 0, scrollY = 0;
    const onScroll = () => { scrollY = window.scrollY; };
    addEventListener("scroll", onScroll, { passive: true });
    const clock = new THREE.Clock();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!running) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      t += dt;
      uniforms.uTime.value = t;
      uniforms.uMouse.value.lerp(mouse, 0.08);
      group.rotation.y += dt * 0.12;
      group.rotation.x += (target.y * 0.25 - group.rotation.x) * 0.04;
      points.rotation.y += (target.x * 0.6 - points.rotation.y) * 0.03;
      core.rotation.x += dt * 0.35; core.rotation.z += dt * 0.2;
      ring.rotation.z += dt * 0.1; ring2.rotation.z -= dt * 0.14;
      const p = gGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < gCount; i++) {
        let y = p.getY(i) + gSpeed[i];
        if (y > 4) y = -4;
        p.setY(i, y);
      }
      p.needsUpdate = true;
      const s = Math.min(scrollY / innerHeight, 1);
      camera.position.z = 6 + s * 2.5;
      group.position.y = (el.clientWidth > 900 ? 0 : 0.6) + s * 0.8;
      renderer.render(scene, camera);
    };
    loop();

    const io = new IntersectionObserver(([e]) => { running = e.isIntersecting && !document.hidden; clock.getDelta(); });
    io.observe(el);
    const onVis = () => { running = !document.hidden; };
    document.addEventListener("visibilitychange", onVis);
    const onResize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
      place();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(el);

    requestAnimationFrame(() => el.classList.add("opacity-100"));
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => x?.dispose());
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [rtl]);

  if (fallback) return <StaticHeroVisual rtl={rtl} />;
  return <div ref={mount} aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-[1500ms]" />;
}

/** Elegant static fallback (no WebGL / reduced motion / slow devices) */
export function StaticHeroVisual({ rtl }: { rtl: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 600 600" className={`absolute top-1/2 h-[90vmin] w-[90vmin] -translate-y-1/2 opacity-80 ${rtl ? "left-[-10vmin]" : "right-[-10vmin]"}`}>
        <defs>
          <radialGradient id="hg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e30613" stopOpacity=".35" />
            <stop offset="70%" stopColor="#e30613" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="290" fill="url(#hg)" />
        {[260, 210, 160].map((r) => <circle key={r} cx="300" cy="300" r={r} fill="none" stroke="#fff" strokeOpacity=".14" />)}
        <ellipse cx="300" cy="300" rx="280" ry="80" fill="none" stroke="#e30613" strokeOpacity=".6" transform="rotate(-18 300 300)" />
        <path d="M300 200 L387 250 L387 350 L300 400 L213 350 L213 250 Z" fill="none" stroke="#e30613" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
