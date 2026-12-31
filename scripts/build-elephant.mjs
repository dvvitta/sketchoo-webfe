// Membuat public/3d/gajah.glb: maskot gajah sebagai bentuk "tanah liat" yang menyatu.
// Bentuknya ditulis sebagai signed distance field, lalu dijadikan mesh dengan surface nets.
// Jalankan: node scripts/build-elephant.mjs
import { writeFileSync } from "node:fs";

const { min, max, abs, hypot, cos, sin } = Math;
const smin = (a, b, k) => {
  const h = max(k - abs(a - b), 0) / k;
  return min(a, b) - (h * h * k) / 4;
};
const ellipsoid = (c, r, yaw = 0, roll = 0) => {
  const cy = cos(yaw), sy = sin(yaw), cr = cos(roll), sr = sin(roll);
  return (x, y, z) => {
    x -= c[0]; y -= c[1]; z -= c[2];
    const x1 = cy * x - sy * z, z1 = sy * x + cy * z;
    const x2 = cr * x1 + sr * y, y2 = -sr * x1 + cr * y;
    const k0 = hypot(x2 / r[0], y2 / r[1], z1 / r[2]);
    const k1 = hypot(x2 / r[0] ** 2, y2 / r[1] ** 2, z1 / r[2] ** 2);
    return k1 < 1e-9 ? -min(...r) : (k0 * (k0 - 1)) / k1;
  };
};
const capsule = (a, b, ra, rb) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const l = d[0] ** 2 + d[1] ** 2 + d[2] ** 2;
  return (x, y, z) => {
    const p = [x - a[0], y - a[1], z - a[2]];
    const t = min(1, max(0, (p[0] * d[0] + p[1] * d[1] + p[2] * d[2]) / l));
    return hypot(p[0] - d[0] * t, p[1] - d[1] * t, p[2] - d[2] * t) - (ra + (rb - ra) * t);
  };
};
const chain = (pts, radii, k = 0.12) => {
  const f = pts.slice(1).map((p, i) => capsule(pts[i], p, radii[i], radii[i + 1]));
  return (x, y, z) => f.reduce((d, g) => smin(d, g(x, y, z), k), 9);
};
const bezier = (p, n) =>
  Array.from({ length: n + 1 }, (_, i) => {
    let q = p.map((v) => [...v]);
    while (q.length > 1) q = q.slice(1).map((v, j) => v.map((c, a) => q[j][a] + (c - q[j][a]) * (i / n)));
    return q[0];
  });
const blend = (parts) => (x, y, z) => parts.reduce((d, [f, k]) => smin(d, f(x, y, z), k), 9);

const trunk = bezier([[0, 0.62, 0.9], [0, 0.2, 1.8], [0.5, -0.15, 2.05], [1.35, -0.1, 1.85], [1.4, 0.72, 1.6]], 12);
const PARTS = {
  body: blend([
    [ellipsoid([0, 0, 0], [0.98, 1.05, 0.86]), 0.2],
    [chain([[-0.5, -0.62, 0.3], [-0.78, -0.72, 1.0]], [0.4, 0.42]), 0.28],
    [chain([[0.5, -0.62, 0.3], [0.78, -0.72, 1.0]], [0.4, 0.42]), 0.28],
  ]),
  head: blend([
    [ellipsoid([0, 0.85, 0.15], [1.2, 1.08, 1.05]), 0.2],
    [ellipsoid([0, 0.45, 0.4], [0.95, 0.66, 0.8]), 0.3],
    [ellipsoid([-1.5, 0.98, -0.1], [0.92, 1.02, 0.24], -0.32, 0.12), 0.24],
    [ellipsoid([1.5, 0.98, -0.1], [0.92, 1.02, 0.24], 0.32, -0.12), 0.24],
    [chain(trunk, trunk.map((_, i) => 0.4 - 0.19 * (i / 12) + (i === 12 ? 0.05 : 0))), 0.3],
    [chain([[0, 1.85, 0.2], [-0.05, 2.12, 0.25]], [0.13, 0.1]), 0.16],
    [chain([[0.1, 1.85, 0.2], [0.24, 2.06, 0.22]], [0.12, 0.085]), 0.12],
  ]),
  armWave: chain([[0, 0, 0], [0.55, 0.22, 0.16], [0.86, 0.78, 0.26]], [0.33, 0.29, 0.36], 0.2),
  armDraw: chain([[0, 0, 0], [-0.42, -0.22, 0.42], [-0.62, 0.02, 0.92]], [0.33, 0.3, 0.37], 0.2),
};
const BOUNDS = {
  body: [[-1.5, -1.4, -1.1], [1.5, 1.3, 1.7]],
  head: [[-2.7, -0.7, -1.2], [2.7, 2.5, 2.5]],
  armWave: [[-0.6, -0.6, -0.6], [1.5, 1.4, 0.9]],
  armDraw: [[-1.3, -0.9, -0.6], [0.6, 0.7, 1.6]],
};

