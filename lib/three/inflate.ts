import * as THREE from "three";
import { clay, mesh } from "./stage";
import { tube } from "./props";

export type Point = [number, number];
export interface Stroke {
  points: Point[];
  color: string;
}

const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const lengthOf = (p: Point[]) => p.slice(1).reduce((s, q, i) => s + dist(p[i], q), 0);

/** Sampel ulang dengan jarak rata, lalu haluskan getaran tangan. */
function tidy(points: Point[], closed: boolean): Point[] {
  const total = lengthOf(points);
  const n = Math.max(3, Math.min(90, Math.round(total / 4)));
  const out: Point[] = [];
  let i = 0;
  let walked = 0;
  for (let k = 0; k <= n; k++) {
    const target = (total * k) / n;
    while (i < points.length - 2 && walked + dist(points[i], points[i + 1]) < target) {
      walked += dist(points[i], points[i + 1]);
      i++;
    }
    const seg = dist(points[i], points[i + 1]) || 1;
    const t = Math.min(1, (target - walked) / seg);
    out.push([
      points[i][0] + (points[i + 1][0] - points[i][0]) * t,
      points[i][1] + (points[i + 1][1] - points[i][1]) * t,
    ]);
  }
  if (closed) out.pop();
  const m = out.length;
  return out.map((p, k) => {
    if (!closed && (k === 0 || k === m - 1)) return p;
    const a = out[(k + m - 1) % m];
    const b = out[(k + 1) % m];
    return [(a[0] + p[0] * 2 + b[0]) / 4, (a[1] + p[1] * 2 + b[1]) / 4];
  });
}

function areaOf(p: Point[]) {
  return Math.abs(p.reduce((s, q, i) => {
    const r = p[(i + 1) % p.length];
    return s + q[0] * r[1] - r[0] * q[1];
  }, 0)) / 2;
}

function inside(p: Point, poly: Point[]) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

interface Puff {
  geo: THREE.BufferGeometry;
  /** Tinggi permukaan depan di titik kertas p (0 di luar bentuk). */
  heightAt: (p: Point) => number;
}

/**
 * Tiup poligon seperti balon: selesaikan persamaan Poisson di dalam bentuk,
 * lalu akarnya jadi ketebalan. Hasilnya mulus tanpa rusuk di tengah.
 */
