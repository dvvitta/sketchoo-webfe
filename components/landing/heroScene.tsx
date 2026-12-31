"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Kanvas 3D hero. three.js dimuat setelah halaman tampil; gambar diam jadi cadangannya. */
export default function HeroScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    import("@/lib/three/heroWorld")
      .then(({ startHero }) => (ref.current && !cancelled ? startHero(ref.current) : undefined))
      .then((dispose) => {
        if (!dispose) return;
        if (cancelled) return dispose();
        stop = dispose;
        setReady(true);
      })
      .catch((e) => console.warn("Adegan 3D tidak bisa dimuat, memakai gambar diam.", e));
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <Image
        src="/3d/gajah.webp"
        alt=""
        width={900}
        height={850}
        preload
        className={`absolute bottom-3 left-1/2 w-[min(78vw,320px)] -translate-x-1/2 transition-opacity duration-300 lg:bottom-auto lg:left-[74%] lg:top-1/2 lg:w-[42vw] lg:max-w-[640px] lg:-translate-y-[42%] ${ready ? "opacity-0" : "opacity-100"}`}
      />
      <canvas ref={ref} className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}
