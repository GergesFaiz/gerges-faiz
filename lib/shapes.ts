import { nameCode } from "./barcode.ts";
import { COLS, F, G, ROWS } from "./mark.ts";

/** Things drawn with points. x goes right, y up and z towards the visitor; each one sits around the middle of a box from -1 to 1. */
export const tones = ["ink", "signal", "amber", "teal", "dim"] as const;
const [INK, SIGNAL, AMBER, TEAL, DIM] = [0, 1, 2, 3, 4];

type Rand = () => number;
type Vec = [number, number, number];
type Flat = [number, number];
/** `weight` is how much of the cloud the part takes, so long lines are not thinner than short ones. */
type Part = { weight: number; tone: number; at: (r: Rand) => Vec };

const TAU = Math.PI * 2;
const mix = (a: Vec, b: Vec, t: number): Vec => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const times = <T>(n: number, make: (i: number) => T) => Array.from({ length: n }, (_, i) => make(i));

// --- Tools ---
const line = (a: Vec, b: Vec, tone = INK, thick = 1): Part => ({ weight: Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) * thick, tone, at: (r) => mix(a, b, r()) });
const curve = (at: (t: number) => Vec, length: number, tone = INK, thick = 1): Part => ({ weight: length * thick, tone, at: (r) => at(r()) });
const path = (points: Vec[], tone = INK, closed = false, thick = 1) => points.slice(closed ? 0 : 1).map((p, i) => (closed ? line(p, points[(i + 1) % points.length], tone, thick) : line(points[i], p, tone, thick)));
const sheet = (from: Vec, u: Vec, v: Vec, tone = INK, fill = 6): Part => ({
  weight: Math.hypot(...u) * Math.hypot(...v) * fill,
  tone,
  at: (r) => {
    const [a, b] = [r(), r()];
    return [from[0] + u[0] * a + v[0] * b, from[1] + u[1] * a + v[1] * b, from[2] + u[2] * a + v[2] * b];
  },
});
/** A filled rectangle that faces the visitor, from its middle. */
const plate = (x: number, y: number, w: number, h: number, z = 0, tone = INK, fill = 6) => sheet([x - w / 2, y - h / 2, z], [w, 0, 0], [0, h, 0], tone, fill);
const frame = (x: number, y: number, w: number, h: number, z = 0, tone = INK) => path([[x - w / 2, y - h / 2, z], [x + w / 2, y - h / 2, z], [x + w / 2, y + h / 2, z], [x - w / 2, y + h / 2, z]], tone, true);
const box = (x: number, y: number, z: number, w: number, h: number, d: number, tone = INK, face = DIM): Part[] => {
  const [l, b, k] = [x - w / 2, y - h / 2, z - d / 2];
  return [
    ...frame(x, y, w, h, z + d / 2, tone),
    ...frame(x, y, w, h, z - d / 2, tone),
    ...[[l, b], [l + w, b], [l, b + h], [l + w, b + h]].map(([a, c]) => line([a, c, k], [a, c, k + d], tone)),
    plate(x, y, w, h, z + d / 2, face, 2.6),
    sheet([l, b + h, k], [w, 0, 0], [0, 0, d], face, 2.6),
    sheet([l + w, b, k], [0, h, 0], [0, 0, d], face, 2.6),
  ];
};
const ring = (x: number, y: number, z: number, r: number, tone = INK, plane: "front" | "floor" = "front", from = 0, to = TAU, thick = 1): Part =>
  curve((t) => {
    const a = from + (to - from) * t;
    return plane === "front" ? [x + Math.cos(a) * r, y + Math.sin(a) * r, z] : [x + Math.cos(a) * r, y, z + Math.sin(a) * r];
  }, Math.abs(to - from) * r, tone, thick);
