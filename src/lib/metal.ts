import { createProgram, ease, NOISE, toLinear } from "./gl";

/** Bounds of a word at font-size 1000: x, y, width, height. */
export type Box = [number, number, number, number];
export type MetalColors = { sky: string; ground: string; deep: string };

export const LETTER_FONT = '"Manufacturing Consent"';

const PAD = 0.14; // room for the shadow, in em
const BEVEL = 0.05; // half the width of a stem, so the edges meet in a ridge

const VERTEX = `#version 300 es
in vec2 a;
out vec2 v;
void main() { v = a * .5 + .5; gl_Position = vec4(a, 0., 1.); }
`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v;
out vec4 result;
uniform sampler2D uMap; // rg: slope, b: distance to the edge in em
uniform vec2 uSize;     // canvas size in em
uniform float uTime, uSweep;
uniform vec2 uPointer;
uniform vec3 uSky, uGround, uDeep;
${NOISE}

const vec3 BONE = vec3(1., .93, .84);

// what the metal reflects: bright air, a hard horizon, then the ground
vec3 surroundings(vec2 r) {
  vec3 air = mix(BONE, uSky, smoothstep(.02, .44, r.y));
  air = mix(air, uDeep, smoothstep(.46, .98, r.y));
  vec3 land = mix(uDeep * .1, uGround, smoothstep(.02, .4, -r.y));
  land = mix(land, BONE, smoothstep(.46, .9, -r.y));
  vec3 color = mix(land, air, smoothstep(-.012, .02, r.y));
  float window = smoothstep(.36, .42, r.x) * (1. - smoothstep(.56, .64, r.x));
  return color + BONE * window * .3;
}

