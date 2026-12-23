import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import { cn } from "@/utils/cn";

const tiers = [
  {
    name: "Starter",
    num: "01",
    price: null as string | null,
    features: [
      "1920×1080 thumbnail (50K R$)",
      "1080×1080 icon (25K R$)",
      "1 character included, +10K R$ per extra character",
    ],
    cta: "Book Starter",
    featured: false,
  },
  {
    name: "Studio",
    num: "02",
    price: "175K R$",
    features: [
      "Bundle: 3 × 2560×1440 thumbnails + 1 × 1440×1440 icon",
      "Delivered in 2K at 1080p unit rates (50K × 3 + 25K)",
      "Saves 40K R$ vs. 215K R$ individually",
      "1 character per piece included, +10K R$ per extra character",
    ],
    cta: "Book Studio",
    featured: true,
  },
  {
    name: "Signature",
    num: "03",
    price: null as string | null,
    features: [
      "2560×1440 thumbnail (60K R$)",
      "1440×1440 icon (35K R$)",
      "1 character included, +10K R$ per extra character",
    ],
    cta: "Book Signature",
    featured: false,
  },
];

export default function Commissions() {
  return (
    <section className="px-2 py-6 md:px-4">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0B0B0D] px-5 py-20 text-cream md:px-12 md:py-28">
        <div aria-hidden className="blob-a pointer-events-none absolute -bottom-40 -right-24 h-[380px] w-[380px] rounded-full bg-lust/10 blur-[130px]" />

        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <span id="commissions" className="block scroll-mt-24" />
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ember">
              02 · Rates
            </p>
            <h2 className="mt-4 max-w-4xl font-display text-5xl uppercase leading-[0.95] md:text-7xl">
              <span className="font-serif normal-case italic text-lust">Commissions</span>
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
              Base rates include 1 character.
              <br />
              Extra characters are +10K R$ each (1 = +0K R$, 2 = +10K R$, 3 = +20K R$).
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {tiers.map((t, i) => (
              <Reveal key={t.name} delay={i * 90} className="h-full">
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-3xl bg-white/[0.04] p-6 md:p-7",
                    t.featured
                      ? "border-2 border-lust shadow-2xl shadow-lust/10 md:-translate-y-3"
                      : "border border-white/10"
                  )}
                >
                  {t.featured && (
                    <span className="absolute -top-3 left-6 rounded-full bg-lust px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                      Best Value
                    </span>
                  )}
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                    {t.num} · Tier
                  </p>
                  <h3 className="relative mt-2 inline-block w-fit font-display text-3xl uppercase">
  {t.name}
  {t.name.trim().toLowerCase() === "signature" && (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 22"
      preserveAspectRatio="none"
      fill="none"
      className="pointer-events-none absolute -bottom-2.5 left-0 h-3.5 w-full text-lust/85"
    >
      <path
        d="M3 15C44 8 118 4 175 7C142 12 96 15 62 18C92 17 132 14 166 13"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )}
</h3>
                  {t.price && (
                    <p className="mt-1 font-display text-5xl text-cream">{t.price}</p>
                  )}
                  <ul className="mt-5 flex-1 space-y-2.5 text-sm text-white/80">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-lust" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={cn(
                      "mt-6 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold transition",
                      t.featured
                        ? "bg-lust text-white hover:bg-[#f23a34]"
                        : "bg-white/10 text-cream ring-1 ring-white/15 hover:bg-white/20"
                    )}
                  >
                    {t.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