const disc = (x: number, y: number, z: number, r: number, tone = INK, fill = 6): Part => ({
  weight: Math.PI * r * r * fill,
  tone,
  at: (rand) => {
    const [a, d] = [rand() * TAU, Math.sqrt(rand()) * r];
    return [x + Math.cos(a) * d, y + Math.sin(a) * d, z];
  },
});
const ball = (x: number, y: number, z: number, r: number, tone = INK, fill = 2): Part => ({
  weight: 4 * Math.PI * r * r * fill,
  tone,
  at: (rand) => {
    const [a, c] = [rand() * TAU, rand() * 2 - 1];
    const s = Math.sqrt(1 - c * c) * r;
    return [x + Math.cos(a) * s, y + c * r, z + Math.sin(a) * s];
  },
});
const cylinder = (x: number, z: number, bottom: number, top: number, r: number, tone = INK, floors = 3): Part[] => [
  ...times(floors + 1, (i) => ring(x, bottom + ((top - bottom) * i) / floors, z, r, tone, "floor", 0, TAU, 1.3)),
  { weight: TAU * r * (top - bottom) * 1.7, tone: DIM, at: (rand) => { const a = rand() * TAU; return [x + Math.cos(a) * r, bottom + (top - bottom) * rand(), z + Math.sin(a) * r]; } },
];
const inside = (points: Flat[], x: number, y: number) => points.reduce((odd, [ax, ay], i) => { const [bx, by] = points[(i + 1) % points.length]; return ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !odd : odd; }, false);
const solid = (points: Flat[], z = 0, tone = INK, fill = 6): Part => {
  const [xs, ys] = [points.map((p) => p[0]), points.map((p) => p[1])];
  const [x, y, w, h] = [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)];
  const area = Math.abs(points.reduce((sum, [ax, ay], i) => { const [bx, by] = points[(i + 1) % points.length]; return sum + ax * by - bx * ay; }, 0)) / 2;
  return {
    weight: area * fill,
    tone,
    at: (r) => {
      for (let i = 0; i < 40; i++) {
        const [px, py] = [x + r() * w, y + r() * h];
        if (inside(points, px, py)) return [px, py, z];
      }
      return [points[0][0], points[0][1], z];
    },
  };
};
const logo = (x: number, y: number, w: number, z = 0): Part[] => {
  const k = w / COLS;
  return [G, F].map((letter, i) => solid(letter.map(([a, b]): Flat => [x + (a - COLS / 2) * k, y + (b - ROWS / 2) * k]), z, i ? SIGNAL : INK, 14));
};
const code = (x: number, y: number, w: number, h: number, z = 0, fill = 6) => nameCode.bars.map(([start, width]) => plate(x - w / 2 + ((start + width / 2) / nameCode.size) * w, y, (width / nameCode.size) * w * 0.86, h, z, INK, fill));

