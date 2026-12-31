"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Point, Stroke } from "@/lib/three/inflate";
import type { ToyWorld } from "@/lib/three/toyWorld";
import { display } from "./fonts";
import { CRAYONS, SKETCHES, type Sketch } from "./sketches";

const W = 200;
const H = 170;

function sample(sketch: Sketch): Stroke[] {
  return sketch.strokes.map(({ d, color }) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    const len = path.getTotalLength();
    const n = Math.max(12, Math.round(len / 3));
    const points = Array.from({ length: n + 1 }, (_, i): Point => {
      const p = path.getPointAtLength((len * i) / n);
      return [p.x, p.y];
    });
    return { points, color };
  });
}

const toPath = (p: Point[]) =>
  p.length === 1
    ? `M${p[0][0]} ${p[0][1]} l0.01 0`
    : "M" + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");

export default function Playground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const padRef = useRef<SVGSVGElement>(null);
  const world = useRef<ToyWorld | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const live = useRef<Stroke | null>(null);
  const latest = useRef<Stroke[]>([]);

  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [current, setCurrent] = useState<Stroke | null>(null);
  const [sketch, setSketch] = useState<Sketch | null>(SKETCHES[0]);
  const [run, setRun] = useState(0);
  const [color, setColor] = useState(CRAYONS[0].color);
  const [no3d, setNo3d] = useState(false);

  const commit = useCallback((next: Stroke[], delay = 0) => {
    latest.current = next;
    setStrokes(next);
    clearTimeout(timer.current);
    if (delay) timer.current = setTimeout(() => world.current?.show(next), delay);
    else world.current?.show(next);
  }, []);

  const pick = useCallback((s: Sketch) => {
    setSketch(s);
    setRun((r) => r + 1);
    commit(sample(s), 950);
  }, [commit]);

  // Panggung 3D baru dimuat saat bagian ini hampir terlihat.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        import("@/lib/three/toyWorld")
          .then(({ startToy }) => {
            if (cancelled || !canvasRef.current) return;
            world.current = startToy(canvasRef.current);
          })
          .catch(() => setNo3d(true))
          .finally(() => {
            if (cancelled) return;
            // Kalau pengunjung sudah mulai menggambar, jangan ditimpa contoh.
            if (latest.current.length || live.current) world.current?.show(latest.current);
            else pick(SKETCHES[0]);
          });
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      clearTimeout(timer.current);
      world.current?.dispose();
      world.current = null;
    };
  }, [pick]);

  const at = (e: React.PointerEvent): Point => {
    const r = padRef.current!.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    const y = ((e.clientY - r.top) / r.height) * H;
    return [Math.min(W, Math.max(0, x)), Math.min(H, Math.max(0, y))];
  };

  const down = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0 || live.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (sketch) {
      setSketch(null);
      commit([]);
    }
    live.current = { points: [at(e)], color };
    setCurrent(live.current);
  };
  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    const s = live.current;
    if (!s) return;
    const p = at(e);
    const last = s.points[s.points.length - 1];
    if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 1.2) return;
    live.current = { ...s, points: [...s.points, p] };
    setCurrent(live.current);
  };
  const up = () => {
    const s = live.current;
    if (!s) return;
    live.current = null;
    setCurrent(null);
    commit([...latest.current, s]);
  };

  const own = !sketch;
  const shown = current ? [...strokes, current] : strokes;

  return (
    <section id="eksplorasi" ref={rootRef} className="scroll-mt-20 bg-white px-4 py-20 text-[#2b1a78] sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-10 flex flex-col gap-4 lg:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2 className={`${display.className} text-[clamp(2.4rem,5.6vw,5.25rem)] font-bold leading-none tracking-[-0.02em]`}>
            Coret di kertas,
            <br />
            lihat dia hidup.
          </h2>
          <p className="max-w-[38ch] text-lg leading-relaxed">
            Gambar apa saja di kertas ini. Garis yang ujungnya bertemu akan
            menggembung jadi mainan 3D.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-[32px] bg-[#d9cfff] sm:rounded-[44px] lg:grid-cols-2">
          <div className="p-3 sm:p-5 lg:pr-0">
            <div className="relative overflow-hidden rounded-[24px] bg-[#fffdf6] sm:rounded-[30px]">
              <svg
                ref={padRef}
                viewBox={`0 0 ${W} ${H}`}
                role="img"
                aria-label="Kertas gambar. Geser jari atau mouse untuk menggambar."
                onPointerDown={down}
                onPointerMove={move}
                onPointerUp={up}
                onPointerCancel={up}
                className="block w-full cursor-crosshair touch-none select-none"
              >
                <defs>
                  <pattern id="titik" width="10" height="10" patternUnits="userSpaceOnUse">
                    <circle cx="5" cy="5" r="0.55" fill="#d8cff5" />
                  </pattern>
                </defs>
                <rect width={W} height={H} fill="url(#titik)" />
                {shown.map((s, i) => (
                  <path
                    key={`${run}-${own ? "own" : "contoh"}-${i}`}
                    d={toPath(s.points)}
                    pathLength={own ? undefined : 1}
                    fill="none"
                    stroke={s.color === "#ffffff" ? "#b9a8f5" : s.color}
                    strokeWidth="4.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={own ? undefined : "landing-draw"}
                    style={own ? undefined : { animationDelay: `${i * 70}ms` }}
                  />
                ))}
              </svg>
              {own && !shown.length && (
                <p className="pointer-events-none absolute inset-0 grid place-items-center text-lg font-semibold text-[#6c47ff]">
                  Mulai menggambar di sini
                </p>
              )}
            </div>
          </div>

          <div className="relative min-h-[300px] sm:min-h-[420px]">
            <canvas
              ref={canvasRef}
              role="img"
              aria-label={own ? "Gambarmu dalam bentuk 3D" : `${sketch.name} dalam bentuk 3D`}
              className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
            />
            {no3d && (
              <p className="absolute inset-0 grid place-items-center px-8 text-center font-semibold">
                Perangkat ini belum bisa menampilkan 3D, tapi kertasnya tetap bisa dipakai.
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:mt-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              {CRAYONS.map((c) => (
                <button
                  key={c.color}
                  type="button"
                  aria-label={`Krayon ${c.name}`}
                  aria-pressed={color === c.color}
                  onClick={() => setColor(c.color)}
                  className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border-[3px] border-transparent transition-transform aria-pressed:scale-105 aria-pressed:border-[#2b1a78]"
                >
                  <span className="h-8 w-8 rounded-full" style={{ background: c.color }} />
                </button>
              ))}
              <div className="flex gap-2 sm:ml-auto">
                <button
                  type="button"
                  disabled={own && !strokes.length}
                  onClick={() => {
                    setSketch(null);
                    commit(own ? strokes.slice(0, -1) : []);
                  }}
                  className="h-11 cursor-pointer rounded-full bg-[#efeaff] px-5 text-sm font-semibold hover:bg-[#ddd3ff] disabled:cursor-default disabled:opacity-45"
                >
                  {own ? "Urungkan" : "Kertas kosong"}
                </button>
              </div>
            </div>
            <div>
              <p className="mb-3 font-semibold">Atau pilih contoh gambar:</p>
              <div className="flex flex-wrap gap-2">
                {SKETCHES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={sketch?.id === s.id}
                    onClick={() => pick(s)}
                    className="h-11 cursor-pointer rounded-full bg-[#efeaff] px-5 text-[15px] font-semibold transition-colors hover:bg-[#ddd3ff] aria-pressed:bg-[#2b1a78] aria-pressed:text-white"
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div aria-live="polite" className="min-h-[210px]">
            <h3 className={`${display.className} text-3xl font-bold leading-tight sm:text-4xl`}>
              {own ? "Ini karyamu!" : sketch.title}
            </h3>
            <p className="mt-3 max-w-[52ch] text-lg leading-relaxed">
              {own
                ? "Di aplikasi SKETCHOO, AI akan menebak gambarnya dan menulis cerita fabel khusus dari situ. Halaman ini cuma mengubahnya jadi 3D."
                : sketch.excerpt}
            </p>
            <p className="mt-4 text-lg font-semibold text-[#6c47ff]">
              {own ? "Geser mainannya untuk memutar." : `Pesan moral: ${sketch.moral}`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