void main() {
  vec2 em = v * uSize;
  vec4 map = texture(uMap, vec2(v.x, 1. - v.y));
  vec2 slope = map.rg;
  float edge = map.b;
  float px = fwidth(edge) * .8 + 1e-5;
  float body = smoothstep(-px, px, edge);

  float t = uTime * .06;
  vec2 q = em * 2.1;
  vec2 ripple = vec2(fbm(q + vec2(t, 3.1)), fbm(q * 1.25 + vec2(8.4, -t))) - .47;

  vec2 r = slope * .92 + ripple * 1.15 + uPointer * vec2(.2, .16);
  r.y += (v.y - .5) * .5;
  vec3 color = surroundings(r);

  // worn, hammered surface
  float wear = fbm(em * 15. + ripple * 3.);
  color *= mix(1., .42, smoothstep(.5, .76, wear) * .75);
  float scratch = noise(vec2(em.x * 9. + em.y * 30., em.y * 5. - em.x * 60.));
  color += BONE * smoothstep(.83, .95, scratch) * .12;

  // light catching the upper edges, dark along the lower ones
  float lit = dot(slope, normalize(vec2(-.45, .9)));
  color += BONE * pow(clamp(lit, 0., 1.), 5.) * .8;
  color *= 1. - .45 * pow(clamp(-lit, 0., 1.), 3.);

  // a single pass of light when the page opens
  float pass = em.x * .8 + em.y * .35 - uSweep * (uSize.x * .8 + 1.2) + .6;
  color += BONE * exp(-pass * pass * 26.) * .9;

  color += (hash(gl_FragCoord.xy) - .5) * .045;
  color = pow(clamp(color, 0., 1.), vec3(1. / 2.2));

  float under = texture(uMap, vec2(v.x - .004, 1. - v.y - .028)).b;
  float shadow = smoothstep(-.12, .03, under) * .62;
  vec4 mixed = vec4(0., 0., 0., shadow);
  float outline = smoothstep(-.011 - px, -.011 + px, edge);
  mixed = mix(mixed, vec4(pow(uDeep * .16, vec3(1. / 2.2)), 1.), outline * .92);
  result = mix(mixed, vec4(color, 1.), body);
}
`;

const INF = 1e20;

/** Exact distance transform, one row or column at a time (Felzenszwalb). */
function transform(
  grid: Float32Array,
  offset: number,
  stride: number,
  length: number,
  f: Float64Array,
  v: Uint16Array,
  z: Float64Array,
) {
  v[0] = 0;
  z[0] = -INF;
  z[1] = INF;
  f[0] = grid[offset];
  for (let q = 1, k = 0, s = 0; q < length; q++) {
    f[q] = grid[offset + q * stride];
    const q2 = q * q;
    do {
      const r = v[k];
      s = (f[q] - f[r] + q2 - r * r) / (q - r) / 2;
    } while (s <= z[k] && --k > -1);
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = INF;
  }
  for (let q = 0, k = 0; q < length; q++) {
    while (z[k + 1] < q) k++;
    const r = v[k];
    const d = q - r;
    grid[offset + q * stride] = f[r] + d * d;
  }
}

function distance(grid: Float32Array, width: number, height: number) {
  const size = Math.max(width, height);
  const f = new Float64Array(size);
  const v = new Uint16Array(size);
  const z = new Float64Array(size + 1);
  for (let x = 0; x < width; x++) transform(grid, x, width, height, f, v, z);
  for (let y = 0; y < height; y++) transform(grid, y * width, 1, width, f, v, z);
}

/** Turns a word into a relief: the slope of the surface plus the distance to its edge. */
function buildRelief(text: string, box: Box, size: number) {
  const width = Math.ceil((box[2] / 1000 + PAD * 2) * size);
  const height = Math.ceil((box[3] / 1000 + PAD * 2) * size);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  context.font = `${size}px ${LETTER_FONT}`;
  context.fillStyle = "#fff";
  context.fillText(text, (PAD - box[0] / 1000) * size, (PAD - box[1] / 1000) * size);
  const pixels = context.getImageData(0, 0, width, height).data;

  const count = width * height;
  const outer = new Float32Array(count);
  const inner = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const alpha = pixels[i * 4 + 3] / 255;
    if (alpha === 0) outer[i] = INF;
    else if (alpha === 1) inner[i] = INF;
    else {
      const d = 0.5 - alpha;
      outer[i] = d > 0 ? d * d : 0;
      inner[i] = d < 0 ? d * d : 0;
    }
  }
  distance(outer, width, height);
  distance(inner, width, height);

  const bevel = BEVEL * size;
  let surface = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const t = Math.min(Math.sqrt(inner[i]) / bevel, 1);
    // half rounded, half chiselled
    surface[i] = (t * 0.45 + Math.sqrt(1 - (1 - t) * (1 - t)) * 0.55) * bevel;
  }
  for (let pass = 0; pass < 2; pass++) {
    const smooth = new Float32Array(count);
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const i = y * width + x;
        smooth[i] =
          (surface[i] * 4 +
            (surface[i - 1] + surface[i + 1] + surface[i - width] + surface[i + width]) * 2 +
            surface[i - width - 1] +
            surface[i - width + 1] +
            surface[i + width - 1] +
            surface[i + width + 1]) /
          16;
      }
    }
    surface = smooth;
  }

  const data = new Float32Array(count * 4);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      const dx = (surface[i - 1] - surface[i + 1]) / 2;
      const dy = (surface[i + width] - surface[i - width]) / 2;
      const length = Math.hypot(dx, dy, 1);
      data[i * 4] = dx / length;
      data[i * 4 + 1] = dy / length;
      data[i * 4 + 2] = (Math.sqrt(inner[i]) - Math.sqrt(outer[i])) / size;
    }
  }
  // the outermost pixels are never visited, mark them as far away
  for (let x = 0; x < width; x++) {
    data[x * 4 + 2] = data[((height - 1) * width + x) * 4 + 2] = -PAD;
  }
  for (let y = 0; y < height; y++) {
    data[y * width * 4 + 2] = data[(y * width + width - 1) * 4 + 2] = -PAD;
  }
  return { data, width, height };
}

export function createMetalWord(canvas: HTMLCanvasElement, text: string, box: Box, size: number) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
    premultipliedAlpha: true,
  });
  if (!gl) return null;
  const relief = buildRelief(text, box, size);
  const shader = relief && createProgram(gl, VERTEX, FRAGMENT);
  if (!relief || !shader) return null;

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA16F,
    relief.width,
    relief.height,
    0,
    gl.RGBA,
    gl.FLOAT,
    relief.data,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  gl.uniform2f(shader.uniform("uSize"), relief.width / size, relief.height / size);
  const uTime = shader.uniform("uTime");
  const uSweep = shader.uniform("uSweep");
  const uPointer = shader.uniform("uPointer");
  const uSky = shader.uniform("uSky");
  const uGround = shader.uniform("uGround");
  const uDeep = shader.uniform("uDeep");

  const now = { sky: [0, 0, 0], ground: [0, 0, 0], deep: [0, 0, 0] };
  const next = { sky: [0, 0, 0], ground: [0, 0, 0], deep: [0, 0, 0] };
  const at = [0, 0];

  return {
    resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.min(Math.round(canvas.clientWidth * ratio), 2200);
      if (!width) return;
      canvas.width = width;
      canvas.height = Math.round((width * relief.height) / relief.width);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    setColors(colors: MetalColors, instant = false) {
      next.sky = toLinear(colors.sky);
      next.ground = toLinear(colors.ground);
      next.deep = toLinear(colors.deep);
      if (instant) {
        now.sky = [...next.sky];
        now.ground = [...next.ground];
        now.deep = [...next.deep];
      }
    },
    frame(time: number, delta: number, sweep: number, pointer: { x: number; y: number }) {
      ease(now.sky, next.sky, delta);
      ease(now.ground, next.ground, delta);
      ease(now.deep, next.deep, delta);
      ease(at, [pointer.x, pointer.y], delta, 3);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uSweep, sweep);
      gl.uniform2f(uPointer, at[0], at[1]);
      gl.uniform3f(uSky, now.sky[0], now.sky[1], now.sky[2]);
      gl.uniform3f(uGround, now.ground[0], now.ground[1], now.ground[2]);
      gl.uniform3f(uDeep, now.deep[0], now.deep[1], now.deep[2]);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

export const METAL_PAD = PAD;