// --- Shapes ---
const draw = {
  /** Fills the whole screen between the others. */
  dust: () => [INK, SIGNAL, TEAL, AMBER, DIM].map((tone, i): Part => ({ weight: [1, 0.35, 0.3, 0.25, 3][i], tone, at: (r) => [r() * 2 - 1, r() * 2 - 1, r() * 2 - 1] })),

  /** Belts of light around the portrait. */
  orbit: () => {
    const belt = (r: number, wide: number, tilt: number, tone: number, weight: number): Part => ({
      weight,
      tone,
      at: (rand) => {
        const a = rand() * TAU;
        const d = r + (rand() + rand() - 1) * wide;
        const [x, z] = [Math.cos(a) * d, Math.sin(a) * d];
        return [x * Math.cos(tilt) + z * 0.16, x * Math.sin(tilt) + z * 0.3 + (rand() - 0.5) * 0.02, z];
      },
    });
    return [belt(0.98, 0.012, 0.3, INK, 2.4), belt(0.86, 0.1, 0.3, DIM, 4.4), belt(0.92, 0.05, 0.3, SIGNAL, 1.6), belt(0.74, 0.012, -0.42, TEAL, 1.6), belt(0.7, 0.07, -0.42, DIM, 2.4), belt(0.52, 0.02, 0.86, AMBER, 1), ball(0.78, 0.46, 0.5, 0.045, SIGNAL, 26), ball(-0.7, 0.42, 0.2, 0.03, TEAL, 40)];
  },

  /** One upright line of points for each dark unit, so the bars keep their width. */
  barcode: () => [...nameCode.bars.flatMap(([start, width]) => times(width, (i): Part => ({ weight: 1, tone: INK, at: (r) => [((start + i + 0.26 + r() * 0.48) / nameCode.size) * 2 - 1, (r() - 0.5) * 0.86, 0] }))), line([-1.08, 0, 0.12], [1.08, 0, 0.12], SIGNAL, 7)],

  receipt: () => {
    const bend = (p: Part): Part => ({ ...p, at: (r) => { const [x, y, z] = p.at(r); return [x, y, z + Math.sin(y * 2.6 + 0.6) * 0.13]; } });
    const teeth = times(19, (i): Vec => [-0.54 + i * 0.06, i % 2 ? -0.94 : -1, 0]);
    const row = (y: number, w: number, price: number) => [plate(-0.44 + w / 2, y, w, 0.035, 0.01, INK, 9), plate(0.44 - price / 2, y, price, 0.035, 0.01, INK, 9)];
    return [...path([[-0.54, -1, 0], [-0.54, 1, 0], [0.54, 1, 0], [0.54, -1, 0]]), ...path(teeth), plate(0, 0.02, 1.08, 1.94, 0, DIM, 1.5), ...logo(0, 0.78, 0.36, 0.02), line([-0.44, 0.58, 0], [0.44, 0.58, 0], DIM, 2), ...row(0.44, 0.42, 0.14), ...row(0.31, 0.3, 0.18), ...row(0.18, 0.48, 0.12), ...row(0.05, 0.36, 0.16), line([-0.44, -0.06, 0], [0.44, -0.06, 0], DIM, 2), plate(-0.28, -0.21, 0.32, 0.09, 0.02, SIGNAL, 14), plate(0.28, -0.21, 0.32, 0.09, 0.02, SIGNAL, 14), ...code(0, -0.6, 0.84, 0.34, 0.02, 9)].map(bend);
  },

  boxes: () => {
    const carton = (x: number, y: number, z: number, s: number, tone = INK) => [...box(x, y, z, s, s * 0.8, s, tone), sheet([x - s * 0.09, y + s * 0.4, z - s / 2], [s * 0.18, 0, 0], [0, 0, s], AMBER, 9), plate(x, y + s * 0.26, s * 0.18, s * 0.28, z + s / 2 + 0.005, AMBER, 9), ...code(x + s * 0.24, y - s * 0.24, s * 0.34, s * 0.14, z + s / 2 + 0.01, 10)];
    return [...carton(-0.52, -0.62, 0, 0.84), ...carton(0.46, -0.65, 0.05, 0.76), ...carton(-0.12, 0.02, 0.02, 0.72), ...box(0.66, 0.6, 0.1, 0.42, 0.34, 0.42, SIGNAL, SIGNAL), ...times(3, (i) => line([0.32 - i * 0.05, 0.42 - i * 0.12, 0.1], [0.42 - i * 0.02, 0.5 - i * 0.12, 0.1], SIGNAL, 2))];
  },

  server: () => [
    ...[0.62, 0, -0.62].flatMap((y, i) => [
      ...box(0, y, 0, 1.6, 0.46, 1, INK),
      ...times(7, (k) => plate(-0.08 + k * 0.12, y, 0.045, 0.22, 0.51, INK, 9)),
      ...times(3, (k) => disc(-0.66 + k * 0.13, y, 0.52, 0.035, (k + i) % 3 === 0 ? SIGNAL : TEAL, 90)),
    ]),
    ...[-0.5, 0, 0.5].map((x) => line([x, 0.23, 0.2], [x, 0.39, 0.2], TEAL, 3)),
    ...[-0.5, 0, 0.5].map((x) => line([x, -0.39, 0.2], [x, -0.23, 0.2], TEAL, 3)),
  ],

  chart: () => {
    const tall = [0.5, 0.78, 0.62, 1.12, 1.62];
    const x = (i: number) => -0.8 + i * 0.4;
    return [...tall.flatMap((h, i) => box(x(i), -0.9 + h / 2, 0, 0.28, h, 0.28, i === 4 ? SIGNAL : INK, i === 4 ? SIGNAL : DIM)), line([-1.05, -0.9, 0.3], [1.05, -0.9, 0.3], INK, 1.6), ...path(tall.map((h, i): Vec => [x(i), -0.72 + h, 0.24]), TEAL, false, 2.4), ...tall.map((h, i) => ball(x(i), -0.72 + h, 0.24, 0.045, TEAL, 14))];
  },

  till: () => {
    const lean = (p: Part): Part => ({ ...p, at: (r) => { const [x, y, z] = p.at(r); return [x, y, z - (y - 0.3) * 0.28]; } });
    const screen = [...box(0, 0.4, 0, 1.5, 0.98, 0.07), ...times(12, (i) => frame(-0.58 + (i % 4) * 0.24, 0.7 - Math.floor(i / 4) * 0.27, 0.19, 0.21, 0.05, i === 5 ? SIGNAL : INK)).flat(), plate(-0.34, 0.43, 0.17, 0.19, 0.05, SIGNAL, 9), ...times(4, (i) => plate(0.52, 0.74 - i * 0.12, 0.34, 0.035, 0.05, INK, 9)), plate(0.52, 0.06, 0.36, 0.12, 0.05, TEAL, 14)];
    return [...screen.map(lean), ...box(0, -0.24, 0, 0.3, 0.34, 0.2), ...box(0, -0.62, 0.05, 1.7, 0.4, 1.1), frame(0, -0.62, 1.45, 0.24, 0.61, AMBER), plate(0, -0.62, 0.22, 0.05, 0.62, AMBER, 14), ...[-0.42].flatMap(() => [sheet([0.46, -0.42, 0.1], [0.3, 0, 0], [0.04, 0.34, 0.12], DIM, 5), ...path([[0.46, -0.42, 0.1], [0.5, -0.08, 0.22], [0.8, -0.08, 0.22], [0.76, -0.42, 0.1]], INK)])].flat();
  },

  factory: () => {
    const smoke = (x: number, y: number, tone: number): Part => ({ weight: 1.5, tone, at: (r) => { const t = r(); const wide = 0.05 + t * 0.2; return [x + t * 0.34 + (r() + r() - 1) * wide, y + t * 0.62 + (r() - 0.5) * 0.06, (r() + r() - 1) * wide]; } });
    const saw: Vec[] = [[-0.3, 0.1, 0.4], [-0.3, 0.44, 0.4], [0.13, 0.1, 0.4], [0.13, 0.44, 0.4], [0.56, 0.1, 0.4], [0.56, 0.44, 0.4], [1, 0.1, 0.4]];
    const back = saw.map(([x, y]): Vec => [x, y, -0.4]);
    return [...box(0, -0.42, 0, 2, 1.04, 0.8), ...path(saw), ...path(back), ...saw.map((p, i) => line(p, back[i], INK)), ...times(3, (i) => sheet([-0.3 + i * 0.43, 0.44, 0.4], [0.43, -0.34, 0], [0, 0, -0.8], DIM, 3)), ...cylinder(-0.78, 0, 0.1, 0.72, 0.1, INK, 4), ...cylinder(-0.48, 0, 0.1, 0.56, 0.085, INK, 3), smoke(-0.78, 0.74, AMBER), smoke(-0.48, 0.58, DIM), ...times(6, (i) => plate(-0.74 + i * 0.22, -0.2, 0.13, 0.17, 0.405, i % 3 === 1 ? AMBER : INK, i % 3 === 1 ? 16 : 7)), ...frame(0.68, -0.66, 0.4, 0.56, 0.41, SIGNAL), ...times(4, (i) => line([0.48, -0.5 - i * 0.11, 0.41], [0.88, -0.5 - i * 0.11, 0.41], SIGNAL))];
  },

  devices: () => {
    const phone = (x: number, y: number, z: number) => [...box(x, y, z, 0.5, 0.98, 0.07, TEAL), plate(x, y + 0.42, 0.14, 0.03, z + 0.05, TEAL, 14), ...times(3, (i) => plate(x, y + 0.24 - i * 0.2, 0.36, 0.13, z + 0.05, i === 1 ? SIGNAL : INK, 7)), plate(x, y - 0.38, 0.32, 0.08, z + 0.05, TEAL, 14)];
    return [...box(-0.18, 0.22, 0, 1.6, 1.02, 0.08), ...times(8, (i) => frame(-0.62 + (i % 4) * 0.28, 0.42 - Math.floor(i / 4) * 0.32, 0.22, 0.24, 0.05)).flat(), plate(-0.86, 0.22, 0.12, 0.82, 0.05, INK, 4), ...box(-0.18, -0.46, -0.05, 0.22, 0.34, 0.1), ...box(-0.18, -0.68, 0, 0.8, 0.06, 0.5), ...phone(0.68, -0.32, 0.4)];
  },

  /** Rows leave the old store and land in the new one. */
  migration: () => {
    const flow = (lift: number, tone: number): Part => ({ weight: 1.5, tone, at: (r) => { const t = r(); return [-0.52 + t * 1.04, 0.3 + Math.sin(t * Math.PI) * lift + (r() - 0.5) * 0.05, (r() - 0.5) * 0.24]; } });
    return [...cylinder(-0.66, 0, -0.7, 0.2, 0.32, INK, 3), ...cylinder(0.62, 0, -0.8, 0.42, 0.38, TEAL, 4), flow(0.36, SIGNAL), flow(0.5, AMBER), flow(0.24, SIGNAL), ...path([[0.3, 0.76, 0], [0.42, 0.52, 0], [0.18, 0.56, 0]], SIGNAL, false, 2)];
  },

  gears: () => {
    const wheel = (x: number, y: number, r: number, teeth: number, tone: number, turn: number) => {
      const edge = times(teeth * 4, (i): Flat => { const a = ((Math.floor(i / 4) + [0, 0.16, 0.42, 0.58][i % 4]) / teeth) * TAU + turn; const d = i % 4 === 1 || i % 4 === 2 ? r : r * 0.82; return [x + Math.cos(a) * d, y + Math.sin(a) * d]; });
      const at = (z: number) => edge.map(([a, b]): Vec => [a, b, z]);
      return [...path(at(0.12), tone, true, 1.4), ...path(at(-0.12), tone, true), ...edge.map(([a, b]) => line([a, b, 0.12], [a, b, -0.12], tone, 0.8)), ring(x, y, 0.12, r * 0.34, tone, "front", 0, TAU, 1.4), ring(x, y, -0.12, r * 0.34, tone), disc(x, y, 0.12, r * 0.8, DIM, 2.6)];
    };
    return [...wheel(-0.26, -0.14, 0.72, 12, INK, 0), ...wheel(0.64, 0.58, 0.38, 8, SIGNAL, 0.2), ...wheel(0.68, -0.5, 0.26, 7, TEAL, 0.1)];
  },

  compass: () => [ring(0, 0, 0.06, 0.96, INK, "front", 0, TAU, 1.8), ring(0, 0, -0.06, 0.96), ring(0, 0, 0.06, 0.82, DIM, "front", 0, TAU, 2), ...times(36, (i) => { const a = (i / 36) * TAU; const d = i % 9 === 0 ? 0.64 : 0.74; return line([Math.cos(a) * d, Math.sin(a) * d, 0.04], [Math.cos(a) * 0.81, Math.sin(a) * 0.81, 0.04], i % 9 === 0 ? AMBER : INK, i % 9 === 0 ? 3 : 1); }), solid([[-0.1, -0.06], [0.36, 0.5], [0.1, 0.06]], 0.14, SIGNAL, 24), solid([[-0.1, -0.06], [-0.36, -0.5], [0.1, 0.06]], 0.14, TEAL, 14), ball(0, 0, 0.16, 0.06, AMBER, 20)],

  clapper: () => {
    const stripes = (tilt: number, y: number) => times(5, (i) => { const at = (x: number, up: number): Flat => [-0.86 + (x + 0.86) * Math.cos(tilt) - up * Math.sin(tilt), y + (x + 0.86) * Math.sin(tilt) + up * Math.cos(tilt)]; const x = -0.82 + i * 0.36; return solid([at(x, 0), at(x + 0.17, 0), at(x + 0.27, 0.2), at(x + 0.1, 0.2)], 0.06, INK, 12); });
    return [...box(0, -0.3, 0, 1.72, 1.04, 0.1), ...stripes(0, 0.26), ...stripes(0.3, 0.52), ...path([[-0.86, 0.52, 0.06], [0.78, 1.03, 0.06]], INK), ...path([[-0.92, 0.71, 0.06], [0.72, 1.22, 0.06]], INK), solid([[-0.2, -0.58], [-0.2, -0.02], [0.3, -0.3]], 0.08, SIGNAL, 14), ring(0, -0.3, 0.08, 0.42, SIGNAL)].map((p) => ({ ...p, at: (r: Rand) => { const [x, y, z] = p.at(r); return [x, y - 0.16, z] as Vec; } }));
  },

  news: () => [...box(-0.08, 0, 0, 1.5, 1.86, 0.08), ...path([[0.67, 0.6, 0], [0.9, 0.6, 0], [0.9, -0.8, 0], [0.8, -0.93, 0], [0.67, -0.93, 0]]), plate(-0.08, 0.72, 1.26, 0.16, 0.05, INK, 14), line([-0.71, 0.56, 0.05], [0.55, 0.56, 0.05], SIGNAL, 5), ...frame(-0.4, 0.14, 0.62, 0.62, 0.05, AMBER), solid([[-0.68, -0.12], [-0.46, 0.2], [-0.32, 0.04], [-0.2, 0.18], [-0.12, -0.12]], 0.05, AMBER, 9), ...times(6, (i) => plate(0.25, 0.42 - i * 0.12, i === 5 ? 0.36 : 0.58, 0.035, 0.05, INK, 8)), ...times(4, (i) => plate(-0.4, -0.34 - i * 0.13, i === 3 ? 0.4 : 0.62, 0.035, 0.05, INK, 8)), ...times(4, (i) => plate(0.25, -0.34 - i * 0.13, i === 3 ? 0.3 : 0.58, 0.035, 0.05, INK, 8))],

  calendar: () => [...box(0, -0.08, 0, 1.7, 1.66, 0.14), plate(0, 0.56, 1.7, 0.36, 0.075, SIGNAL, 9), ...[-0.5, 0.5].flatMap((x) => [...box(x, 0.8, 0.02, 0.09, 0.34, 0.09, INK, INK)]), ...times(20, (i) => { const [x, y] = [-0.62 + (i % 5) * 0.31, 0.2 - Math.floor(i / 5) * 0.28]; return i === 12 ? [disc(x, y, 0.09, 0.12, TEAL, 24)] : [plate(x, y, 0.13, 0.13, 0.08, i % 5 > 3 ? DIM : INK, 7)]; }).flat()],

  bag: () => {
    const side: Flat[] = [[-0.68, 0.42], [0.68, 0.42], [0.8, -0.95], [-0.8, -0.95]];
    const at = (z: number) => side.map(([x, y]): Vec => [x, y, z]);
    const handle = (z: number) => curve((t) => [Math.cos(Math.PI * t) * 0.32, 0.42 + Math.sin(Math.PI * t) * 0.52, z], 1.3, SIGNAL, 2.6);
    return [...path(at(0.26), INK, true, 1.4), ...path(at(-0.26), INK, true), ...side.map(([x, y]) => line([x, y, 0.26], [x, y, -0.26])), solid(side, 0.26, DIM, 2.4), handle(0.26), handle(-0.26), curve((t) => [Math.cos(Math.PI * (1 + t)) * 0.3, -0.16 + Math.sin(Math.PI * (1 + t)) * 0.24, 0.28], 0.9, AMBER, 4)];
  },

  cart: () => {
    const top = (t: number, z: number): Vec => [-0.5 + t * 1.42, 0.34, z];
    const low = (t: number, z: number): Vec => [-0.34 + t * 1.06, -0.3, z];
    const wire = [0.34, -0.34].flatMap((z) => [line(top(0, z), top(1, z), INK, 1.6), line(low(0, z), low(1, z), INK, 1.6), ...times(8, (i) => line(top(i / 7, z), low(i / 7, z))), ...[0.33, 0.66].map((k) => line(mix(top(0, z), low(0, z), k), mix(top(1, z), low(1, z), k))), ...path([[-0.98, 0.62, z], [-0.68, 0.62, z], [-0.34, -0.3, z], [-0.42, -0.56, z], [0.78, -0.56, z]], SIGNAL, false, 2)]);
    return [...wire, line([-0.98, 0.62, -0.34], [-0.98, 0.62, 0.34], SIGNAL, 2.6), ...times(6, (i) => line(low(i / 5, 0.34), low(i / 5, -0.34))), ...[0.34, -0.34].flatMap((z) => [-0.2, 0.62].flatMap((x) => [ring(x, -0.74, z, 0.13, TEAL, "front", 0, TAU, 2.4), disc(x, -0.74, z, 0.05, TEAL, 30)])), ...box(0.06, 0.26, 0, 0.42, 0.5, 0.42, AMBER), ...box(0.54, 0.2, 0.02, 0.36, 0.38, 0.36, INK)];
  },

  checklist: () => [...box(0, -0.08, 0, 1.4, 1.8, 0.08), ...box(0, 0.84, 0.05, 0.5, 0.2, 0.12, SIGNAL, SIGNAL), ...times(4, (i) => { const y = 0.46 - i * 0.36; return [...frame(-0.45, y, 0.2, 0.2, 0.05, i < 3 ? TEAL : INK), ...(i < 3 ? path([[-0.51, y, 0.07], [-0.46, y - 0.06, 0.07], [-0.35, y + 0.1, 0.07]], TEAL, false, 4) : []), plate(0.14, y + 0.03, 0.66, 0.05, 0.05, i < 3 ? INK : DIM, 9), plate(0.02, y - 0.07, 0.42, 0.03, 0.05, DIM, 9)]; }).flat()],

  planet: () => {
    const belt = (from: number, to: number, tone: number, weight: number): Part => ({ weight, tone, at: (r) => { const [a, d] = [r() * TAU, from + (to - from) * r()]; const [x, z] = [Math.cos(a) * d, Math.sin(a) * d]; return [x, x * 0.32 + z * 0.12, z]; } });
    return [ball(0, 0, 0, 0.52, INK, 2.4), ...[-0.3, -0.08, 0.16, 0.34].map((y, i) => ring(0, y, 0, Math.sqrt(0.27 - y * y), i % 2 ? AMBER : SIGNAL, "floor", 0, TAU, 1.6)), belt(0.7, 0.82, AMBER, 3), belt(0.85, 0.98, SIGNAL, 2.4), belt(1, 1.03, DIM, 1.4), ball(-0.76, 0.6, 0.1, 0.09, TEAL, 12), ball(0.84, -0.44, 0.2, 0.05, INK, 16)];
  },

  fingerprint: () => {
    const ridge = (k: number): Part[] => {
      const [w, h] = [0.09 + k * 0.098, 0.12 + k * 0.105];
      const at = (t: number): Vec => {
        const a = (-0.28 + t * 1.56) * Math.PI;
        const down = Math.max(0, -Math.sin(a));
        return [Math.cos(a) * w * (1 - down * 0.12) + Math.sin(a * 3 + k) * 0.008, 0.08 + Math.sin(a) * h * (down ? 1.25 : 1) - k * 0.006, Math.cos(a) * 0.05 - (w * w) * 0.35];
      };
      const gap = 0.16 + ((k * 0.37) % 0.6);
      return [[0, gap], [gap + 0.035, 1]].map(([a, b]) => curve((t) => at(a + (b - a) * t), (b - a) * (w + h) * 2.4, k % 4 === 2 ? TEAL : INK, 2.6));
    };
    const low = (k: number) => { const s = 0.07 + k * 0.088; return curve((t) => [(t * 2 - 1) * s, -0.1 - k * 0.118 + Math.cos((t * 2 - 1) * 1.5) * (0.05 + k * 0.012), 0.02 - s * s * 0.3], s * 5, k % 3 === 1 ? TEAL : INK, 1.9); };
    return [...times(8, ridge).flat(), ...times(7, low), line([-0.9, 0.02, 0.2], [0.9, 0.02, 0.2], SIGNAL, 3)];
  },

  pyramids: () => {
    const pyramid = (x: number, z: number, s: number, h: number, tone: number): Part[] => {
      const base = -0.55;
      const at = (t: number, sx: number, sz: number): Vec => [x + sx * s * (1 - t), base + h * t, z + sz * s * (1 - t)];
      const layers = Math.round(h * 12);
      return [...[[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([a, b]) => line(at(0, a, b), at(1, a, b), tone, 1.8)), ...times(layers, (i) => [line(at(i / layers, -1, 1), at(i / layers, 1, 1), tone, 0.9), line(at(i / layers, 1, 1), at(i / layers, 1, -1), DIM, 1)]).flat()];
    };
    const dune = (y: number, z: number, high: number): Part => curve((t) => [-1.05 + t * 2.1, y + Math.sin(t * 7 + z * 4) * high, z], 2.1, DIM, 1.6);
    return [...pyramid(-0.12, 0, 0.56, 0.98, INK), ...pyramid(0.66, -0.3, 0.4, 0.7, AMBER), ...pyramid(-0.78, 0.2, 0.25, 0.42, INK), disc(0.42, 0.5, -0.8, 0.2, SIGNAL, 9), ring(0.42, 0.5, -0.8, 0.27, SIGNAL), ...times(5, (i) => dune(-0.62 - i * 0.07, 0.5 + i * 0.14, 0.018))];
  },

  wave: () => times(26, (i): Part => { const z = 1 - (i / 25) * 2; return curve((t) => [t * 2 - 1, Math.sin(t * 9 + z * 3) * 0.22 + Math.cos(t * 4 - z * 5) * 0.16 + z * 0.34, z], 2, i % 9 === 4 ? SIGNAL : i % 7 === 2 ? TEAL : DIM, 1); }),

  logo: () => logo(0, 0, 2),
} satisfies Record<string, () => Part[]>;

export type ShapeName = keyof typeof draw;
export const shapeNames = Object.keys(draw) as ShapeName[];
/** These take the whole box they are given. The others keep their proportions. */
export const stretched: ReadonlySet<string> = new Set<ShapeName>(["dust", "wave"]);

/** The same numbers every time, so a shape never changes between two visits. */
export function random(seed: number): Rand {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** `count` points of a shape as x, y, z and the number of the colour, in no order. */
export function cloud(name: ShapeName, count: number): Float32Array {
  const parts: Part[] = draw[name]();
  const r = random(name.length * 7919 + name.charCodeAt(0));
  const total = parts.reduce((sum, p) => sum + p.weight, 0);
  const order = Uint32Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const points = new Float32Array(count * 4);
  let part = 0;
  let passed = parts[0].weight;
  for (let i = 0; i < count; i++) {
    const place = ((i + r()) / count) * total;
    while (place > passed && part < parts.length - 1) passed += parts[++part].weight;
    points.set([...parts[part].at(r), parts[part].tone], order[i] * 4);
  }
  return points;
}