function surfaceNets(f, [lo, hi], h) {
  const n = lo.map((v, i) => Math.ceil((hi[i] - v) / h) + 1);
  const id = (i, j, k) => i + n[0] * (j + n[1] * k);
  const at = (i, j, k) => [lo[0] + i * h, lo[1] + j * h, lo[2] + k * h];
  const v = new Float32Array(n[0] * n[1] * n[2]);
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) v[id(i, j, k)] = f(...at(i, j, k));
  const cell = new Int32Array(v.length).fill(-1);
  const pos = [], nor = [], idx = [];
  const grad = (x, y, z, e = 0.004) => {
    const g = [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)];
    const l = hypot(...g) || 1;
    return g.map((c) => c / l);
  };
  const corners = [0, 1, 2, 3, 4, 5, 6, 7].map((c) => [c & 1, (c >> 1) & 1, c >> 2]);
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    const s = corners.map(([a, b, c]) => v[id(i + a, j + b, k + c)]);
    if (s.every((q) => q > 0) || s.every((q) => q <= 0)) continue;
    let p = [0, 0, 0], m = 0;
    for (let a = 0; a < 8; a++) for (const bit of [1, 2, 4]) {
      const b = a | bit;
      if (b === a || s[a] > 0 === s[b] > 0) continue;
      const t = s[a] / (s[a] - s[b]);
      p = p.map((q, x) => q + corners[a][x] + (corners[b][x] - corners[a][x]) * t);
      m++;
    }
    let w = p.map((q, x) => lo[x] + ([i, j, k][x] + q / m) * h);
    let g = grad(...w);
    for (let step = 0; step < 4; step++) { // tarik titik tepat ke permukaan
      const d = max(-h / 3, min(h / 3, f(...w) * 0.7));
      w = w.map((q, x) => q - g[x] * d);
      g = grad(...w);
    }
    cell[id(i, j, k)] = pos.length / 3;
    pos.push(...w); nor.push(...g);
  }
  const quad = (a, b, c, d, flip) => {
    if (min(a, b, c, d) < 0) return;
    if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d);
  };
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const s = v[id(i, j, k)] <= 0;
    if (s !== v[id(i + 1, j, k)] <= 0) quad(cell[id(i, j - 1, k - 1)], cell[id(i, j, k - 1)], cell[id(i, j, k)], cell[id(i, j - 1, k)], !s);
    if (s !== v[id(i, j + 1, k)] <= 0) quad(cell[id(i - 1, j, k - 1)], cell[id(i - 1, j, k)], cell[id(i, j, k)], cell[id(i, j, k - 1)], !s);
    if (s !== v[id(i, j, k + 1)] <= 0) quad(cell[id(i - 1, j - 1, k)], cell[id(i, j - 1, k)], cell[id(i, j, k)], cell[id(i - 1, j, k)], !s);
  }
  return { pos, nor, idx };
}

