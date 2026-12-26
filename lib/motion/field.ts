import gsap from "gsap";
import { cloud, shapeNames, stretched, type ShapeName } from "../shapes";

/** One cloud of points for the whole page. It takes the shape of the `[data-shape]` box that is on screen, and drifts as dust when there is none. */

type Name = ShapeName | "name";
type Shape = { points: Float32Array; buffer: WebGLBuffer; wide: number; tall: number; fill: boolean };
type Goal = { name: Name; x: number; y: number; w: number; h: number; box: HTMLElement | null };

/** These read best from the front. */
const faces = new Set<Name>(["compass", "fingerprint", "news", "calendar", "checklist"]);

const STATE = 10; // place, speed and colour of a point
const BYTES = STATE * 4;

/** ink, signal, amber, teal, dim */
export const palettes = {
  dark: [[0.95, 0.945, 0.933, 0.95], [1, 0.353, 0.102, 1], [1, 0.71, 0.278, 1], [0.169, 0.831, 0.769, 1], [0.95, 0.945, 0.933, 0.26]],
  light: [[0.043, 0.043, 0.047, 0.92], [0.94, 0.27, 0.03, 1], [0.76, 0.45, 0.02, 1], [0.03, 0.55, 0.5, 1], [0.043, 0.043, 0.047, 0.24]],
};
export const palette = () => palettes[document.documentElement.dataset.theme === "light" ? "light" : "dark"];

let able: boolean | undefined;
/** Asked once: a browser keeps only a few drawing contexts. */
export function canPlay() {
  if (able === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    able = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return able;
}

const move = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPlace;
layout(location=1) in vec3 aSpeed;
layout(location=2) in vec4 aTint;
layout(location=3) in vec4 aGoal;
layout(location=4) in vec4 aSeed;
uniform float uStep, uTime, uSince, uShift, uFloat, uFade;
uniform vec2 uMiddle, uScale;
uniform mat3 uTurn;
uniform vec4 uHand;
uniform vec4 uBlast;
uniform vec4 uTones[5];
uniform vec3 uSpin[5];
uniform vec2 uLaser;
out vec3 vPlace;
out vec3 vSpeed;
out vec4 vTint;
void main() {
  int tone = int(aGoal.w + 0.5);
  vec3 shape = aGoal.xyz;
  // Parts of one tone can turn around their own middle, like the wheels of the gears.
  vec3 spin = uSpin[tone];
  vec2 arm = shape.xy - spin.xy;
  shape.xy = spin.xy + vec2(arm.x * cos(spin.z) - arm.y * sin(spin.z), arm.x * sin(spin.z) + arm.y * cos(spin.z));
  // The laser of a barcode goes up and down, and lights what it reads.
  float lit = uLaser.x * exp(-abs(shape.y - uLaser.y) * 11.0);
  if (tone == 1) shape.y += uLaser.x * uLaser.y;
  vec3 local = uTurn * shape;
  vec2 flat2 = vec2(local.x, -local.y) * (1.0 + local.z * 0.2);
  vec3 goal = vec3(uMiddle + flat2 * uScale, local.z);
  float beat = uTime * (0.5 + aSeed.x) + aSeed.y * 40.0;
  goal.xy += vec2(sin(beat), cos(beat * 0.83)) * uFloat;

  vec3 place = aPlace;
  place.y -= uShift;
  float pull = mix(38.0, 150.0, aSeed.x * aSeed.x);
  float go = smoothstep(aSeed.y * 0.2, aSeed.y * 0.2 + 0.18, uSince);
  vec3 way = goal - place;
  vec3 push = way * pull * go;
  push.xy += vec2(-way.y, way.x) * pull * 0.55 * (aSeed.z - 0.5) * go * smoothstep(4.0, 160.0, length(way.xy));

  vec2 off = place.xy - uHand.xy;
  float near = max(0.0, 1.0 - length(off) / uHand.z);
  push.xy += normalize(off + 0.001) * near * near * uHand.w;
  off = place.xy - uBlast.xy;
  float ring = (length(off) - uBlast.z) / 90.0;
  push.xy += normalize(off + 0.001) * exp(-ring * ring) * uBlast.w * (0.4 + aSeed.w);

  vec3 speed = (aSpeed + push * uStep) * exp(-uStep * 1.75 * sqrt(pull));
  vPlace = place + speed * uStep;
  vSpeed = speed;
  vec4 tint = mix(uTones[tone], uTones[1], min(1.0, lit * 1.3));
  tint.a *= uFade;
  vTint = mix(aTint, tint, 1.0 - exp(-uStep * (3.4 + lit * 14.0) * go));
}`;

const show = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPlace;
layout(location=1) in vec3 aSpeed;
layout(location=2) in vec4 aTint;
layout(location=4) in vec4 aSeed;
uniform vec2 uScreen;
uniform float uSize;
out vec4 vTint;
void main() {
  gl_Position = vec4(aPlace.x / uScreen.x * 2.0 - 1.0, 1.0 - aPlace.y / uScreen.y * 2.0, 0.0, 1.0);
  gl_PointSize = uSize * (0.75 + aSeed.w * 0.7) * (1.0 + aPlace.z * 0.32);
  vTint = aTint;
  vTint.a *= clamp(0.78 + aPlace.z * 0.4, 0.3, 1.0);
}`;

const paint = `#version 300 es
precision mediump float;
in vec4 vTint;
uniform float uGlow;
out vec4 color;
void main() { color = vec4(vTint.rgb * vTint.a, vTint.a * uGlow); }`;

function program(gl: WebGL2RenderingContext, vertex: string, fragment: string, outputs?: string[]) {
  const p = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(p, shader);
  }
  if (outputs) gl.transformFeedbackVaryings(p, outputs, gl.INTERLEAVED_ATTRIBS);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "The points could not start");
  return { p, at: (name: string) => gl.getUniformLocation(p, name) };
}

