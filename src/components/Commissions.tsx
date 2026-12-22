import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import { cn } from "@/utils/cn";
import { copyText } from "@/utils/clipboard";

const tiers = [
  {
    name: "Starter",
    desc: "One thumbnail that stops the scroll.",
    features: ["1 game thumbnail (1920×1080)", "2 revision rounds", "3–4 day delivery", "Source file included"],
    cta: "Book Starter",
    featured: false,
  },
  {
    name: "Studio",
    desc: "A small pack for a growing game.",
    features: ["3 thumbnails + 1 banner", "4 revision rounds", "Priority queue", "Icon set add-on"],
    cta: "Book Studio",
    featured: true,
  },
  {
    name: "Signature",
    desc: "The full look of your game.",
    features: ["5 thumbnails + banner", "Icon & in-game billboards", "Art direction call", "Revisions within scope"],
    cta: "Book Signature",
    featured: false,
  },
];

export default function Commissions() {
  return (
    <section id="commissions" className="scroll-mt-24 px-2 py-6 md:px-4">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-lust px-5 py-20 text-ink md:px-12 md:py-28">
        <div aria-hidden className="blob-b pointer-events-none absolute -left-24 -top-24 h-[380px] w-[380px] rounded-full bg-ink/25 blur-[120px]" />
        <div aria-hidden className="blob-a pointer-events-none absolute -bottom-32 -right-16 h-[420px] w-[420px] rounded-full bg-ember/50 blur-[130px]" />

        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ink/70">
              04 · Commissions
            </p>
            <h2 className="mt-4 max-w-4xl font-display text-5xl uppercase leading-[0.95] md:text-7xl">
              Let&apos;s make your game{" "}
              <span className="font-serif normal-case italic text-cream">impossible</span> to ignore
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/75 md:text-base">
              Most of my work is for developers — games that need a thumbnail people can&apos;t
              scroll past. Tell me about your game on Discord and we&apos;ll pick a tier together.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {tiers.map((t, i) => (
              <Reveal key={t.name} delay={i * 90}>
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-3xl p-6 md:p-7",
                    t.featured
                      ? "bg-ink text-cream shadow-2xl shadow-black/40 ring-2 ring-neon md:-translate-y-3"
                      : "bg-pearl text-cream shadow-xl shadow-black/25"
                  )}
                >
                  {t.featured && (
                    <span className="absolute -top-3 left-6 rounded-full bg-neon px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-ink">
                      most booked
                    </span>
                  )}
                  <p className="font-mono text-[10px] uppercase tracking-widest opacity-50">
                    {t.featured ? "02" : i === 0 ? "01" : "03"} · tier
                  </p>
                  <h3 className="mt-2 font-display text-3xl uppercase">{t.name}</h3>
                  <p className="mt-2 text-sm opacity-75">{t.desc}</p>
                  <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            t.featured ? "text-neon" : "text-ember"
                          )}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => copyText("sametto", "Discord handle")}
                    className={cn(
                      "mt-6 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold transition",
                      t.featured
                        ? "bg-neon text-ink hover:brightness-110"
                        : "bg-white/10 text-cream ring-1 ring-white/15 hover:bg-white/20"
                    )}
                  >
                    {t.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <p className="mt-8 font-mono text-xs text-ink/60">
              Pricing depends on scope &amp; deadline — every commission starts with a chat on
              Discord: sametto
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
