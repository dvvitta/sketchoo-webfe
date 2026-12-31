import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { COLORS, makePencil } from "./props";
import { clay, mesh } from "./stage";

const SKIN = "#8b6cff";
const EAR = "#ff9dbb";

export interface Elephant {
  root: THREE.Group;
  /** Titik ujung pensil, untuk menggambar goresan. */
  tip: THREE.Object3D;
  /** look: arah pandang -1..1; hop: 0..1 saat gajah melompat senang. */
  update: (t: number, look: { x: number; y: number }, hop?: number) => void;
}

export async function loadElephant({ pencil = true } = {}): Promise<Elephant> {
  const gltf = await new GLTFLoader().loadAsync("/3d/gajah.glb");
  const skin = clay(SKIN, 0.46);
  const part = (name: string) => {
    const m = gltf.scene.getObjectByName(name) as THREE.Mesh;
    (m.material as THREE.Material).dispose();
    m.material = skin;
    m.castShadow = m.receiveShadow = true;
    return m;
  };

  const root = new THREE.Group();
  const body = part("body");
  const head = new THREE.Group();
  const skull = part("head");
  head.add(skull);
  head.position.set(0, 0.7, 0.05);
  root.add(body, head);

  // Tempelkan detail tepat di permukaan mesh, mengikuti arah normalnya.
  const ray = new THREE.Raycaster();
  const stick = (target: THREE.Mesh, obj: THREE.Object3D, x: number, y: number, sink = 0) => {
    target.updateMatrixWorld(true);
    ray.set(new THREE.Vector3(x, y, 6), new THREE.Vector3(0, 0, -1));
    const hit = ray.intersectObject(target)[0];
    if (!hit?.face) return obj;
    const n = hit.face.normal.clone().transformDirection(target.matrixWorld);
    obj.position.copy(hit.point).addScaledVector(n, -sink);
    obj.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
    return obj;
  };
  const blob = (color: string, sx: number, sy: number, sz: number, rough = 0.4) => {
    const m = mesh(new THREE.SphereGeometry(1, 32, 24), clay(color, rough));
    m.scale.set(sx, sy, sz);
    m.castShadow = false;
    return m;
  };

  // Penempelan dihitung saat kepala masih di titik nol.
  head.position.set(0, 0, 0);
  head.updateMatrixWorld(true);
  const eyes: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const eye = new THREE.Group();
    eye.add(blob("#1d1145", 0.155, 0.2, 0.1, 0.12));
    const glint = blob("#ffffff", 0.05, 0.058, 0.03, 0.2);
    glint.position.set(-0.045, 0.075, 0.085);
    const glint2 = blob("#ffffff", 0.024, 0.026, 0.02, 0.2);
    glint2.position.set(0.05, -0.07, 0.085);
    eye.add(glint, glint2);
    head.add(stick(skull, eye, side * 0.5, 1.05, -0.005));
    eyes.push(eye);

    head.add(stick(skull, blob(EAR, 0.19, 0.13, 0.05, 0.6), side * 0.86, 0.68, 0.02));

    const brow = new THREE.Group();
    const b = mesh(new THREE.CapsuleGeometry(0.03, 0.15, 6, 12), clay("#5a3bd6"));
    b.rotation.z = Math.PI / 2 + side * 0.24;
    b.castShadow = false;
    brow.add(b);
    head.add(stick(skull, brow, side * 0.5, 1.4, 0.005));

    head.add(stick(skull, blob(EAR, 0.6, 0.68, 0.075, 0.6), side * 1.66, 0.96, 0.02));
  }

  // Mulut: setengah lingkaran yang ditekuk mengikuti kepala.
  const smile = new THREE.Group();
  const D = (r: number, dy = 0) => {
    const s = new THREE.Shape();
    s.moveTo(-r, dy);
    s.quadraticCurveTo(0, dy - r * 0.12, r, dy);
    s.bezierCurveTo(r * 0.95, dy - r * 1.35, -r * 0.95, dy - r * 1.35, -r, dy);
    return s;
  };
  const mouth = mesh(new THREE.ExtrudeGeometry(D(0.27), { depth: 0.1, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 5, curveSegments: 24 }), clay("#7a1240", 0.5));
  const tongue = blob("#ff6f8f", 0.13, 0.075, 0.03, 0.4);
  tongue.position.set(0, -0.19, 0.125);
  mouth.castShadow = false;
  smile.add(mouth, tongue);
  stick(skull, smile, -0.55, 0.52, 0.05);
  smile.quaternion.slerp(new THREE.Quaternion(), 0.45);
  head.add(smile);

  for (const side of [-1, 1]) for (const i of [-1, 0, 1]) {
    root.add(stick(body, blob(EAR, 0.09, 0.105, 0.04, 0.6), side * 0.8 + i * 0.2, -0.56 - Math.abs(i) * 0.07, 0.01));
  }
  const belly = blob("#a68dff", 0.5, 0.48, 0.05, 0.6);
  root.add(stick(body, belly, 0, -0.12, 0.03));
  head.position.set(0, 0.7, 0.05);

  const wave = new THREE.Group();
  wave.add(part("armWave"));
  wave.position.set(0.78, 0.42, 0.1);
  const draw = new THREE.Group();
  draw.add(part("armDraw"));
  draw.position.set(-0.72, 0.4, 0.22);
  root.add(wave, draw);

  const tip = new THREE.Object3D();
  if (pencil) {
    const p = makePencil(COLORS.pink);
    p.scale.setScalar(1.05);
    p.position.set(-0.7, 0.16, 0.98);
    p.rotation.set(0.1, 0, 0.62);
    tip.position.y = 1.5;
    p.add(tip);
    draw.add(p);
  }

  const cur = { x: 0, y: 0 };
  return {
    root,
    tip,
    update(t, look, hop = 0) {
      cur.x += (look.x - cur.x) * 0.07;
      cur.y += (look.y - cur.y) * 0.07;
      head.rotation.set(-cur.y * 0.2 + Math.sin(t * 1.7) * 0.015, cur.x * 0.42, Math.sin(t * 1.1) * 0.035);
      const breath = Math.sin(t * 2.1) * 0.012;
      body.position.y = body.userData.y ??= body.position.y;
      root.scale.set(1 - hop * 0.05 - breath, 1 + hop * 0.08 + breath, 1 - hop * 0.05 - breath);
      wave.rotation.z = Math.sin(t * 5) * 0.16 * (0.5 + 0.5 * Math.sin(t * 0.8)) + hop * 0.5;
      draw.rotation.z = Math.sin(t * 2.6) * 0.07;
      draw.rotation.x = Math.cos(t * 3.4) * 0.05;
      const cycle = t % 3.7;
      const blink = cycle < 0.16 ? Math.max(0.08, Math.abs(cycle - 0.08) / 0.08) : 1;
      for (const e of eyes) e.scale.y = blink;
    },
  };
}
