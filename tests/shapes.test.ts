import assert from "node:assert/strict";
import { test } from "node:test";
import { barcode, nameCode } from "../lib/barcode.ts";
import { cloud, shapeNames, stretched, tones } from "../lib/shapes.ts";

/** Widths of the bars and the gaps between them, from left to right. */
const widths = ({ bars }: ReturnType<typeof barcode>) => bars.flatMap(([start, width], i) => (bars[i + 1] ? [width, bars[i + 1][0] - start - width] : [width]));

test("the barcode has a full pattern for each letter", () => {
  const all = widths(nameCode);
  const letters = "GERGES FAIZ".length + 2; // the start sign and the check digit
  assert.equal(all.length, letters * 6 + 7);
  assert.equal(nameCode.size, letters * 11 + 13);
  for (let i = 0; i < letters; i++) assert.equal(all.slice(i * 6, i * 6 + 6).reduce((a, b) => a + b), 11, `letter ${i}`);
  assert.deepEqual(all.slice(-7), [2, 3, 3, 1, 1, 1, 2], "stop sign");
  assert.deepEqual(all.slice(0, 6), [2, 1, 1, 2, 1, 4], "start sign of Code 128 B");
});

test("the check digit follows the text", () => {
  // Code 128 B, "A": (104 + 1 × 33) mod 103 = 34, drawn as 1 3 1 1 2 3.
  assert.deepEqual(widths(barcode("A")).slice(12, 18), [1, 3, 1, 1, 2, 3]);
});

for (const name of shapeNames)
  test(`the points of "${name}" stay in their box`, () => {
    const points = cloud(name, 3000);
    assert.equal(points.length, 3000 * 4);
    const limit = stretched.has(name) ? 1.2 : 1.5;
    for (let i = 0; i < points.length; i += 4) {
      for (const v of points.subarray(i, i + 3)) assert.ok(Number.isFinite(v) && Math.abs(v) <= limit, `${name}: ${v}`);
      assert.ok(tones[points[i + 3]], `${name}: tone ${points[i + 3]}`);
    }
    assert.deepEqual(cloud(name, 3000), points, "the same every time");
  });
