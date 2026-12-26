"use client";

import { useEffect, useRef } from "react";
import { keys } from "@/lib/prefs";
import { Bars } from "./Bars";

const LATEST = 2600; // ms, in case the browser never says that the laser is done
const OPEN = 1100;

/** A barcode is read by a laser. Then the dark sheet splits, and the bars turn into the points that fill the page. */
export function Intro() {
  const laser = useRef<HTMLElement>(null);
  useEffect(() => {
    const page = document.documentElement;
    if (page.dataset.intro !== "play") return;
    let end: ReturnType<typeof setTimeout> | undefined;
    let gone = false;
    const open = () => {
      if (gone || end) return;
      page.dataset.intro = "open";
      try {
        sessionStorage.setItem(keys.intro, "1");
      } catch {}
      end = setTimeout(() => delete page.dataset.intro, OPEN);
    };
    // The laser starts with the first paint, which is late on a slow connection, so wait for the laser itself.
    const late = setTimeout(open, LATEST);
    Promise.all(laser.current!.getAnimations().map((a) => a.finished)).then(open, () => undefined);
    return () => {
      gone = true;
      clearTimeout(late);
      clearTimeout(end);
    };
  }, []);

  return (
    <div className="intro" aria-hidden="true">
      <i className="intro__half" />
      <i className="intro__half" />
      <div className="intro__code" dir="ltr">
        <Bars className="intro__bars" />
        <Bars className="intro__read" />
        <i ref={laser} className="intro__laser" />
        <p>
          {[..."GERGES FAIZ"].map((c, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties}>
              {c}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
