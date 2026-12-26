"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { hasMotion } from "@/lib/prefs";

const GLYPHS = " .:-~=+;<{/01#%@";

const vertex = `#version 300 es
in vec2 aCorner;
out vec2 vAt;
void main() { vAt = vec2(aCorner.x, 1.0 - aCorner.y); gl_Position = vec4(aCorner * 2.0 - 1.0, 0.0, 1.0); }`;

/** The photo is never changed: this layer only draws letters of code over the part that is being read. */
const fragment = `#version 300 es
precision highp float;
in vec2 vAt;
uniform sampler2D uPhoto, uGlyphs;
uniform vec2 uSize, uCell, uLens;
uniform float uRadius, uLine, uBand, uTime, uLight;
uniform vec3 uInk, uBack;
out vec4 color;
float dice(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec2 cell = floor(vAt * uSize / uCell);
  vec2 middle = (cell + 0.5) * uCell;
  float rough = dice(cell) - 0.5;
  float lens = step(distance(middle, uLens) + rough * 34.0, uRadius);
  float under = step(uLine, middle.y / uSize.y + rough * 0.03);
  float band = step(abs(middle.y / uSize.y - uBand) + rough * 0.03, 0.055);
  float on = max(max(lens, under), band);
  vec4 photo = texture(uPhoto, middle / uSize);
  float own = smoothstep(0.35, 0.65, texture(uPhoto, vAt).a);
  float light = pow(dot(photo.rgb, vec3(0.3, 0.59, 0.11)), 0.75);
  float shade = mix(light, 1.0 - light * 0.85, uLight);
  float beat = dice(cell + floor(uTime * (1.0 + 7.0 * dice(cell.yx))));
  float glyph = clamp(floor((0.2 + shade * 0.8) * 15.0 + (beat - 0.5) * 3.0), 0.0, 15.0);
  float inked = texture(uGlyphs, vec2((glyph + fract(vAt.x * uSize.x / uCell.x)) / 16.0, fract(vAt.y * uSize.y / uCell.y))).a;
  float pick = dice(cell + 9.0);
  vec3 tint = pick > 0.93 ? vec3(0.17, 0.83, 0.77) : pick > 0.72 ? vec3(1.0, 0.35, 0.1) : uInk;
  tint *= mix(0.35 + shade * 0.85, 1.0, uLight);
  vec4 code = vec4(mix(uBack, tint, inked), 1.0) * own * on;
  float y = vAt.y * uSize.y;
  float beam = exp(-abs(y - uLine * uSize.y) * 0.5) + 0.8 * exp(-abs(y - (uBand - 0.055) * uSize.y) * 0.6) + 0.8 * exp(-abs(y - (uBand + 0.055) * uSize.y) * 0.6);
  beam = min(beam, 1.0) * mix(0.12, 1.0, own);
  color = vec4(mix(code.rgb, vec3(1.0, 0.35, 0.1), beam), max(code.a, beam));
}`;

function glyphs() {
  const canvas = document.createElement("canvas");
  canvas.width = 16 * 32;
  canvas.height = 48;
  const pen = canvas.getContext("2d")!;
  pen.font = "600 40px ui-monospace, Consolas, Menlo, monospace";
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  [...GLYPHS].forEach((g, i) => pen.fillText(g, i * 32 + 16, 25));
  return canvas;
}