/** Words as points, taken from the letters of the page itself, so Arabic keeps its joins. */
function words(box: HTMLElement, count: number) {
  const text = box.dataset.text ?? "";
  const style = getComputedStyle(box);
  const canvas = document.createElement("canvas");
  const pen = canvas.getContext("2d", { willReadFrequently: true })!;
  const font = `${style.fontWeight} 200px ${style.fontFamily}`;
  pen.font = font;
  const w = (canvas.width = Math.ceil(pen.measureText(text).width) + 40);
  const h = (canvas.height = 320);
  pen.font = font;
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  pen.fillText(text, w / 2, h / 2);
  const pixels = pen.getImageData(0, 0, w, h).data;
  const inked: number[] = [];
  for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 128) inked.push((i - 3) / 4);
  const points = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const at = inked[Math.floor(Math.random() * inked.length)] ?? 0;
    const x = ((at % w) + Math.random()) / w;
    const odd = Math.random();
    points.set([x * 2 - 1, ((h / 2 - Math.floor(at / w) - Math.random()) / w) * 2, (Math.random() - 0.5) * 0.04, odd > 0.9 ? 1 : x < 0.24 + odd * 0.2 ? 2 : x > 0.76 - odd * 0.2 ? 3 : 0], i * 4);
  }
  return points;
}

