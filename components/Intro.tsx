"use client";

import { useEffect } from "react";
import { keys } from "@/lib/prefs";
import { Bars } from "./Bars";

const READ = 1750; // ms from the start of the page until the laser has read the barcode (play.css)
const OPEN = 1100;

/** A barcode is read by a laser. Then the dark sheet splits, and the bars turn into the points that fill the page. */
export function Intro() {
  useEffect(() => {
    const page = document.documentElement;
    if (page.dataset.intro !== "play") return;
    let end: ReturnType<typeof setTimeout>;
    const read = setTimeout(
      () => {
        page.dataset.intro = "open";
        try {
          sessionStorage.setItem(keys.intro, "1");
        } catch {}
        end = setTimeout(() => delete page.dataset.intro, OPEN);
      },
      Math.max(0, READ - performance.now()),
    );
    return () => {
      clearTimeout(read);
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
        <i className="intro__laser" />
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