// GLB dengan KHR_mesh_quantization: posisi int16, normal int8, indeks uint16.
const gltf = {
  asset: { version: "2.0", generator: "sketchoo build-elephant" },
  extensionsUsed: ["KHR_mesh_quantization"], extensionsRequired: ["KHR_mesh_quantization"],
  scene: 0, scenes: [{ nodes: [] }], nodes: [], meshes: [], accessors: [], bufferViews: [], buffers: [],
  materials: [{ name: "clay", pbrMetallicRoughness: { baseColorFactor: [0.27, 0.13, 0.9, 1], metallicFactor: 0, roughnessFactor: 0.5 } }],
};
const chunks = [];
let offset = 0;
const view = (buf, target, byteStride) => {
  gltf.bufferViews.push({ buffer: 0, byteOffset: offset, byteLength: buf.length, target, ...(byteStride && { byteStride }) });
  chunks.push(buf); offset += buf.length;
  const pad = (4 - (offset % 4)) % 4;
  if (pad) { chunks.push(Buffer.alloc(pad)); offset += pad; }
  return gltf.bufferViews.length - 1;
};
for (const [name, f] of Object.entries(PARTS)) {
  const { pos, nor, idx } = surfaceNets(f, BOUNDS[name], name === "head" ? 0.054 : 0.066);
  const count = pos.length / 3;
  if (count > 65535) throw new Error(name + " terlalu padat");
  const lo = [0, 1, 2].map((a) => pos.reduce((m, q, i) => (i % 3 === a ? min(m, q) : m), 9));
  const hi = [0, 1, 2].map((a) => pos.reduce((m, q, i) => (i % 3 === a ? max(m, q) : m), -9));
  const mid = lo.map((q, a) => (q + hi[a]) / 2);
  const half = max(...lo.map((q, a) => (hi[a] - q) / 2));
  const P = Buffer.alloc(count * 8), N = Buffer.alloc(count * 4), I = Buffer.alloc(idx.length * 2);
  const qmin = [9e9, 9e9, 9e9], qmax = [-9e9, -9e9, -9e9];
  for (let i = 0; i < count; i++) for (let a = 0; a < 3; a++) {
    const q = Math.round(((pos[i * 3 + a] - mid[a]) / half) * 32767);
    P.writeInt16LE(q, i * 8 + a * 2);
    qmin[a] = min(qmin[a], q); qmax[a] = max(qmax[a], q);
    N.writeInt8(Math.round(nor[i * 3 + a] * 127), i * 4 + a);
  }
  idx.forEach((q, i) => I.writeUInt16LE(q, i * 2));
  const base = gltf.accessors.length;
  gltf.accessors.push(
    { bufferView: view(P, 34962, 8), componentType: 5122, normalized: true, count, type: "VEC3", min: qmin, max: qmax },
    { bufferView: view(N, 34962, 4), componentType: 5120, normalized: true, count, type: "VEC3" },
    { bufferView: view(I, 34963), componentType: 5123, count: idx.length, type: "SCALAR" },
  );
  gltf.meshes.push({ name, primitives: [{ attributes: { POSITION: base, NORMAL: base + 1 }, indices: base + 2, material: 0 }] });
  gltf.scenes[0].nodes.push(gltf.nodes.length);
  gltf.nodes.push({ name, mesh: gltf.meshes.length - 1, translation: mid, scale: [half, half, half] });
  console.log(name, count, "titik", idx.length / 3, "segitiga");
}
gltf.buffers.push({ byteLength: offset });
let json = Buffer.from(JSON.stringify(gltf));
json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)]);
const bin = Buffer.concat(chunks);
const u32 = (...v) => { const b = Buffer.alloc(v.length * 4); v.forEach((q, i) => b.writeUInt32LE(q, i * 4)); return b; };
const out = Buffer.concat([u32(0x46546c67, 2, 28 + json.length + bin.length), u32(json.length, 0x4e4f534a), json, u32(bin.length, 0x004e4942), bin]);
writeFileSync(new URL("../public/3d/gajah.glb", import.meta.url), out);
console.log("gajah.glb", (out.length / 1024).toFixed(0), "KB");
