import gsap from "gsap";

const things = "a, button, input, textarea, .sticker__grab";

/** The frame of a barcode scanner. It follows the pointer and closes around whatever can be pressed. */
export function finder(): () => void {
  if (!matchMedia("(pointer: fine)").matches) return () => undefined;
  const frame = document.createElement("div");
  frame.className = "finder";
  frame.setAttribute("aria-hidden", "true");
  frame.append(...Array.from({ length: 4 }, () => document.createElement("i")));
  const corners = [...frame.children] as HTMLElement[];
  document.body.append(frame);

  const mouse = { x: 0, y: 0, down: false };
  const at = { x: innerWidth / 2, y: innerHeight / 2, w: 90, h: 90 };
  let held: Element | null = null;
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (!frame.dataset.on) Object.assign(at, { x: e.clientX, y: e.clientY });
    frame.dataset.on = "true";
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    const next = (e.target as Element).closest?.(things) ?? null;
    if (next === held) return;
    held = next;
    frame.toggleAttribute("data-held", !!held);
  };
  const hide = () => delete frame.dataset.on;
  const press = () => (mouse.down = true);
  const release = () => (mouse.down = false);
  addEventListener("pointermove", move, { passive: true });
  addEventListener("pointerdown", press, { passive: true });
  addEventListener("pointerup", release, { passive: true });
  document.documentElement.addEventListener("pointerleave", hide);

  const tick = (_: number, elapsed: number) => {
    if (!frame.dataset.on) return;
    let to = { x: mouse.x, y: mouse.y, w: 34, h: 34 };
    if (held?.isConnected) {
      const r = held.getBoundingClientRect();
      const lean = 0.08;
      to = { x: r.left + r.width / 2 + (mouse.x - r.left - r.width / 2) * lean, y: r.top + r.height / 2 + (mouse.y - r.top - r.height / 2) * lean, w: r.width + 14, h: r.height + 12 };
    }
    if (mouse.down) {
      to.w -= 10;
      to.h -= 10;
    }
    const k = 1 - Math.exp((-elapsed / 1000) * 17);
    at.x += (to.x - at.x) * k;
    at.y += (to.y - at.y) * k;
    at.w += (to.w - at.w) * k;
    at.h += (to.h - at.h) * k;
    corners.forEach((c, i) => (c.style.transform = `translate(${at.x + (i % 2 ? 0.5 : -0.5) * at.w}px, ${at.y + (i > 1 ? 0.5 : -0.5) * at.h}px)`));
  };
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    frame.remove();
    removeEventListener("pointermove", move);
    removeEventListener("pointerdown", press);
    removeEventListener("pointerup", release);
    document.documentElement.removeEventListener("pointerleave", hide);
  };
}
