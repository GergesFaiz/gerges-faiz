"use client";

import { useEffect, useRef } from "react";
import { canPlay, palette } from "@/lib/motion/field";
import { hasMotion } from "@/lib/prefs";
import { cloud, type ShapeName } from "@/lib/shapes";

/** A place where the points of the page gather into a shape. Without motion the shape is drawn here once and stays still. */
export function Shape({ name, className = "" }: { name: ShapeName; className?: string }) {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = box.current!;
    const canvas = el.querySelector("canvas")!;
    const draw = () => {
      const pen = canvas.getContext("2d")!;
      const [w, h] = [el.clientWidth, el.clientHeight];
      if (!w || document.documentElement.dataset.field === "on") return;
      const density = Math.min(devicePixelRatio, 2);
      canvas.width = w * density;
      canvas.height = h * density;
      const points = cloud(el.dataset.shape as ShapeName, 7000);
      const tones = palette().map(([r, g, b, a]) => `rgb(${r * 255} ${g * 255} ${b * 255} / ${a})`);
      const scale = Math.min(w, h) * 0.43 * density;
      const [cy, sy, cx, sx] = [Math.cos(-0.42), Math.sin(-0.42), Math.cos(0.2), Math.sin(0.2)];
      for (let i = 0; i < points.length; i += 4) {
        const [x, y, z] = [points[i], points[i + 1], points[i + 2]];
        const far = z * cy - x * sy;
        const near = 1 + (y * sx + far * cx) * 0.2;
        pen.fillStyle = tones[points[i + 3]];
        pen.fillRect(canvas.width / 2 + (x * cy + z * sy) * scale * near, canvas.height / 2 - (y * cx - far * sx) * scale * near, 1.3 * density, 1.3 * density);
      }
    };
    if (hasMotion() && canPlay()) return;
    draw();
    const watch = new MutationObserver(draw);
    watch.observe(el, { attributeFilter: ["data-shape"] });
    watch.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    const size = new ResizeObserver(draw);
    size.observe(el);
    return () => {
      watch.disconnect();
      size.disconnect();
    };
  }, []);
  return (
    <i ref={box} className={`shape ${className}`} data-shape={name} aria-hidden="true">
      <canvas />
    </i>
  );
}
