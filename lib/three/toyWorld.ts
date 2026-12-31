import * as THREE from "three";
import { inflate, type Stroke } from "./inflate";
import { createStage, disposeTree } from "./stage";

export interface ToyWorld {
  show: (strokes: Stroke[]) => void;
  dispose: () => void;
}

/** Panggung kecil untuk hasil coretan: bisa diputar dengan digeser. */
export function startToy(canvas: HTMLCanvasElement): ToyWorld {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const holder = new THREE.Group();
  let toy: THREE.Group | null = null;
  let pop = 1;
  let popV = 0;
  let yaw = 0;
  let yawV = 0;
  let drag: number | null = null;

  const pose = (t: number, dt: number) => {
    popV += ((1 - pop) * 170 - popV * 13) * dt;
    pop += popV * dt;
    if (drag === null) {
      yaw += yawV * dt;
      yawV *= Math.exp(-dt * 2.2);
      yaw *= Math.exp(-dt * 0.55);
    }
    holder.scale.setScalar(Math.max(0.01, pop));
    holder.rotation.set(0.1 + Math.sin(t * 0.8) * 0.05, yaw + Math.sin(t * 0.9) * 0.5, 0);
    holder.position.y = 0.12 + Math.sin(t * 1.6) * 0.08;
  };

  const stage = createStage(canvas, {
    height: 5.6,
    animate: !still,
    onFrame: pose,
    onResize: (v) => holder.parent?.scale.setScalar(Math.min(1, v.w / 4.6)),
  });
  const fit = new THREE.Group();
  fit.add(holder);
  fit.scale.setScalar(Math.min(1, stage.view.w / 4.6));
  stage.scene.add(fit);
  pose(0.6, 0);

  const down = (e: PointerEvent) => {
    drag = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (drag === null) return;
    const d = (e.clientX - drag) * 0.012;
    drag = e.clientX;
    yaw += d;
    yawV = d * 60;
    if (still) {
      pose(0.6, 0);
      stage.render();
    }
  };
  const up = () => {
    drag = null;
  };
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);

  return {
    show(strokes) {
      if (toy) {
        holder.remove(toy);
        disposeTree(toy);
      }
      toy = inflate(strokes);
      holder.add(toy);
      if (still) {
        stage.render();
      } else {
        pop = strokes.length ? 0.55 : 1;
        popV = 0;
      }
    },
    dispose() {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      stage.dispose();
    },
  };
}
