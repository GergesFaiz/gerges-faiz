"use client";

import Image from "next/image";
import { useState } from "react";
import type { Screen } from "@/lib/content";

/** A few screens of one app: the buttons say which one is on top. */
export function Screens({ label, list }: { label: string; list: Screen[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="gallery" data-shift>
      <div className="project__shot gallery__stage">
        {list.map((s, i) => (
          <Image key={s.src} src={s.src} width={s.width} height={s.height} alt={s.alt} quality={88} sizes="(max-width: 900px) 100vw, 66vw" data-on={i === on || undefined} aria-hidden={i !== on} />
        ))}
      </div>
      <div className="gallery__names" role="group" aria-label={label}>
        {list.map((s, i) => (
          <button key={s.src} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}
