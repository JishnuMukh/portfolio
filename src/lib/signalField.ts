/**
 * "Signal from noise" — the WebGL centerpiece.
 *
 * Thousands of soft points morph through four layouts as the visitor scrolls:
 *   0 noise → 1 grid → 2 clusters → 3 a single signal (bright core + waveform)
 * Behind them: faint volumetric light shafts and a haze glow.
 *
 * Loaded lazily (dynamic import) so it never blocks the first paint.
 */
import * as THREE from "three";
import { sceneState, onSceneChange } from "./sceneState";

type Options = { mobile: boolean; motion: boolean };

export type FieldHandle = {
  setMotion: (on: boolean) => void;
  dispose: () => void;
};

const HAZE = new THREE.Color("#3c5279");
const SIGNAL = new THREE.Color("#b8cdf2");
const CORE = new THREE.Color("#eef3ff");

// ── Layout generators ───────────────────────────────────────────
function gaussian() {
  // Box–Muller
  const u = 1 - Math.random();
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function noiseLayout(n: number) {
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    a[i * 3] = gaussian() * 4.4;
    a[i * 3 + 1] = gaussian() * 2.3;
    a[i * 3 + 2] = gaussian() * 2.6 - 0.5;
  }
  return a;
}

function gridLayout(n: number) {
  const a = new Float32Array(n * 3);
  const cols = Math.ceil(Math.sqrt(n * 2.2));
  const rows = Math.ceil(n / cols);
  const tilt = -0.42;
  for (let i = 0; i < n; i++) {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const x = (c / (cols - 1) - 0.5) * 20;
    const z = (r / Math.max(rows - 1, 1) - 0.5) * 9;
    a[i * 3] = x;
    a[i * 3 + 1] = -0.6 + z * Math.sin(tilt);
    a[i * 3 + 2] = z * Math.cos(tilt) - 1.5;
  }
  return a;
}

function clusterLayout(n: number) {
  const centers = [
    [-6.4, 1.2, -1],
    [-3.1, -1.3, 0.6],
    [0.2, 1.5, -1.8],
    [3.4, -0.7, 0.2],
    [6.6, 0.9, -1.2],
  ];
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const c = centers[i % centers.length];
    const spread = 0.55 + (i % 7) * 0.06;
    a[i * 3] = c[0] + gaussian() * spread;
    a[i * 3 + 1] = c[1] + gaussian() * spread * 0.8;
    a[i * 3 + 2] = c[2] + gaussian() * spread;
  }
  return a;
}

