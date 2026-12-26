"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { keys } from "@/lib/prefs";
import { letters, markBox } from "./Mark";

const DRAWN = 1950; // ms from the start of the page until the letters are drawn and filled (hero.css)

/** GF is drawn, filled, and flies to its place in the bar while the dark sheet splits along a slant. */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = document.documentElement;
    if (page.dataset.intro !== "play") return;
    const mark = root.current!.querySelector<SVGSVGElement>(".intro__mark")!;
    const target = document.querySelector(".nav__brand .mark")!;
    let tween: gsap.core.Tween | undefined;
    const timer = setTimeout(
      () => {
        const from = mark.getBoundingClientRect();
        const to = target.getBoundingClientRect();
        page.dataset.intro = "open";
        try {
          sessionStorage.setItem(keys.intro, "1");
        } catch {}
        tween = gsap.to(mark, {
          x: to.left + to.width / 2 - (from.left + from.width / 2),
          y: to.top + to.height / 2 - (from.top + from.height / 2),
          scale: to.width / from.width,
          duration: 0.95,
          ease: "power3.inOut",
          onComplete: () => delete page.dataset.intro,
        });
      },
      Math.max(0, DRAWN - performance.now()),
    );
    return () => {
      clearTimeout(timer);
      tween?.kill();
    };
  }, []);

  return (
    <div className="intro" ref={root} aria-hidden="true">
      <i className="intro__half" />
      <i className="intro__half" />
      <svg className="intro__mark" viewBox={markBox}>
        {[letters.g, letters.f].map((d, i) => (
          <g key={d} style={{ "--i": i, color: i ? "var(--signal)" : "var(--ink)" } as React.CSSProperties}>
            <path className="intro__fill" d={d} />
            <path className="intro__line" d={d} pathLength={1} />
          </g>
        ))}
      </svg>
    </div>
  );
}
