import { useEffect, useId, useRef, useState } from "react";
import {
  createMetalWord,
  LETTER_FONT,
  METAL_PAD,
  type Box,
  type MetalColors,
} from "../lib/metal";
import { addTick, pointer, prefersStill } from "../lib/motion";
import { cn } from "../utils/cn";

/** Words set in the display font, with their exact bounds at font-size 1000. */
export const words = {
  samet: { text: "Samet", box: [38, -667, 2219, 823] as Box },
  commissioned: { text: "Commissioned", box: [78, -641, 5079, 684] as Box },
  fiftyTwo: { text: "52", box: [57, -637, 925, 664] as Box },
  sametto: { text: "sametto", box: [24, -495, 2688, 538] as Box },
};

/** Single capitals, used behind the cards. */
export const initials = {
  T: { text: "T", box: [78, -660, 519, 656] as Box },
  I: { text: "I", box: [38, -632, 471, 716] as Box },
  F: { text: "F", box: [41, -653, 613, 791] as Box },
  U: { text: "U", box: [38, -634, 681, 643] as Box },
  R: { text: "R", box: [37, -635, 640, 656] as Box },
};

type Word = { text: string; box: Box };

/** Flat version: one gradient, always crisp. */
export function Lettering({
  word,
  from,
  to,
  className,
}: {
  word: Word;
  from: string;
  to: string;
  className?: string;
}) {
  const id = useId();
  return (
    <span
      className={cn("word", className)}
      style={{ aspectRatio: `${word.box[2]} / ${word.box[3]}` }}
      aria-hidden="true"
    >
      <svg viewBox={word.box.join(" ")}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" style={{ stopColor: from }} />
            <stop offset="1" style={{ stopColor: to }} />
          </linearGradient>
        </defs>
        <text fill={`url(#${id})`}>{word.text}</text>
      </svg>
    </span>
  );
}

/** Metal version: reflects the current colours and moves with the pointer. */
export function MetalLettering({
  word,
  colors,
  className,
}: {
  word: Word;
  colors: MetalColors;
  className?: string;
}) {
  const id = useId();
  const hostRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const metalRef = useRef<ReturnType<typeof createMetalWord>>(null);
  const colorsRef = useRef(colors);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    colorsRef.current = colors;
    metalRef.current?.setColors(colors, prefersStill());
  }, [colors]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const still = prefersStill();
    let alive = true;
    let stopTick: (() => void) | null = null;
    let visibility: IntersectionObserver | null = null;
    let sizes: ResizeObserver | null = null;

    const start = async () => {
      await document.fonts.load(`100px ${LETTER_FONT}`, word.text).catch(() => undefined);
      if (!alive) return;
      const em = word.box[2] / 1000 + METAL_PAD * 2;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const wanted = (host.clientWidth * ratio) / em;
      const size = Math.round(Math.max(260, Math.min(wanted, 620, 2200 / em)));
      const metal = createMetalWord(canvas, word.text, word.box, size);
      if (!metal) return;
      metalRef.current = metal;
      metal.setColors(colorsRef.current, true);
      metal.resize();

      let started = 0;
      const tick = (time: number, delta: number) => {
        started ||= time;
        const sweep = still ? 2 : Math.min((time - started - 0.3) / 1.9, 2);
        metal.frame(still ? 40 : time, delta, sweep, still ? { x: 0, y: 0 } : pointer);
      };
      visibility = new IntersectionObserver(([entry]) => {
        stopTick?.();
        stopTick = entry.isIntersecting ? addTick(tick) : null;
      });
      visibility.observe(host);
      sizes = new ResizeObserver(() => metal.resize());
      sizes.observe(host);
      setReady(true);
    };
    void start();

    return () => {
      alive = false;
      stopTick?.();
      visibility?.disconnect();
      sizes?.disconnect();
      metalRef.current = null;
    };
  }, [word]);

  const [, , width, height] = word.box;
  const pad = METAL_PAD * 1000;
  return (
    <span ref={hostRef} className={cn("word", className)} data-ready={ready} aria-hidden="true">
      <svg viewBox={word.box.join(" ")}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f9eedf" />
            <stop offset="1" stopColor="#c9b7a2" />
          </linearGradient>
        </defs>
        <text fill={`url(#${id})`}>{word.text}</text>
      </svg>
      <canvas
        ref={canvasRef}
        style={{
          left: `${(-pad / width) * 100}%`,
          top: `${(-pad / height) * 100}%`,
          width: `${((width + pad * 2) / width) * 100}%`,
          height: `${((height + pad * 2) / height) * 100}%`,
        }}
      />
    </span>
  );
}
