import * as THREE from "three";
import { loadElephant } from "./elephant";
import { COLORS, makeBall, makeBlock, makePalette, makeStar } from "./props";
import { clay, createStage, mesh, type Stage } from "./stage";

interface Floater {
  obj: THREE.Object3D;
  /** Posisi relatif terhadap area terlihat (-0.5..0.5) untuk layar lebar dan tegak. */
  wide: [number, number, number];
  tall: [number, number, number] | null;
  scale: number;
  spin: number;
  phase: number;
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export async function startHero(canvas: HTMLCanvasElement) {
  const still = reduced();
  const elephant = await loadElephant();
  const host = canvas.closest("section") ?? canvas;

  const actor = new THREE.Group();
  actor.add(elephant.root);

  // Coretan krayon di belakang gajah, digambar bolak-balik seperti anak mewarnai.
  const zig: THREE.Vector3[] = [];
  for (let i = 0; i <= 11; i++) {
    const x = -2.7 + i * 0.5;
    const reach = 1.5 + 1.0 * Math.sin((i / 11) * Math.PI);
    const up = i % 2 ? 1 : -1;
    const cx = x + up * 0.5;
    const cy = 0.75 + up * reach;
    // Tiga titik per belokan supaya ujung coretan membulat, tidak patah.
    zig.push(new THREE.Vector3(cx - 0.2, cy - up * 0.22, -1.7), new THREE.Vector3(cx, cy, -1.7), new THREE.Vector3(cx + 0.2, cy - up * 0.22, -1.7));
  }
  const scribble = mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(zig, false, "centripetal"), 900, 0.17, 12),
    clay("#ffe08a", 0.6)
  );
  scribble.castShadow = false;
  const total = scribble.geometry.index!.count;
  if (!still) scribble.geometry.setDrawRange(0, 0);
  actor.add(scribble);
  const caps = [zig[0], zig[zig.length - 1]].map((p) => {
    const cap = mesh(new THREE.SphereGeometry(0.17, 16, 12), scribble.material as THREE.Material);
    cap.castShadow = false;
    cap.position.copy(p);
    cap.visible = still;
    actor.add(cap);
    return cap;
  });

  const floaters: Floater[] = [
    { obj: makeStar(COLORS.sky), wide: [0.415, 0.275, 0.4], tall: [0.4, -0.1, 0.4], scale: 0.46, spin: 0, phase: 0 },
    { obj: makePalette(COLORS.sky), wide: [0.43, -0.34, 1], tall: null, scale: 0.5, spin: 0, phase: 1.7 },
    { obj: makeBlock("A", COLORS.sky), wide: [0.015, -0.37, 0.4], tall: [-0.38, -0.42, 0.5], scale: 0.52, spin: 0, phase: 3.1 },
    { obj: makeBall(COLORS.violet, 0.42), wide: [0.455, 0.02, -0.5], tall: [0.42, -0.4, 0], scale: 0.4, spin: 0, phase: 5.2 },
  ];

  const look = { x: 0, y: 0 };
  let hop = 0;
  let hopV = 0;
  let scroll = 0;
  let portrait = false;
  let baseY = 0;
  let stage: Stage | null = null;

  const place = (view: { w: number; h: number }) => {
    portrait = canvas.clientWidth < 1024;
    const k = portrait ? Math.min(0.52, view.w * 0.185) : Math.min(0.95, view.w * 0.086);
    actor.scale.setScalar(k);
    baseY = portrait ? -view.h / 2 + 1.5 * k : -0.95 * k;
    actor.position.set(portrait ? 0 : view.w * 0.262, baseY, 0);
    for (const f of floaters) {
      const p = portrait ? f.tall : f.wide;
      f.obj.visible = !!p;
      if (!p) continue;
      f.obj.userData.home = new THREE.Vector3(p[0] * view.w, p[1] * view.h, p[2]);
      f.obj.position.copy(f.obj.userData.home);
      f.obj.scale.setScalar(f.scale * (portrait ? 0.55 : Math.min(1.1, view.w * 0.115)));
    }
  };

  const pose = (t: number, dt: number) => {
    hopV += (-hop * 90 - hopV * 7) * dt;
    hop += hopV * dt;
    elephant.update(t, look, Math.max(-0.4, Math.min(1, hop)));
    elephant.root.position.y = Math.max(0, hop) * 0.6;
    actor.position.y = baseY - scroll * 0.9;
    actor.rotation.y = look.x * 0.1 - 0.06;
    for (const f of floaters) {
      const home = f.obj.userData.home as THREE.Vector3 | undefined;
      if (!home) continue;
      f.spin *= Math.exp(-dt * 1.4);
      f.obj.userData.turn = (f.obj.userData.turn ?? 0) + f.spin * dt;
      f.obj.position.set(
        home.x + look.x * 0.09 * (1 + home.z),
        home.y + Math.sin(t * 0.9 + f.phase) * 0.11 - look.y * 0.07 + scroll * (1 + home.z),
        home.z
      );
      f.obj.rotation.set(
        0.25 + Math.sin(t * 0.7 + f.phase) * 0.2,
        Math.sin(t * 0.5 + f.phase) * 0.55 + f.obj.userData.turn,
        Math.cos(t * 0.6 + f.phase) * 0.15
      );
    }
    if (!still) {
      const p = Math.min(1, Math.max(0, (t - 0.25) / 1.7));
      const e = p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
      caps[0].visible = p > 0;
      caps[1].visible = p === 1;
      scribble.geometry.setDrawRange(0, Math.floor((total * e) / 72) * 72);
    }
  };

  stage = createStage(canvas, {
    height: 6,
    animate: !still,
    onResize: (view) => {
      place(view);
      pose(1, 0);
    },
    onFrame: pose,
  });
  stage.scene.add(actor, ...floaters.map((f) => f.obj));
  pose(1, 0);
  stage.render();

  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    look.x = (e.clientX / window.innerWidth) * 2 - 1 - (portrait ? 0 : 0.45);
    look.y = 1 - (e.clientY / window.innerHeight) * 2;
  };
  const onScroll = () => {
    scroll = Math.min(1.5, window.scrollY / window.innerHeight);
  };
  const ray = new THREE.Raycaster();
  const onTap = (e: Event) => {
    if (!(e instanceof PointerEvent) || !stage || (e.target as Element).closest("a,button")) return;
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2),
      stage.camera
    );
    const hit = floaters.find((f) => f.obj.visible && ray.intersectObject(f.obj, true).length);
    if (hit) hit.spin = 16;
    else if (ray.intersectObject(elephant.root, true).length) hopV = 9;
  };
  if (!still) {
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    host.addEventListener("pointerdown", onTap);
    onScroll();
  }

  return () => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("scroll", onScroll);
    host.removeEventListener("pointerdown", onTap);
    stage?.dispose();
  };
}
