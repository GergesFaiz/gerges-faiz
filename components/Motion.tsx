"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";
import { hasMotion } from "@/lib/prefs";

/** Everything that moves with the scroll or the pointer. The page is complete without it. */
export function Motion() {
  useEffect(() => {
    window.gfReady = true;
    const stops = [reveal(), activeRow()];
    if (hasMotion()) stops.push(glow(), scrolling());
    return () => stops.forEach((stop) => stop());
  }, []);
  return null;
}

/** Marks headings when they come into view, once. */
function reveal() {
  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (e.target as HTMLElement).dataset.in = "";
        seen.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -8%" },
  );
  document.querySelectorAll("[data-split], [data-row], .log li, .notes > div").forEach((el) => seen.observe(el));
  return () => seen.disconnect();
}

/** The service under the pointer is lit. Without one, it is the row in the middle of the screen. */
function activeRow() {
  const rows = [...document.querySelectorAll<HTMLElement>("[data-row]")];
  const light = (row: Element) => rows.forEach((r) => r.toggleAttribute("data-active", r === row));
  const middle = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && light(e.target)), { rootMargin: "-50% 0px -49%" });
  const enter = (e: PointerEvent) => e.pointerType === "mouse" && light(e.currentTarget as Element);
  rows.forEach((r) => {
    middle.observe(r);
    r.addEventListener("pointerenter", enter);
  });
  return () => {
    middle.disconnect();
    rows.forEach((r) => r.removeEventListener("pointerenter", enter));
  };
}

/** Cards hold a light that follows the pointer. */
function glow() {
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const card = (e.target as Element).closest<HTMLElement>("[data-glow]");
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - box.left}px`);
    card.style.setProperty("--my", `${e.clientY - box.top}px`);
  };
  addEventListener("pointermove", move, { passive: true });
  return () => removeEventListener("pointermove", move);
}

function scrolling() {
  gsap.registerPlugin(ScrollTrigger);
  const flow = document.documentElement.dir === "rtl" ? -1 : 1;

  const lenis = matchMedia("(pointer: fine)").matches ? new Lenis({ lerp: 0.11, anchors: { offset: 0 } }) : null;
  const tick = (time: number) => lenis?.raf(time * 1000);
  lenis?.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);

  const media = gsap.matchMedia();
  media.add({ wide: "(min-width: 901px)", narrow: "(max-width: 900px)" }, (context) => {
    const wide = context.conditions!.wide;

    // --- Hero: the name parts around the portrait as the page leaves ---
    const leave = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
    const [first, last] = gsap.utils.toArray<HTMLElement>(".hero__word");
    gsap.to(first, { xPercent: -16 * flow, opacity: 0.25, ease: "none", scrollTrigger: leave });
    gsap.to(last, { xPercent: 16 * flow, opacity: 0.25, ease: "none", scrollTrigger: leave });
    gsap.to(".hero__person", { yPercent: wide ? 9 : 5, ease: "none", scrollTrigger: leave });
    gsap.to(".hero__ring", { scale: 1.18, ease: "none", scrollTrigger: leave });

    // --- Projects: a card steps back while the next one covers it ---
    if (wide) {
      const cards = gsap.utils.toArray<HTMLElement>(".deck > li");
      cards.slice(0, -1).forEach((card, i) => {
        const covered = { trigger: cards[i + 1], start: "top bottom", end: "top 100px", scrub: true };
        gsap.to(card.querySelector(".project"), { scale: 0.94, ease: "none", scrollTrigger: covered });
        gsap.to(card.querySelector(".project__shade"), { opacity: 0.62, ease: "none", scrollTrigger: covered });
      });
      gsap.utils.toArray<HTMLElement>("[data-shift]").forEach((el) => {
        gsap.fromTo(el, { x: 70 * flow }, { x: 0, ease: "none", scrollTrigger: { trigger: el.closest("li"), start: "top bottom", end: "top 20%", scrub: true } });
      });
    }

    // --- Band ---
    gsap.utils.toArray<HTMLElement>("[data-band]").forEach((row) => {
      const [from, to] = Number(row.dataset.band) < 0 ? [0, -22] : [-24, -2];
      gsap.fromTo(row, { xPercent: from * flow }, { xPercent: to * flow, ease: "none", scrollTrigger: { trigger: ".band", start: "top bottom", end: "bottom top", scrub: 0.4 } });
    });

    // --- Journey: the two panels pass each other at their own pace ---
    if (wide)
      gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((panel) => {
        const by = Number(panel.dataset.depth) * innerHeight;
        gsap.fromTo(panel, { y: by }, { y: -by, ease: "none", scrollTrigger: { trigger: ".journey", start: "top bottom", end: "bottom top", scrub: 0.5 } });
      });

    // --- Open: the letters climb one after the other ---
    gsap.from(".open__letter > span", { yPercent: 105, stagger: 0.09, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ".open__word", start: "top 82%" } });

    // --- Footer name ---
    gsap.from(".footer__mark", { yPercent: 38, ease: "none", scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true } });
  });

  // --- Hero follows the pointer a little ---
  const hero = document.querySelector<HTMLElement>(".hero")!;
  const pull = [
    { el: ".hero__figure", by: 10 },
    { el: ".hero__name", by: -14 },
    { el: ".hero__light", by: 46 },
  ].map(({ el, by }) => ({ by, x: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3" }), y: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3" }) }));
  const follow = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const dx = e.clientX / innerWidth - 0.5;
    const dy = e.clientY / innerHeight - 0.5;
    pull.forEach((p) => {
      p.x(dx * p.by);
      p.y(dy * p.by * 0.6);
    });
  };
  hero.addEventListener("pointermove", follow, { passive: true });

  // Fonts change the height of the page after the first measure.
  document.fonts.ready.then(() => ScrollTrigger.refresh());

  return () => {
    hero.removeEventListener("pointermove", follow);
    media.revert();
    gsap.ticker.remove(tick);
    lenis?.destroy();
  };
}
