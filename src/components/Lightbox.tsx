import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { Work } from "./Works";
import { cn } from "@/utils/cn";

const POST_URL = /^https:\/\/(x|twitter)\.com\/[^/\s]+\/status\/\d+/;

export default function Lightbox({ work, onClose }: { work: Work; onClose: () => void }) {
  const [zoomed, setZoomed] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasPost = !!work.link && POST_URL.test(work.link);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${work.title} preview`}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex overflow-auto bg-ink/90 p-4 backdrop-blur-sm"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="fixed right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-cream ring-1 ring-white/20 transition hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="m-auto flex flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <img
            src={work.img}
            alt={`${work.title} — ${work.tag.toLowerCase()} artwork`}
            onClick={() => setZoomed((z) => !z)}
            className={cn(
              "block rounded-lg shadow-2xl shadow-black/60",
              zoomed
                ? "max-h-none max-w-none cursor-zoom-out"
                : "max-h-[70vh] max-w-[70vw] cursor-zoom-in object-contain"
            )}
          />
          <span className="pointer-events-none absolute bottom-2 right-2 rounded-md bg-black/50 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-white/55 backdrop-blur-sm">
            {zoomed ? "Click to reset" : "Click to zoom"}
          </span>
        </div>

        <div className="text-center">
          <p className="font-display text-xl uppercase tracking-wide text-cream">
            {work.title}{" "}
            <span className="font-mono text-[11px] tracking-widest text-white/50">
              · {work.tag}
              {work.note ? ` · ${work.note}` : ""}
            </span>
          </p>
          {hasPost && (
            <a
              href={work.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 font-mono text-xs text-ember underline decoration-ember/40 underline-offset-4 transition hover:text-cream"
            >
              View post on X
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
