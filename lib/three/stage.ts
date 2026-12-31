import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export interface Stage {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  /** Ukuran area yang terlihat (satuan dunia) pada z = 0. */
  view: { w: number; h: number };
  render: () => void;
  dispose: () => void;
}

interface StageOptions {
  onFrame?: (t: number, dt: number) => void;
  onResize?: (view: { w: number; h: number }) => void;
  /** Tinggi area terlihat pada z = 0. */
  height?: number;
  animate?: boolean;
  preserve?: boolean;
}

const FOV = 26;

export function createStage(
  canvas: HTMLCanvasElement,
  { onFrame, onResize, height = 6, animate = true, preserve = false }: StageOptions
): Stage {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: preserve,
  });
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.05).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.5;
  pmrem.dispose();

  const key = new THREE.DirectionalLight("#fff4e0", 1.9);
  key.position.set(-4, 7, 8);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 5;
  key.shadow.normalBias = 0.04;
  const c = key.shadow.camera;
  c.left = -5; c.right = 5; c.top = 5; c.bottom = -5; c.far = 26;
  const rim = new THREE.DirectionalLight("#ff9ec0", 1.5);
  rim.position.set(6, 2, -4);
  scene.add(key, key.target, rim);

  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 60);
  camera.position.z = height / 2 / Math.tan((FOV * Math.PI) / 360);
  const view = { w: height, h: height };

  let visible = true;
  let frame = 0;
  let last = 0;
  let elapsed = 0;

  const render = () => renderer.render(scene, camera);
  const tick = (now: number) => {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    elapsed += dt;
    onFrame?.(elapsed, dt);
    render();
    frame = requestAnimationFrame(tick);
  };
  const update = () => {
    const run = animate && visible && !document.hidden;
    if (run && !frame) {
      last = 0;
      frame = requestAnimationFrame(tick);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 768 ? 1.75 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    view.w = (height * w) / h;
    onResize?.(view);
    render();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    update();
  });
  io.observe(canvas);
  document.addEventListener("visibilitychange", update);
  resize();
  update();

  return {
    scene,
    camera,
    renderer,
    view,
    render,
    dispose() {
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
      cancelAnimationFrame(frame);
      disposeTree(scene);
      env.dispose();
      room.dispose();
      renderer.dispose();
    },
  };
}

export function disposeTree(root: THREE.Object3D) {
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    o.geometry.dispose();
    for (const m of [o.material].flat()) m.dispose();
  });
}

export const clay = (color: string, roughness = 0.42) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness: 0 });

export function mesh(geo: THREE.BufferGeometry, mat: THREE.Material) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
