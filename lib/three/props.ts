import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { clay, mesh } from "./stage";

export const COLORS = {
  violet: "#6c47ff",
  ink: "#2b1a78",
  yellow: "#ffc22e",
  pink: "#ff5d8a",
  sky: "#37a9ff",
  mint: "#1fc7a0",
};

/** Pensil sepanjang sumbu Y, ujung di atas, titik ujung di (0, 1.5, 0). */
export function makePencil(body = COLORS.violet) {
  const g = new THREE.Group();
  const barrel = mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.7, 6), clay(body, 0.35));
  (barrel.material as THREE.MeshStandardMaterial).flatShading = true;
  barrel.position.y = 0.05;
  const wood = mesh(new THREE.CylinderGeometry(0.085, 0.235, 0.42, 24), clay("#ffd9a8", 0.6));
  wood.position.y = 1.1;
  const lead = mesh(new THREE.ConeGeometry(0.088, 0.2, 24), clay(COLORS.ink, 0.35));
  lead.position.y = 1.4;
  const ferrule = mesh(new THREE.CylinderGeometry(0.255, 0.255, 0.24, 28), clay("#b9d6ff", 0.25));
  ferrule.position.y = -0.9;
  const eraser = mesh(new THREE.CapsuleGeometry(0.235, 0.2, 10, 28), clay(COLORS.pink));
  eraser.position.y = -1.1;
  g.add(barrel, wood, lead, ferrule, eraser);
  return g;
}

export function makeStar(color = COLORS.yellow, glow = 0) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 0.5 : 0.92;
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r);
  });
  // Sudut dibulatkan dengan kurva kuadratik di antara titik tengah sisi.
  const s = new THREE.Shape();
  pts.forEach((p, i) => {
    const prev = pts[(i + 9) % 10];
    const next = pts[(i + 1) % 10];
    const a = p.clone().lerp(prev, 0.36);
    const b = p.clone().lerp(next, 0.36);
    if (i) s.lineTo(a.x, a.y);
    else s.moveTo(a.x, a.y);
    s.quadraticCurveTo(p.x, p.y, b.x, b.y);
  });
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.1, bevelSize: 0.14, bevelThickness: 0.19, bevelSegments: 8, curveSegments: 8,
  });
  geo.translate(0, 0, -0.05);
  const mat = clay(color, 0.32);
  mat.emissive.set(color).multiplyScalar(glow);
  return mesh(geo, mat);
}

export function makeBall(color: string, r = 0.4) {
  return mesh(new THREE.SphereGeometry(r, 40, 28), clay(color, 0.25));
}

const GLYPHS: Record<string, [number, number][][]> = {
  A: [[[-0.3, -0.36], [0, 0.38], [0.3, -0.36]], [[-0.18, -0.1], [0.18, -0.1]]],
  B: [[[-0.22, -0.36], [-0.22, 0.36], [0.08, 0.36], [0.2, 0.19], [0.08, 0.02], [-0.22, 0.02], [0.12, 0.02], [0.27, -0.17], [0.12, -0.36], [-0.22, -0.36]]],
  C: [[[0.26, 0.24], [0.04, 0.37], [-0.2, 0.24], [-0.28, 0], [-0.2, -0.24], [0.04, -0.37], [0.26, -0.24]]],
};

export function tube(points: THREE.Vector3[], r: number, mat: THREE.Material, tension = 0.5) {
  const g = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3(points, false, "catmullrom", tension);
  g.add(mesh(new THREE.TubeGeometry(curve, Math.max(12, points.length * 8), r, 14), mat));
  for (const p of [points[0], points[points.length - 1]]) {
    const cap = mesh(new THREE.SphereGeometry(r, 14, 10), mat);
    cap.position.copy(p);
    g.add(cap);
  }
  return g;
}

