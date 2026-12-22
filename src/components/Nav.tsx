import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";

const links = [
  { href: "#work", label: "Work" },
  { href: "#cards", label: "Cards" },
  { href: "#palette", label: "Palette" },
  { href: "#commissions", label: "Commissions" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3">
      <nav
        className={cn(
          "flex w-full max-w-3xl items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 backdrop-blur-xl transition-colors duration-300",
          scrolled
            ? "border-white/15 bg-pearl-deep/85 shadow-lg shadow-black/40"
            : "border-white/10 bg-white/[0.06]"
        )}
      >
        <a href="#top" className="font-display text-lg uppercase tracking-wide text-cream">
          Samet<span className="text-lust">.</span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#commissions"
          className="flex items-center gap-2 rounded-full bg-neon px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink transition hover:brightness-110"
        >
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-ink" />
          Commissions open
        </a>
      </nav>
    </header>
  );
}