function signalLayout(n: number) {
  // 70% form a dense bright core; 30% trace a single waveform passing through it.
  const a = new Float32Array(n * 3);
  const core = Math.floor(n * 0.7);
  for (let i = 0; i < n; i++) {
    if (i < core) {
      const r = Math.abs(gaussian()) * 0.32;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      a[i * 3] = r * Math.sin(ph) * Math.cos(th);
      a[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
      a[i * 3 + 2] = r * Math.cos(ph);
    } else {
      const t = (i - core) / (n - core);
      const x = (t - 0.5) * 24;
      a[i * 3] = x;
      a[i * 3 + 1] = 0.9 * Math.sin(x * 1.25) * Math.exp(-(x * x) / 26);
      a[i * 3 + 2] = gaussian() * 0.04;
    }
  }
  return a;
}

// ── Shaders ─────────────────────────────────────────────────────
const pointsVertex = /* glsl */ `
  attribute vec3 aGrid;
  attribute vec3 aCluster;
  attribute vec3 aSignal;
  attribute vec4 aRand;
  uniform float uStage;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying float vCore;

  void main() {
    // Stagger points only mid-transition, so every stage lands crisply.
    float mid = sin(fract(uStage) * 3.14159);
    float s = clamp(uStage + (aRand.x - 0.5) * 0.45 * mid, 0.0, 3.0);
    vec3 p = position;
    p = mix(p, aGrid,    smoothstep(0.0, 1.0, clamp(s,       0.0, 1.0)));
    p = mix(p, aCluster, smoothstep(0.0, 1.0, clamp(s - 1.0, 0.0, 1.0)));
    p = mix(p, aSignal,  smoothstep(0.0, 1.0, clamp(s - 2.0, 0.0, 1.0)));

    // Organic drift: strongest as noise, nearly still once it's a signal.
    float drift = mix(0.55, 0.05, smoothstep(0.0, 2.6, uStage));
    float ph = aRand.z * 6.2831;
    p += drift * vec3(
      sin(uTime * 0.31 + ph + p.y * 0.4),
      cos(uTime * 0.27 + ph * 1.3 + p.x * 0.3),
      sin(uTime * 0.23 + ph * 0.7)
    );

    // The waveform gently travels once the signal forms.
    float sig = smoothstep(2.2, 3.0, uStage);
    p.y += sig * step(0.15, abs(aSignal.x)) * 0.12 * sin(uTime * 1.4 - aSignal.x * 1.2);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float core = sig * (1.0 - smoothstep(0.0, 0.9, length(aSignal)));
    vCore = core;
    float size = uSize * (0.55 + aRand.y * 0.9) * mix(1.0, 0.75, core);
    gl_PointSize = size * uPixelRatio * (10.0 / -mv.z);

    // Fade with depth for atmosphere.
    float depth = smoothstep(-22.0, -7.0, mv.z);
    vAlpha = (0.25 + aRand.w * 0.75) * depth;
  }
`;

const pointsFragment = /* glsl */ `
  uniform vec3 uHaze;
  uniform vec3 uSignal;
  uniform vec3 uCore;
  uniform float uIntensity;
  varying float vAlpha;
  varying float vCore;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = pow(smoothstep(0.5, 0.0, d), 1.7);
    vec3 col = mix(uHaze, uSignal, 0.35 + vAlpha * 0.65);
    col = mix(col, uCore, vCore);
    gl_FragColor = vec4(col, a * vAlpha * uIntensity * 1.35 * (1.0 + vCore * 1.5));
  }
`;

const shaftVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const shaftFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float edge = 1.0 - smoothstep(0.0, 0.5, abs(vUv.x - 0.5));
    float fall = smoothstep(0.0, 0.85, vUv.y);
    gl_FragColor = vec4(uColor, pow(edge, 2.2) * fall * uOpacity);
  }
`;

const glowFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    gl_FragColor = vec4(uColor, pow(max(1.0 - d, 0.0), 2.6) * uOpacity);
  }
`;

