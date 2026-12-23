import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  if (!pos) return null;

  const spotlight = `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, #000 0%, transparent 70%)`;

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `radial-gradient(560px circle at ${pos.x}px ${pos.y}px, rgba(254,126,60,0.14), transparent 65%)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: spotlight,
          WebkitMaskImage: spotlight,
        }}
      />
    </>
  );
}
