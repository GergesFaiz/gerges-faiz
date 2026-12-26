import { COLS, F, G, ROWS, type Point } from "@/lib/mark";

const draw = (shape: Point[]) => "M" + shape.map(([x, y]) => `${x} ${ROWS - y}`).join("L") + "Z";
export const letters = { g: draw(G), f: draw(F) };
export const markBox = `0 0 ${COLS} ${ROWS}`;

/** GF: the first letter in the colour of the text, the second in orange. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={`mark ${className}`} viewBox={markBox} aria-hidden="true">
      <path d={letters.g} fill="currentColor" />
      <path d={letters.f} fill="var(--signal)" />
    </svg>
  );
}