function lens(canvas: HTMLCanvasElement, photo: HTMLImageElement, hero: HTMLElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return () => undefined;
  const page = document.documentElement;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => undefined;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "aCorner");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "aCorner"), 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = { size: at("uSize"), cell: at("uCell"), lens: at("uLens"), radius: at("uRadius"), line: at("uLine"), band: at("uBand"), time: at("uTime"), light: at("uLight"), ink: at("uInk"), back: at("uBack") };
  [photo, glyphs()].forEach((source, i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
  });
  gl.uniform1i(at("uPhoto"), 0);
  gl.uniform1i(at("uGlyphs"), 1);

  // --- What is being read: the whole photo at first, then a passing band, and a lens under the pointer ---
  const state = { line: 1.2, band: -1, radius: 0, x: 0, y: 0 };
  const phone = innerWidth < 900;
  const full = phone ? 74 : 118;
  let opened: MutationObserver | undefined;
  if (page.dataset.intro === "play") {
    state.line = 0;
    opened = new MutationObserver(() => {
      opened?.disconnect();
      gsap.to(state, { line: 1.2, duration: 2.1, delay: 0.1, ease: "power1.inOut" });
    });
    opened.observe(page, { attributeFilter: ["data-intro"] });
  }
  const band = gsap.fromTo(state, { band: -0.1 }, { band: 1.15, duration: 2.6, ease: "sine.inOut", delay: 5, repeat: -1, repeatDelay: 6 });
  const near = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    const [x, y] = [e.clientX - box.left, e.clientY - box.top];
    if (state.radius < 2) Object.assign(state, { x, y });
    const away = x < -60 || x > box.width + 60 || y < -60;
    gsap.to(state, { x, y, duration: 0.45, ease: "power3", overwrite: "auto" });
    gsap.to(state, { radius: away ? 0 : full, duration: 0.6, ease: "power3" });
  };
  const far = () => gsap.to(state, { radius: 0, duration: 0.5, ease: "power2.in" });
  hero.addEventListener("pointermove", near, { passive: true });
  hero.addEventListener("pointerdown", near, { passive: true });
  hero.addEventListener("pointerleave", far);
  hero.addEventListener("pointercancel", far);

  let seen = true;
  const watch = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
  watch.observe(canvas);
  let empty = false;
  const draw = (time: number) => {
    const busy = state.line < 1.15 || state.radius > 1 || (state.band > -0.08 && state.band < 1.1);
    if (!seen || (!busy && empty)) return;
    const [w, h] = [canvas.clientWidth, canvas.clientHeight];
    const density = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(w * density)) {
      canvas.width = Math.round(w * density);
      canvas.height = Math.round(h * density);
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    empty = !busy;
    if (!busy) return;
    const light = page.dataset.theme === "light";
    gl.uniform2f(u.size, w, h);
    gl.uniform2f(u.cell, phone ? 5.5 : 7, phone ? 8.5 : 11);
    gl.uniform2f(u.lens, state.x, state.y);
    gl.uniform1f(u.radius, state.radius);
    gl.uniform1f(u.line, state.line);
    gl.uniform1f(u.band, state.band);
    gl.uniform1f(u.time, time);
    gl.uniform1f(u.light, light ? 1 : 0);
    gl.uniform3f(u.ink, ...((light ? [0.05, 0.05, 0.05] : [0.95, 0.94, 0.93]) as [number, number, number]));
    gl.uniform3f(u.back, ...((light ? [0.95, 0.945, 0.93] : [0.045, 0.045, 0.05]) as [number, number, number]));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  gsap.ticker.add(draw);
  return () => {
    gsap.ticker.remove(draw);
    gsap.killTweensOf(state);
    band.kill();
    watch.disconnect();
    opened?.disconnect();
    hero.removeEventListener("pointermove", near);
    hero.removeEventListener("pointerdown", near);
    hero.removeEventListener("pointerleave", far);
    hero.removeEventListener("pointercancel", far);
  };
}

export function Portrait({ alt }: { alt: string }) {
  const layer = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!hasMotion()) return;
    const canvas = layer.current!;
    const photo = canvas.parentElement!.querySelector("img")!;
    let stop: (() => void) | undefined;
    let gone = false;
    photo
      .decode()
      .then(() => {
        if (!gone) stop = lens(canvas, photo, canvas.closest<HTMLElement>(".hero")!);
      })
      .catch(() => undefined);
    return () => {
      gone = true;
      stop?.();
    };
  }, []);
  return (
    <div className="hero__person">
      <Image src="/portrait/gerges.webp" width={1254} height={1164} alt={alt} priority quality={88} sizes="(max-width: 900px) 120vw, 62vw" />
      <canvas ref={layer} aria-hidden="true" />
    </div>
  );
}
