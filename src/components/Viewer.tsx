import { useCallback, useEffect, useRef } from "react";
import { pieces, projects, type PieceId } from "../data/site";
import { CloseIcon, LeftIcon, RightIcon } from "./icons";
import { Pane } from "./Pane";

const order = projects.flatMap((project) => project.pieces);

/** Full size view of a piece, with arrows to move through all of them. */
export function Viewer({
  id,
  onChange,
}: {
  id: PieceId | null;
  onChange: (id: PieceId | null) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const piece = id ? pieces[id] : null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (id && !dialog.open) dialog.showModal();
    if (!id && dialog.open) dialog.close();
    document.documentElement.style.overflow = id ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [id]);

  const step = useCallback(
    (by: number) => {
      if (!id) return;
      onChange(order[(order.indexOf(id) + by + order.length) % order.length]);
    },
    [id, onChange],
  );

  return (
    <dialog
      ref={ref}
      className="viewer"
      aria-label={piece ? `${piece.title}, full size` : "Full size"}
      onClose={() => onChange(null)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      onClick={(event) => {
        if (!(event.target as Element).closest("img, .pane")) onChange(null);
      }}
    >
      {piece && (
        <div className="flex h-full flex-col items-center justify-center gap-4 p-3 sm:p-6">
          <img
            key={piece.id}
            src={piece.src}
            alt={piece.alt}
            width={piece.width}
            height={piece.height}
            className="h-auto max-h-[calc(100dvh-120px)] w-auto min-w-0 max-w-full rounded-2xl object-contain"
          />
          <Pane
            tint={piece.scene.tint}
            deep={piece.scene.deep}
            className="flex w-full max-w-[560px] items-center gap-2 rounded-full p-1.5"
          >
            <button type="button" className="btn btn-soft h-12 w-12 p-0" onClick={() => step(-1)} aria-label="Previous picture">
              <LeftIcon />
            </button>
            <button type="button" className="btn btn-soft h-12 w-12 p-0" onClick={() => step(1)} aria-label="Next picture">
              <RightIcon />
            </button>
            <p className="min-w-0 flex-1 px-2 leading-tight" aria-live="polite">
              <span className="block truncate font-bold">{piece.title}</span>
              <span className="text-[0.95rem] opacity-85">
                {piece.kind}, {piece.year}
              </span>
            </p>
            <button type="button" className="btn btn-solid h-12 w-12 p-0" onClick={() => onChange(null)} aria-label="Close">
              <CloseIcon />
            </button>
          </Pane>
        </div>
      )}
    </dialog>
  );
}
