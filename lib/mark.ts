/** The GF letters on a 38 by 18 grid. Every edge is straight or at 45 degrees, so each grid cell is either a full block or a half one. y points up. */
export type Point = [number, number];

export const G: Point[] = [[4, 0], [0, 4], [0, 14], [4, 18], [20, 18], [16, 14], [6, 14], [4, 12], [4, 6], [6, 4], [16, 4], [16, 7], [13, 7], [9, 11], [20, 11], [20, 4], [16, 0]];
export const F: Point[] = [[23, 0], [23, 18], [38, 18], [34, 14], [27, 14], [27, 11], [35, 11], [31, 7], [27, 7], [27, 0]];
export const COLS = 38;
export const ROWS = 18;

export const markPath = [G, F].map((shape) => "M" + shape.map(([x, y]) => `${x} ${ROWS - y}`).join("L") + "Z").join("");