function puff(poly: Point[], S: number): Puff {
  const xs = poly.map((p) => p[0]);
  const ys = poly.map((p) => p[1]);
  const x0 = Math.min(...xs);
  const y0 = Math.min(...ys);
  const span = Math.max(Math.max(...xs) - x0, Math.max(...ys) - y0);
  const step = Math.max(0.3, span / 96);
  const ox = x0 - step * 1.5;
  const oy = y0 - step * 1.5;
  const nx = Math.ceil((Math.max(...xs) - ox) / step) + 3;
  const ny = Math.ceil((Math.max(...ys) - oy) / step) + 3;
  const inn = new Uint8Array(nx * ny);
  const u = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) inn[i + j * nx] = +inside([ox + i * step, oy + j * step], poly);
  for (let it = 0; it < 160; it++) {
    for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
      const k = i + j * nx;
      if (inn[k]) u[k] += 1.88 * ((u[k - 1] + u[k + 1] + u[k - nx] + u[k + nx] + 1) / 4 - u[k]);
    }
  }
  const peak = Math.sqrt(u.reduce((a, b) => Math.max(a, b), 1e-6));
  const tall = Math.min(0.85, Math.sqrt(areaOf(poly)) * S * 0.24);
  const h = u.map((v) => (Math.sqrt(Math.max(0, v)) / peak) * tall);

  const snap = (p: Point): Point => {
    let best = p;
    let bd = Infinity;
    poly.forEach((a, i) => {
      const b = poly[(i + 1) % poly.length];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const t = Math.min(1, Math.max(0, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
      const q: Point = [a[0] + dx * t, a[1] + dy * t];
      const d = dist(p, q);
      if (d < bd) {
        bd = d;
        best = q;
      }
    });
    return best;
  };

  // Titik dalam yang terlalu dekat garis ikut ditarik ke tepi, supaya tepinya tidak bergerigi.
  const edge: number[] = [];
  for (let k = nx; k < nx * (ny - 1); k++) {
    if (!inn[k] || (inn[k - 1] && inn[k + 1] && inn[k - nx] && inn[k + nx])) continue;
    const p: Point = [ox + (k % nx) * step, oy + Math.floor(k / nx) * step];
    if (dist(p, snap(p)) < step * 0.45) edge.push(k);
  }
  for (const k of edge) {
    inn[k] = 0;
    h[k] = 0;
  }

  const pos: number[] = [];
  const idx: number[] = [];
  const front = new Int32Array(nx * ny).fill(-1);
  const back = new Int32Array(nx * ny).fill(-1);
  const vertex = (k: number, side: 1 | -1) => {
    const map = side > 0 ? front : back;
    if (map[k] >= 0) return map[k];
    const p: Point = [ox + (k % nx) * step, oy + Math.floor(k / nx) * step];
    const [x, y] = inn[k] ? p : snap(p);
    map[k] = pos.length / 3;
    pos.push(x * S, -y * S, h[k] * side);
    if (!inn[k]) front[k] = back[k] = map[k]; // tepi dipakai bersama depan-belakang
    return map[k];
  };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const c = [i + j * nx, i + 1 + j * nx, i + 1 + (j + 1) * nx, i + (j + 1) * nx];
    if (!c.some((k) => inn[k])) continue;
    const f = c.map((k) => vertex(k, 1));
    const b = c.map((k) => vertex(k, -1));
    idx.push(f[0], f[2], f[1], f[0], f[3], f[2], b[0], b[1], b[2], b[0], b[2], b[3]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();

  return {
    geo,
    heightAt(p) {
      const fx = Math.min(nx - 1.001, Math.max(0, (p[0] - ox) / step));
      const fy = Math.min(ny - 1.001, Math.max(0, (p[1] - oy) / step));
      const i = Math.floor(fx);
      const j = Math.floor(fy);
      const a = fx - i;
      const b = fy - j;
      const k = i + j * nx;
      return (h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + nx] * (1 - a) + h[k + nx + 1] * a) * b;
    },
  };
}

/** Garis tertutup jadi badan yang menggembung, garis terbuka jadi "cacing" tanah liat. */
export function inflate(strokes: Stroke[]): THREE.Group {
  const inner = new THREE.Group();
  const S = 1 / 36;
  const bodies: { poly: Point[]; base: number; puff: Puff }[] = [];
  const level = (p: Point) =>
    bodies.reduce((z, b) => (inside(p, b.poly) ? Math.max(z, b.base + b.puff.heightAt(p)) : z), 0);

  for (const { points, color } of strokes) {
    if (!points.length) continue;
    const mat = clay(color, 0.32);
    const len = points.length > 1 ? lengthOf(points) : 0;

    if (len < 7) {
      const mid = points[Math.floor(points.length / 2)];
      const dot = mesh(new THREE.SphereGeometry(0.13, 24, 18), mat);
      dot.position.set(mid[0] * S, -mid[1] * S, level(mid) + 0.02);
      dot.scale.z = 0.7;
      inner.add(dot);
      continue;
    }

    const gap = dist(points[0], points[points.length - 1]);
    if (gap < Math.max(9, len * 0.13) && areaOf(points) > 40) {
      const poly = tidy([...points, points[0]], true);
      const center: Point = [
        poly.reduce((s, p) => s + p[0], 0) / poly.length,
        poly.reduce((s, p) => s + p[1], 0) / poly.length,
      ];
      const p = puff(poly, S);
      const base = level(center);
      const m = mesh(p.geo, mat);
      m.position.z = base;
      inner.add(m);
      bodies.push({ poly, base, puff: p });
      continue;
    }

    const line = tidy(points, false);
    const z = line.map(level);
    // Ketinggian dihaluskan supaya garis menempel di badan tanpa patah.
    const smooth = z.map((_, i) => {
      const w = z.slice(Math.max(0, i - 2), i + 3);
      return w.reduce((a, b) => a + b, 0) / w.length;
    });
    inner.add(tube(line.map(([x, y], i) => new THREE.Vector3(x * S, -y * S, smooth[i] + 0.02)), 0.095, mat));
  }

  const box = new THREE.Box3().setFromObject(inner);
  const outer = new THREE.Group();
  if (box.isEmpty()) return outer;
  const c = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  inner.position.set(-c.x, -c.y, -c.z);
  outer.add(inner);
  outer.scale.setScalar(Math.min(1.6, 3.9 / Math.max(size.x, size.y)));
  return outer;
}
