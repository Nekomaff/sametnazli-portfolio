import type { Piece } from "../data/site";

const between = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** A square detail of a piece, fills its (positioned, clipped) parent. */
export function CloseUp({ piece }: { piece: Piece }) {
  const [x, y, size] = piece.close;
  const height = 100 / size;
  const width = height * (piece.width / piece.height);
  return (
    <img
      src={piece.src}
      alt=""
      draggable={false}
      style={{
        width: `${width}%`,
        height: `${height}%`,
        left: `${between(50 - x * width, 100 - width, 0)}%`,
        top: `${between(50 - y * height, 100 - height, 0)}%`,
      }}
    />
  );
}
