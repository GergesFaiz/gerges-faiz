"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Line } from "@/components/Icon";
import { Mark } from "@/components/Mark";
import { Shape } from "@/components/Shape";
import { Heading } from "@/components/Split";
import type { Content } from "@/lib/content";
import { hasMotion } from "@/lib/prefs";

/** On a computer, a card with the details of the row follows the pointer. A course with a certificate shows that instead, and a press opens it in full. */
export function Learning({ t, close }: { t: Content["learning"]; close: string }) {
  const full = useRef<HTMLDialogElement>(null);
  const [seen, setSeen] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const [row, setRow] = useState(0);
  const [on, setOn] = useState(false);
  const move = useRef<((e: React.PointerEvent, jump?: boolean) => void) | null>(null);

  useEffect(() => {
    const el = card.current!;
    const time = hasMotion() ? 0.6 : 0;
    const x = gsap.quickTo(el, "x", { duration: time, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: time, ease: "power3" });
    const turn = gsap.quickTo(el, "rotation", { duration: time * 1.4, ease: "power3" });
    let last = 0;
    move.current = (e, jump) => {
      if (jump) {
        last = e.clientX;
        x(e.clientX, e.clientX);
        y(e.clientY, e.clientY);
        return;
      }
      x(e.clientX);
      y(e.clientY);
      if (time) turn(gsap.utils.clamp(-9, 9, (e.clientX - last) * 0.7 - 3));
      last = e.clientX;
    };
    return () => gsap.killTweensOf(el);
  }, []);

  const course = t.list[row];
  const shown = t.list[seen];
  return (
    <section id="learning" className="learning wrap" aria-labelledby="learning-title">
      <header className="learning__head">
        <div>
          <p className="eyebrow">{t.label}</p>
          <Heading id="learning-title" className="title" title={t.title} />
        </div>
        <Shape name="fingerprint" />
      </header>
      <ol className="courses" onPointerMove={(e) => e.pointerType === "mouse" && move.current?.(e)} onPointerLeave={() => setOn(false)}>
        {t.list.map((c, i) => (
          <li
            key={c.title}
            className="course"
            onPointerEnter={(e) => {
              if (e.pointerType !== "mouse") return;
              if (!on) move.current?.(e, true);
              setRow(i);
              setOn(true);
            }}
          >
            <span className="course__number">{String(i + 1).padStart(2, "0")}</span>
            <h3>{c.title}</h3>
            <div className="course__about">
              <p>{c.from}</p>
              <p className="course__note">{c.note}</p>
              {c.image && (
                <button
                  type="button"
                  aria-label={`${t.view}: ${c.title}, ${c.from}`}
                  onClick={() => {
                    setSeen(i);
                    setOn(false);
                    full.current!.showModal();
                  }}
                >
                  {t.view}
                  <Line name="out" size={15} />
                </button>
              )}
            </div>
            <time>{c.when}</time>
          </li>
        ))}
      </ol>
      <div className="float" ref={card} data-on={on ? "" : undefined} aria-hidden="true">
        <div className="float__card" key={row}>
          {course.image ? (
            <Image src={course.image.src} width={course.image.width} height={course.image.height} alt="" sizes="330px" />
          ) : (
            <>
              <Mark />
              <strong>{course.note}</strong>
              <small>
                {course.from}
                <span>{course.when}</span>
              </small>
            </>
          )}
        </div>
      </div>
      <dialog className="certificate" ref={full} aria-label={`${shown.title}, ${shown.from}`} data-lenis-prevent onClick={(e) => e.target === e.currentTarget && full.current!.close()}>
        <button type="button" className="nav__icon" aria-label={close} onClick={() => full.current!.close()}>
          <Line name="close" />
        </button>
        {shown.image && <Image src={shown.image.src} width={shown.image.width} height={shown.image.height} alt={`${shown.title}, ${shown.from}. ${shown.note}`} quality={88} sizes="(max-width: 900px) 94vw, 815px" />}
      </dialog>
    </section>
  );
}