export function field(): () => void {
  const page = document.documentElement;
  const canvas = document.createElement("canvas");
  canvas.className = "field";
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false, powerPreference: "high-performance" });
  if (!gl) return () => undefined;

  const small = innerWidth < 900;
  let count = small ? 6500 : navigator.hardwareConcurrency > 4 ? 16000 : 9000;
  let density = Math.min(devicePixelRatio, small ? 2 : 1.5);

  const mover = program(gl, move, "#version 300 es\nprecision mediump float;\nvoid main() {}", ["vPlace", "vSpeed", "vTint"]);
  const painter = program(gl, show, paint);
  const u = Object.fromEntries(["uStep", "uTime", "uSince", "uShift", "uFloat", "uFade", "uMiddle", "uScale", "uTurn", "uHand", "uBlast", "uTones", "uSpin", "uLaser"].map((n) => [n, mover.at(n)]));
  const v = { screen: painter.at("uScreen"), size: painter.at("uSize"), glow: painter.at("uGlow") };

  // --- Points ---
  const seeds = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, seeds);
  gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: count * 4 }, Math.random), gl.STATIC_DRAW);
  const start = new Float32Array(count * STATE);
  for (let i = 0; i < count; i++) start.set([Math.random() * innerWidth, Math.random() * innerHeight, Math.random() - 0.5], i * STATE);
  const sides = [0, 1].map(() => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, start, gl.DYNAMIC_COPY);
    const array = gl.createVertexArray();
    gl.bindVertexArray(array);
    [3, 3, 4].forEach((size, i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, size, gl.FLOAT, false, BYTES, [0, 12, 24][i]);
    });
    gl.bindBuffer(gl.ARRAY_BUFFER, seeds);
    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(4, 4, gl.FLOAT, false, 0, 0);
    const back = gl.createTransformFeedback();
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, back);
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, buffer);
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
    return { buffer, array, back };
  });

  // --- Shapes, made when they are first needed ---
  const made = new Map<Name, Shape>();
  const shape = (name: Name, box: HTMLElement | null) => {
    const known = made.get(name);
    if (known) return known;
    const points = name === "name" ? words(box!, count) : cloud(name, count);
    let [wide, tall] = [0.01, 0.01];
    for (let i = 0; i < points.length; i += 4) {
      wide = Math.max(wide, Math.abs(points[i]));
      tall = Math.max(tall, Math.abs(points[i + 1]));
    }
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
    const next = { points, buffer, wide, tall, fill: stretched.has(name) };
    made.set(name, next);
    return next;
  };

  // Made ahead, one in each quiet moment, so the page never waits for one while it scrolls.
  const later = [...shapeNames];
  const idle = window.requestIdleCallback ?? ((run: () => void) => setTimeout(run, 120));
  let gone = false;
  const ahead = () => {
    const next = later.shift();
    if (gone || !next) return;
    shape(next, null);
    idle(ahead);
  };

  // --- What the points should be now ---
  const boxes = [...document.querySelectorAll<HTMLElement>("[data-shape]")];
  let current: HTMLElement | null = null;
  const dust = (): Goal => ({ name: "dust", x: innerWidth / 2, y: innerHeight / 2, w: innerWidth * 1.1, h: innerHeight * 1.1, box: null });
  const goal = (): Goal => {
    if (page.dataset.intro === "play") return dust();
    let best = 0.12;
    let found: Goal | null = null;
    for (const box of boxes) {
      if (box.closest("[data-step]:not([data-on])")) continue;
      const r = box.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
      const seen = (Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / Math.min(r.height, innerHeight);
      const score = seen - Math.abs(r.top + r.height / 2 - innerHeight / 2) / innerHeight + (box === current ? 0.12 : 0);
      if (score <= best) continue;
      best = score;
      found = { name: box.dataset.shape as Name, x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, box };
    }
    current = found?.box ?? null;
    return found ?? dust();
  };

  // --- The pointer pushes, a press sends a wave ---
  const hand = { x: -999, y: -999, on: 0, dx: 0, dy: 0 };
  const blast = { x: 0, y: 0, age: 9, power: 0 };
  const point = (e: PointerEvent) => {
    hand.x = e.clientX;
    hand.y = e.clientY;
    hand.on = 1;
  };
  const leave = () => (hand.on = 0);
  const press = (e: PointerEvent) => Object.assign(blast, { x: e.clientX, y: e.clientY, age: 0, power: 15000 });
  const lift = (e: PointerEvent) => e.pointerType !== "mouse" && leave();
  addEventListener("pointermove", point, { passive: true });
  addEventListener("pointerdown", press, { passive: true });
  addEventListener("pointerup", lift, { passive: true });
  addEventListener("pointercancel", leave, { passive: true });
  page.addEventListener("pointerleave", leave);

  const fit = () => {
    canvas.width = Math.round(innerWidth * density);
    canvas.height = Math.round(innerHeight * density);
  };
  fit();
  addEventListener("resize", fit);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let side = 0;
  let was: Name | "" = "";
  let changed = 0;
  let intro = page.dataset.intro;
  let scroll = scrollY;
  let clock = 0;
  let slow = 0;
  let frames = 0;
  const turn = new Float32Array(9);
  const spin = new Float32Array(15);

  const frame = (time: number, elapsed: number) => {
    const step = Math.min(elapsed / 1000, 1 / 30);
    clock += step;

    // A computer that cannot keep up gets fewer points.
    if (elapsed < 200 && ++frames > 40) slow += (elapsed - slow) * 0.04;
    if (slow > 25 && count > 3500) {
      count = Math.round(count * 0.65);
      density = 1;
      fit();
      slow = 12;
      frames = 0;
    }

    const now = goal();
    const s = shape(now.name, now.box);
    if (now.name !== was) {
      was = now.name;
      changed = clock;
      for (const { array } of sides) {
        gl.bindVertexArray(array);
        gl.bindBuffer(gl.ARRAY_BUFFER, s.buffer);
        gl.enableVertexAttribArray(3);
        gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 0, 0);
      }
    }
    // The opening ends: the points leave from the barcode that was on screen.
    if (intro === "play" && page.dataset.intro !== "play") {
      const bars = document.querySelector(".intro__bars")?.getBoundingClientRect();
      if (bars) {
        const from = shape("barcode", null).points;
        const scale = bars.width / 2;
        const ink = palette();
        for (let i = 0; i < count; i++) {
          const tone = ink[from[i * 4 + 3]];
          start.set([bars.left + scale + from[i * 4] * scale, bars.top + bars.height / 2 - (from[i * 4 + 1] / 0.43) * (bars.height / 2), 0, 0, 0, 0, ...tone], i * STATE);
        }
        gl.bindBuffer(gl.ARRAY_BUFFER, sides[side].buffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, start);
        gl.bindBuffer(gl.ARRAY_BUFFER, null); // a buffer that is still held here cannot be written by the next step
        Object.assign(blast, { x: innerWidth / 2, y: innerHeight / 2, age: 0, power: 26000 });
        changed = clock + 0.12;
      }
    }
    intro = page.dataset.intro;

    const shift = scrollY - scroll;
    scroll = scrollY;
    hand.dx += (((hand.on ? hand.x / innerWidth : 0.5) - 0.5) * 2 - hand.dx) * (1 - Math.exp(-step * 4));
    hand.dy += (((hand.on ? hand.y / innerHeight : 0.5) - 0.5) * 2 - hand.dy) * (1 - Math.exp(-step * 4));
    blast.age += step;

    const flat = now.name === "name" || now.name === "logo" || s.fill;
    const yaw = now.name === "orbit" ? clock * 0.22 + hand.dx * 0.3 : now.name === "planet" ? clock * 0.3 : flat ? hand.dx * 0.05 : (faces.has(now.name) ? 0 : -0.42) + Math.sin(clock * 0.45) * 0.3 + hand.dx * 0.45;
    const tip = now.name === "orbit" ? 0.16 + hand.dy * 0.14 : flat ? hand.dy * 0.05 : 0.2 + hand.dy * 0.2;
    const [cy, sy, cx, sx] = [Math.cos(yaw), Math.sin(yaw), Math.cos(tip), Math.sin(tip)];
    turn.set([cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy]);
    const scale = s.fill ? [now.w / 2, now.h / 2] : Array(2).fill(Math.min(now.w / 2 / s.wide, now.h / 2 / s.tall) * (flat ? 1 : small ? 0.76 : 0.84)); // room to turn

    // --- Move ---
    gl.useProgram(mover.p);
    gl.uniform1f(u.uStep, step);
    gl.uniform1f(u.uTime, clock);
    gl.uniform1f(u.uSince, clock - changed);
    gl.uniform1f(u.uShift, now.box ? shift : shift * 0.35);
    gl.uniform1f(u.uFloat, now.name === "dust" ? 22 : now.name === "wave" ? 9 : 1.1);
    gl.uniform1f(u.uFade, now.name === "dust" ? (page.dataset.theme === "light" ? 0.2 : 0.3) : now.name === "wave" ? 0.8 : 1);
    gl.uniform2f(u.uMiddle, now.x, now.y);
    gl.uniform2f(u.uScale, scale[0], scale[1]);
    gl.uniformMatrix3fv(u.uTurn, false, turn);
    gl.uniform4f(u.uHand, hand.x, hand.y, small ? 90 : 130, hand.on * 15000);
    gl.uniform4f(u.uBlast, blast.x, blast.y, blast.age * 1300, blast.age < 2 ? blast.power * Math.exp(-blast.age * 2.4) : 0);
    gl.uniform4fv(u.uTones, palette().flat());
    spin.fill(0);
    if (now.name === "gears") spin.set([-0.26, -0.14, clock * 0.5, 0.64, 0.58, clock * -0.75, 0, 0, 0, 0.68, -0.5, clock * -0.857]);
    if (now.name === "compass") spin[5] = spin[11] = Math.sin(clock * 0.7) * 0.5 + Math.sin(clock * 1.9) * 0.16;
    gl.uniform3fv(u.uSpin, spin);
    gl.uniform2f(u.uLaser, now.name === "barcode" || now.name === "fingerprint" ? 1 : 0, Math.sin(clock * 1.5) * (now.name === "barcode" ? 0.4 : 0.62));
    gl.bindVertexArray(sides[side].array);
    gl.enable(gl.RASTERIZER_DISCARD);
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, sides[1 - side].back);
    gl.beginTransformFeedback(gl.POINTS);
    gl.drawArrays(gl.POINTS, 0, count);
    gl.endTransformFeedback();
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
    gl.disable(gl.RASTERIZER_DISCARD);
    side = 1 - side;

    // --- Paint ---
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(painter.p);
    gl.uniform2f(v.screen, innerWidth, innerHeight);
    gl.uniform1f(v.size, (small ? 1.35 : 1.6) * (now.name === "barcode" || now.name === "name" ? 1.3 : 1) * density);
    gl.uniform1f(v.glow, page.dataset.theme === "light" ? 1 : 0.55);
    gl.bindVertexArray(sides[side].array);
    gl.drawArrays(gl.POINTS, 0, count);
  };

  const stop = () => {
    gone = true;
    canvas.removeEventListener("webglcontextlost", stop);
    gsap.ticker.remove(tick);
    delete page.dataset.field;
    canvas.remove();
    removeEventListener("resize", fit);
    removeEventListener("pointermove", point);
    removeEventListener("pointerdown", press);
    removeEventListener("pointerup", lift);
    removeEventListener("pointercancel", leave);
    page.removeEventListener("pointerleave", leave);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
  const tick = (time: number, elapsed: number) => frame(time, elapsed);
  canvas.addEventListener("webglcontextlost", stop, { once: true });
  document.body.prepend(canvas);
  page.dataset.field = "on";
  gsap.ticker.add(tick);
  if (page.dataset.intro === "play") shape("barcode", null);
  setTimeout(ahead, 2600);
  return stop;
}
