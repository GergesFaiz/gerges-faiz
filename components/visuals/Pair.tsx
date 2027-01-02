"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { Project } from "@/lib/content";

/** The project picture first, and a button to switch to the drawn panel in its place. */
export function Pair({ cover, children }: { cover: NonNullable<Project["cover"]>; children: ReactNode }) {
  const [panel, setPanel] = useState(false);
  return (
    <div className="gallery pair" data-shift>
      {panel ? (
        children
      ) : (
        <div className="project__shot gallery__stage">
          <Image src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} quality={88} sizes="(max-width: 900px) 100vw, 66vw" data-on />
        </div>
      )}
      <div className="gallery__names" role="group" aria-label={cover.label}>
        <button type="button" aria-pressed={!panel} onClick={() => setPanel(false)}>
          {cover.name}
        </button>
        <button type="button" aria-pressed={panel} onClick={() => setPanel(true)}>
          {cover.panel}
        </button>
      </div>
    </div>
  );
}
