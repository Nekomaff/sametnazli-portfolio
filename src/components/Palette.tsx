import { Copy } from "lucide-react";
import Reveal from "./Reveal";
import { cn } from "@/utils/cn";
import { copyText } from "@/utils/clipboard";

const swatches = [
  { name: "Burnt Orange", hex: "#FE7E3C", text: "#1A2C30" },
  { name: "Lust", hex: "#E4201B", text: "#FFF7F0" },
  { name: "Copper", hex: "#61413C", text: "#FFF7F0" },
  { name: "Blue Lagoon", hex: "#0E6873", text: "#F0FBFF" },
  { name: "Black Pearl", hex: "#1A2C30", text: "#F3EDE6", dark: true },
];

export default function Palette() {
  return (
    <section id="palette" className="scroll-mt-24 px-2 py-6 md:px-4">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#160c07] px-5 py-20 md:px-12 md:py-28">
        {/* warm backlight */}
        <div aria-hidden className="blob-a pointer-events-none absolute -right-24 -top-24 h-[480px] w-[480px] rounded-full bg-ember/40 blur-[130px]" />
        <div aria-hidden className="blob-b pointer-events-none absolute -left-24 bottom-[-30%] h-[420px] w-[420px] rounded-full bg-lust/30 blur-[130px]" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-copper/40 blur-[110px]" />

        <div className="relative mx-auto max-w-5xl">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ember">
              03 · Palette
            </p>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] text-cream md:text-6xl">
              Five colors I keep
              <br />
              <span className="font-serif normal-case italic text-ember">coming back</span> to
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/55">
              The palette behind most of my posts — warm ember against cold black pearl, with
              lust red for the loud moments. Tap any bar to copy its hex.
            </p>
          </Reveal>

          <div className="mt-10 space-y-3 md:space-y-4">
            {swatches.map((s, i) => (
              <Reveal key={s.hex} delay={i * 70}>
                <button
                  onClick={() => copyText(s.hex, s.name)}
                  className={cn(
                    "group flex h-20 w-full items-center justify-between rounded-2xl px-6 text-left transition duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-black/60 md:h-24 md:rounded-3xl md:px-9",
                    s.dark && "ring-1 ring-white/25"
                  )}
                  style={{ backgroundColor: s.hex, color: s.text }}
                >
                  <span className="font-serif text-3xl md:text-5xl">{s.name}</span>
                  <span className="flex items-center gap-2 font-mono text-xs font-bold md:gap-3 md:text-sm">
                    HEX: {s.hex}
                    <Copy className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-white/40">
            tap a swatch to copy · these five run through everything I post
          </p>
        </div>
      </div>
    </section>
  );
}
