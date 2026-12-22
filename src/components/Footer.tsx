import { ArrowUp } from "lucide-react";
import Location from "./Location";

export default function Footer() {
  return (
    <footer className="px-4 pb-10 pt-0 md:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] text-white/40 md:flex-row">
        <p>© 2026 Samet Nazli — @_SametNazli</p>
        <p>
          <Location /> · on Roblox since 2016
        </p>
        <a href="#top" className="flex items-center gap-1.5 transition hover:text-cream">
          back to top
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
