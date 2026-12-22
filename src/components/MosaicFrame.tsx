import { useEffect, useRef } from "react";
import type { Piece } from "../data/site";
import { prefersStill } from "../lib/motion";

const images = new Map<string, Promise<HTMLImageElement>>();

function load(piece: Piece) {
  let image = images.get(piece.id);
  if (!image) {
    const element = new Image();
    element.src = piece.src;
    image = element.decode().then(
      () => element,
      () => element,
    );
    images.set(piece.id, image);
  }
  return image;
}

const small = typeof document === "undefined" ? null : document.createElement("canvas");

/** Draws a crop of the picture, optionally broken down into blocks. */
function draw(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  piece: Piece,
  left: number,
  width: number,
  height: number,
  block: number,
) {
  const [x0, y0, x1, y1] = piece.inner;
  const innerWidth = (x1 - x0) * image.naturalWidth;
  const innerHeight = (y1 - y0) * image.naturalHeight;
  const ratio = width / height;
  let sourceWidth = innerWidth;
  let sourceHeight = innerWidth / ratio;
  if (sourceHeight > innerHeight) {
    sourceHeight = innerHeight;
    sourceWidth = innerHeight * ratio;
  }
  const sx = x0 * image.naturalWidth + (innerWidth - sourceWidth) * piece.focus[0];
  const sy = y0 * image.naturalHeight + (innerHeight - sourceHeight) * piece.focus[1];

  context.imageSmoothingQuality = "high";
  if (block <= 1 || !small) {
    context.imageSmoothingEnabled = true;
    context.drawImage(image, sx, sy, sourceWidth, sourceHeight, left, 0, width, height);
    return;
  }
  const columns = Math.max(1, Math.round(width / block));
  const rows = Math.max(1, Math.round(height / block));
  small.width = columns;
  small.height = rows;
  const smallContext = small.getContext("2d");
  if (!smallContext) return;
  smallContext.imageSmoothingQuality = "high";
  smallContext.drawImage(image, sx, sy, sourceWidth, sourceHeight, 0, 0, columns, rows);
  context.imageSmoothingEnabled = false;
  context.drawImage(small, 0, 0, columns, rows, left, 0, width, height);
}

const DISSOLVE = [7, 16, 32, 58, 96];

/**
 * The large picture on the first screen. It changes by breaking into blocks,
 * like the pixel borders around the posted artworks. Icons get a square frame.
 */
export function MosaicFrame({ piece, onReady }: { piece: Piece; onReady?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shownRef = useRef<Piece | null>(null);
  const readyRef = useRef(onReady);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    let alive = true;
    let timer = 0;

    const paint = (image: HTMLImageElement, which: Piece, block: number) => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const pixelWidth = Math.round(width * ratio);
      const pixelHeight = Math.round(height * ratio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      const unit = block * ratio;
      if (which.kind === "Icon" && width > height * 1.25) {
        draw(context, image, which, 0, pixelWidth, pixelHeight, Math.max(unit, 46 * ratio));
        const side = pixelHeight;
        draw(context, image, which, Math.round((pixelWidth - side) / 2), side, side, unit);
      } else {
        draw(context, image, which, 0, pixelWidth, pixelHeight, unit);
      }
    };

    const previous = shownRef.current;
    const run = async () => {
      const next = await load(piece);
      const old = previous && previous !== piece ? await load(previous) : null;
      if (!alive) return;
      if (prefersStill()) {
        paint(next, piece, 1);
      } else {
        const steps: (() => void)[] = [];
        if (old && previous) DISSOLVE.forEach((b) => steps.push(() => paint(old, previous, b)));
        [...DISSOLVE].reverse().forEach((b) => steps.push(() => paint(next, piece, b)));
        steps.push(() => paint(next, piece, 1));
        const play = (index: number) => {
          if (!alive) return;
          steps[index]();
          if (index === DISSOLVE.length - 1 || !old) shownRef.current = piece;
          if (index < steps.length - 1) timer = window.setTimeout(() => play(index + 1), 62);
        };
        play(0);
      }
      shownRef.current = piece;
      readyRef.current?.();
      readyRef.current = undefined;
    };
    void run();

    const sizes = new ResizeObserver(async () => {
      const image = await load(piece);
      if (alive && shownRef.current === piece) paint(image, piece, 1);
    });
    // skip the call that fires on observe, the transition is already drawing
    const watch = window.setTimeout(() => sizes.observe(canvas), 900);

    return () => {
      alive = false;
      window.clearTimeout(timer);
      window.clearTimeout(watch);
      sizes.disconnect();
    };
  }, [piece]);

  return (
    <div className="hero-frame" data-kind={piece.kind} role="img" aria-label={piece.alt}>
      <canvas ref={canvasRef} />
      <div className="dots" />
    </div>
  );
}

/** Decodes the remaining pictures ahead of time so switching feels instant. */
export function preload(list: Piece[]) {
  list.forEach((piece) => void load(piece));
}
