import type { Scene } from "../data/site";
import { createProgram, ease, NOISE, toLinear } from "./gl";

const VERTEX = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0., 1.); }
`;

const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uTime, uScroll;
uniform vec2 uPointer;
uniform vec3 uBase, uA, uB;
${NOISE}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (uv - .5) * vec2(uRes.x / uRes.y, 1.);
  float t = uTime * .035;

  // long diagonal strokes of light, bent by noise
  float c = cos(.5), s = sin(.5);
  vec2 q = mat2(c, s, -s, c) * p;
  q *= vec2(.85, 1.9);
  q += uPointer * .05 + vec2(0., uScroll * .22);

  vec2 warp = vec2(fbm(q + vec2(t, 1.7)), fbm(q + vec2(5.2, -t))) - .47;
  float a = fbm(q * .75 + warp * 2.6 + vec2(3.1, t * .8));
  float b = fbm(q * .7 - warp.yx * 2.4 + vec2(-t * .7, 8.4));

  // keep the light on the edges so the middle stays calm to read on
  float edge = smoothstep(.12, .95, length(p * vec2(.82, 1.)));
  float la = smoothstep(.47, .87, a + edge * .15);
  float lb = smoothstep(.47, .85, b + edge * .12);

  vec3 color = uBase;
  color += uB * lb * .6;
  color += uA * la * la * .92;
  color *= .66 + .34 * edge;

  gl_FragColor = vec4(pow(color, vec3(1. / 2.2)), 1.);
}
`;

export function createAmbient(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;
  const shader = createProgram(gl, VERTEX, FRAGMENT);
  if (!shader) return null;

  const uRes = shader.uniform("uRes");
  const uTime = shader.uniform("uTime");
  const uScroll = shader.uniform("uScroll");
  const uPointer = shader.uniform("uPointer");
  const uBase = shader.uniform("uBase");
  const uA = shader.uniform("uA");
  const uB = shader.uniform("uB");

  const now = { base: [0, 0, 0], a: [0, 0, 0], b: [0, 0, 0] };
  const next = { base: [0, 0, 0], a: [0, 0, 0], b: [0, 0, 0] };
  const at = [0, 0];

  return {
    /** The field is soft anyway, so it is drawn small and scaled up. */
    resize(width: number, height: number) {
      const scale = Math.min(0.4, 560 / width);
      canvas.width = Math.max(2, Math.round(width * scale));
      canvas.height = Math.max(2, Math.round(height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    },
    setScene(scene: Scene, instant = false) {
      next.base = toLinear(scene.base);
      next.a = toLinear(scene.glowA);
      next.b = toLinear(scene.glowB);
      if (instant) {
        now.base = [...next.base];
        now.a = [...next.a];
        now.b = [...next.b];
      }
    },
    frame(time: number, delta: number, scroll: number, pointer: { x: number; y: number }) {
      ease(now.base, next.base, delta);
      ease(now.a, next.a, delta);
      ease(now.b, next.b, delta);
      ease(at, [pointer.x, pointer.y], delta, 2);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uScroll, scroll);
      gl.uniform2f(uPointer, at[0], at[1]);
      gl.uniform3f(uBase, now.base[0], now.base[1], now.base[2]);
      gl.uniform3f(uA, now.a[0], now.a[1], now.a[2]);
      gl.uniform3f(uB, now.b[0], now.b[1], now.b[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