// ── Field ───────────────────────────────────────────────────────
export function createField(canvas: HTMLCanvasElement, opts: Options): FieldHandle | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null; // No WebGL — the CSS backdrop stays.
  }

  const { mobile } = opts;
  let motion = opts.motion;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.6);
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 15);

  // Points
  const n = mobile ? 3200 : 9000;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(noiseLayout(n), 3));
  geo.setAttribute("aGrid", new THREE.BufferAttribute(gridLayout(n), 3));
  geo.setAttribute("aCluster", new THREE.BufferAttribute(clusterLayout(n), 3));
  geo.setAttribute("aSignal", new THREE.BufferAttribute(signalLayout(n), 3));
  const rand = new Float32Array(n * 4);
  for (let i = 0; i < rand.length; i++) rand[i] = Math.random();
  geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 4));

  const pointsMat = new THREE.ShaderMaterial({
    vertexShader: pointsVertex,
    fragmentShader: pointsFragment,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uStage: { value: sceneState.stage },
      uTime: { value: 0 },
      uSize: { value: mobile ? 4.6 : 6.0 },
      uPixelRatio: { value: pixelRatio },
      uIntensity: { value: sceneState.intensity },
      uHaze: { value: HAZE },
      uSignal: { value: SIGNAL },
      uCore: { value: CORE },
    },
  });
  const points = new THREE.Points(geo, pointsMat);
  const field = new THREE.Group();
  field.add(points);
  scene.add(field);

  // Volumetric light shafts (desktop only — cheap but adds overdraw)
  const shafts: THREE.Mesh[] = [];
  const shaftGeo = new THREE.PlaneGeometry(5, 34);
  if (!mobile) {
    const configs = [
      { x: -5, rot: 0.32, op: 0.1 },
      { x: 2.5, rot: 0.18, op: 0.075 },
      { x: 8, rot: 0.42, op: 0.065 },
    ];
    for (const c of configs) {
      const m = new THREE.Mesh(
        shaftGeo,
        new THREE.ShaderMaterial({
          vertexShader: shaftVertex,
          fragmentShader: shaftFragment,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: { uColor: { value: SIGNAL }, uOpacity: { value: c.op } },
        }),
      );
      m.position.set(c.x, 6, -9);
      m.rotation.z = c.rot;
      m.userData = { baseRot: c.rot, phase: Math.random() * 6 };
      scene.add(m);
      shafts.push(m);
    }
  }

  // Haze glow behind the core; brightens as the signal forms
  const glowMat = new THREE.ShaderMaterial({
    vertexShader: shaftVertex,
    fragmentShader: glowFragment,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: SIGNAL }, uOpacity: { value: 0.1 } },
  });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), glowMat);
  glow.position.set(0, 0, -4);
  scene.add(glow);

  // Sizing — the field sits right of centre on wide screens so type has room.
  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    field.position.x = w > 1024 ? 2.2 : 0;
    glow.position.x = field.position.x;
  };
  resize();
  window.addEventListener("resize", resize);

  // Pointer parallax
  const pointer = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = e.clientX / window.innerWidth - 0.5;
    pointer.y = e.clientY / window.innerHeight - 0.5;
  };
  if (!mobile) window.addEventListener("pointermove", onPointer, { passive: true });

  // State eased toward sceneState
  let stage = sceneState.stage;
  let intensity = sceneState.intensity;
  let time = 0;
  let last = performance.now();
  let raf = 0;

  const apply = () => {
    pointsMat.uniforms.uStage.value = stage;
    pointsMat.uniforms.uIntensity.value = intensity;
    pointsMat.uniforms.uTime.value = time;
    glowMat.uniforms.uOpacity.value = (0.13 + THREE.MathUtils.smoothstep(stage, 2, 3) * 0.25) * intensity;
  };

  const frame = (now: number) => {
    const raw = (now - last) / 1000;
    const dt = Math.min(raw, 0.05); // drift speed stays smooth after a stall
    last = now;
    time += dt;
    // Easing follows real time, so slow devices still keep up with scrolling.
    const k = 1 - Math.exp(-Math.min(raw, 1) * 2.4);
    stage += (sceneState.stage - stage) * k;
    intensity += (sceneState.intensity - intensity) * k;

    camera.position.x += (pointer.x * 1.2 - camera.position.x) * k;
    camera.position.y += (-pointer.y * 0.8 - camera.position.y) * k;
    camera.lookAt(field.position.x * 0.5, 0, 0);
    field.rotation.y = Math.sin(time * 0.05) * 0.12 * (1 - THREE.MathUtils.smoothstep(stage, 2, 3));

    for (const s of shafts) {
      s.rotation.z = s.userData.baseRot + Math.sin(time * 0.12 + s.userData.phase) * 0.05;
      (s.material as THREE.ShaderMaterial).uniforms.uOpacity.value =
        (s.userData.phase > 3 ? 0.075 : 0.1) * (0.6 + intensity * 0.4);
    }

    apply();
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  };

  // Still frame for motion-off: snap to the target and draw once.
  const drawStill = () => {
    stage = sceneState.stage;
    intensity = sceneState.intensity;
    camera.position.set(0, 0, 15);
    camera.lookAt(field.position.x * 0.5, 0, 0);
    field.rotation.y = 0;
    apply();
    renderer.render(scene, camera);
  };
  const unsubscribe = onSceneChange(() => {
    if (!motion) drawStill();
  });

  const start = () => {
    cancelAnimationFrame(raf);
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  const stop = () => cancelAnimationFrame(raf);

  // Pause when the tab is hidden
  const onVisibility = () => {
    if (document.hidden) stop();
    else if (motion) start();
  };
  document.addEventListener("visibilitychange", onVisibility);

  if (motion) start();
  else drawStill();

  return {
    setMotion(on) {
      motion = on;
      if (on) start();
      else {
        stop();
        drawStill();
      }
    },
    dispose() {
      stop();
      unsubscribe();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      geo.dispose();
      pointsMat.dispose();
      shaftGeo.dispose();
      shafts.forEach((s) => (s.material as THREE.Material).dispose());
      glow.geometry.dispose();
      glowMat.dispose();
      renderer.dispose();
    },
  };
}
