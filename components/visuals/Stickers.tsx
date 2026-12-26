"use client";

import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { useEffect, useRef } from "react";
import { Bars } from "@/components/Bars";
import { Logo } from "@/components/Icon";
import { hasMotion } from "@/lib/prefs";

/** The bill on the sales screen of Fatorgi, line by line. */
const bill = [["Rice 1 kg × 2", "76.00"], ["Cola 1 L × 3", "66.00"], ["Milk 1 L", "44.00"], ["Chocolate × 4", "60.00"], ["Dish soap", "35.00"], ["Discount", "-10.00"]];

/** Things from the work, stuck around the portrait. They can be picked up and thrown. */
export function Stickers() {
  const root = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (!hasMotion()) return;
    gsap.registerPlugin(Draggable, InertiaPlugin);
    const made = Draggable.create(root.current!.querySelectorAll(".sticker__grab"), {
      type: "x,y",
      inertia: true,
      bounds: ".hero",
      edgeResistance: 0.7,
      dragResistance: 0.05,
      onPress() {
        gsap.to(this.target, { scale: 1.08, duration: 0.25 });
      },
      onRelease() {
        gsap.to(this.target, { scale: 1, duration: 0.5, ease: "back.out(3)" });
      },
    });
    return () => made.forEach((d) => d.kill());
  }, []);

  const things = [
    <div key="bill" className="slip">
      <b>FATORGI</b>
      {bill.map(([what, price]) => (
        <p key={what}>
          {what}
          <span>{price}</span>
        </p>
      ))}
      <p className="slip__total">
        TOTAL<span>271.00</span>
      </p>
      <Bars />
    </div>,
    <div key="ok" className="reply">
      <i />
      GET /api/v1/me/profile <b>200 OK</b>
    </div>,
    <div key="label" className="tag">
      <Bars />
      <small>GERGES FAIZ</small>
    </div>,
    <div key="offline" className="stamp">
      <svg viewBox="0 0 120 120">
        <path id="stamp-line" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1 -86 0" fill="none" />
        <text>
          <textPath href="#stamp-line" textLength="262">
            WORKS OFFLINE • WORKS OFFLINE •
          </textPath>
        </text>
      </svg>
      <svg className="stamp__sign" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M4 4l16 16M5 12.500a10 10 0 0 1 3.500-2.300M19 12.500a10 10 0 0 0-6-2.900M8.500 16a5 5 0 0 1 5.500-1M12 19.500h.01" />
      </svg>
    </div>,
    <div key="net" className="chip chip--net">
      <Logo name="dotnet" size={44} />
    </div>,
    <div key="flutter" className="chip">
      <Logo name="flutter" size={34} tinted />
    </div>,
  ];
  return (
    <ul className="stickers" ref={root} dir="ltr" aria-hidden="true">
      {things.map((thing, i) => (
        <li key={thing.key} className={`sticker sticker--${thing.key}`} style={{ "--i": i } as React.CSSProperties}>
          <div className="sticker__grab">
            <div className="sticker__face">{thing}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