export function makeBlock(letter: "A" | "B" | "C", color: string, ink = "#ffffff") {
  const g = new THREE.Group();
  g.add(mesh(new RoundedBoxGeometry(1.25, 1.25, 1.25, 6, 0.2), clay(color)));
  const mat = clay(ink, 0.35);
  for (const [rx, ry] of [[0, 0], [0, Math.PI / 2], [0, -Math.PI / 2], [-Math.PI / 2, 0]]) {
    const face = new THREE.Group();
    for (const line of GLYPHS[letter]) {
      face.add(tube(line.map(([x, y]) => new THREE.Vector3(x, y, 0.625)), 0.085, mat, letter === "A" ? 0.02 : 0.4));
    }
    face.rotation.set(rx, ry, 0);
    g.add(face);
  }
  return g;
}

export function makePalette(cool = COLORS.mint) {
  const g = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(1.15, -0.15);
  s.bezierCurveTo(1.25, 0.75, 0.55, 1.05, -0.1, 1.02);
  s.bezierCurveTo(-1, 1, -1.35, 0.35, -1.25, -0.3);
  s.bezierCurveTo(-1.1, -1.05, -0.2, -1.2, 0.2, -0.95);
  s.bezierCurveTo(0.55, -0.7, 0.2, -0.45, 0.5, -0.3);
  s.bezierCurveTo(0.8, -0.18, 1.1, -0.6, 1.15, -0.15);
  s.holes.push(new THREE.Path().absarc(-0.1, -0.52, 0.17, 0, Math.PI * 2, true));
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelSize: 0.08, bevelThickness: 0.09, bevelSegments: 6, curveSegments: 24 });
  g.add(mesh(geo, clay("#f4b26a", 0.55)));
  const dabs: [number, number, string][] = [
    [-0.82, -0.25, COLORS.violet], [-0.78, 0.3, cool === COLORS.sky ? "#ffffff" : COLORS.sky], [-0.3, 0.65, cool],
    [0.28, 0.6, COLORS.yellow], [0.72, 0.2, COLORS.pink],
  ];
  for (const [x, y, c] of dabs) {
    const b = makeBall(c, 0.2);
    b.scale.z = 0.6;
    b.position.set(x, y, 0.2);
    g.add(b);
  }
  return g;
}

export function makeBook() {
  const g = new THREE.Group();
  for (const side of [-1, 1]) {
    const half = new THREE.Group();
    const cover = mesh(new RoundedBoxGeometry(1.5, 2.05, 0.12, 5, 0.06), clay(COLORS.violet));
    cover.position.set(side * 0.74, 0, -0.1);
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(0, 0.12);
    s.bezierCurveTo(0.3, 0.42, 0.8, 0.34, 1.36, 0.16);
    s.lineTo(1.36, 0);
    s.closePath();
    const pages = mesh(
      new THREE.ExtrudeGeometry(s, { depth: 1.8, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 20 }),
      clay("#f1e8dc", 0.8)
    );
    pages.rotation.x = Math.PI / 2;
    pages.position.y = 0.9;
    pages.scale.x = side;
    (pages.material as THREE.Material).side = THREE.DoubleSide;
    half.add(cover, pages);
    const line = clay(side < 0 ? "#b7a4ff" : COLORS.pink, 0.5);
    for (let i = 0; i < 4; i++) {
      const y = 0.55 - i * 0.34;
      const end = i === 3 ? 0.75 : 1.1;
      const zs = (x: number) => 0.37 - Math.max(0, x - 0.5) * 0.19;
      half.add(tube([0.3, 0.55, 0.8, end].filter((x, k, a) => !k || x > a[k - 1]).map((x) => new THREE.Vector3(x * side, y, zs(x))), 0.035, line));
    }
    half.rotation.y = -side * 0.22;
    g.add(half);
  }
  return g;
}

export function makeMagnifier() {
  const g = new THREE.Group();
  const ring = mesh(new THREE.TorusGeometry(0.72, 0.14, 20, 60), clay(COLORS.pink, 0.3));
  const glass = new THREE.Mesh(
    new THREE.CircleGeometry(0.66, 48),
    new THREE.MeshStandardMaterial({ color: "#dff2ff", transparent: true, opacity: 0.45, roughness: 0.05 })
  );
  const handle = mesh(new THREE.CapsuleGeometry(0.17, 0.95, 10, 24), clay(COLORS.ink, 0.35));
  handle.position.set(0.98, -0.98, 0);
  handle.rotation.z = Math.PI / 4;
  g.add(ring, glass, handle);
  return g;
}
