"use client";

import Image from "next/image";
import { useState } from "react";
import { Line } from "@/components/Icon";
import { Shape } from "@/components/Shape";
import { Heading } from "@/components/Split";
import type { Content } from "@/lib/content";

export function More({ t, newTab }: { t: Content["more"]; newTab: string }) {
  const [open, setOpen] = useState(0);
  return (
    <section id="work" className="more wrap" aria-labelledby="more-title">
      <div className="more__head">
        <p className="eyebrow">{t.label}</p>
        <Heading id="more-title" className="title title--small" title={t.title} />
        <Shape name={t.list[open]?.shape ?? "logo"} />
      </div>
      <div>
        {t.list.map((b, i) => (
          <div key={b.title} className="answer" data-open={open === i ? "" : undefined}>
            <h3>
              <button type="button" aria-expanded={open === i} aria-controls={`build-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                {b.title}
                <small>{b.tag}</small>
                <span className="answer__sign">
                  <Line name="plus" />
                </span>
              </button>
            </h3>
            <div id={`build-${i}`} className="fold" inert={open !== i}>
              <div className="answer__body">
                <div>
                  <p>{b.body}</p>
                  {b.href && (
                    <a href={b.href} target="_blank" rel="noopener noreferrer" aria-label={`${t.view}: ${b.title}, ${newTab}`}>
                      {t.view}
                      <Line name="out" size={16} />
                    </a>
                  )}
                </div>
                {b.cover && <Image className="answer__cover" src={b.cover.src} width={b.cover.width} height={b.cover.height} alt={b.cover.alt} quality={85} sizes="(max-width: 900px) 100vw, 56vw" />}
                {b.shots && (
                  <div className="phones">
                    {b.shots.map((s) => (
                      <Image key={s.src} src={s.src} width={s.width} height={s.height} alt={s.alt} quality={88} sizes="286px" />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
