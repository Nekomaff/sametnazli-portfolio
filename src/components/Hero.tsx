import { useEffect, useState } from "react";
import { contact, hero, meta, skills } from "../content";
import { Reveal } from "./ui";

const marquee = skills.flatMap((s) => s.items);

type Phase = "typing" | "holding" | "erasing";

function Rotator({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [len, setLen] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    const word = words[i];
    const delay =
      phase === "holding"
        ? 1330
        : phase === "typing"
          ? 58
          : 28;

    const t = window.setTimeout(() => {
      if (phase === "typing") {
        if (len < word.length) {
          setLen((n) => n + 1);
        } else {
          setPhase("holding");
        }
      } else if (phase === "holding") {
        setPhase("erasing");
      } else if (len > 0) {
        setLen((n) => n - 1);
      } else {
        setI((p) => (p + 1) % words.length);
        setPhase("typing");
      }
    }, delay);

    return () => clearTimeout(t);
  }, [i, len, phase, words]);

  return (
    <span className="caret text-accent">
      {words[i].slice(0, len)}
      {"\u00A0"}
    </span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="section-hero pattern-rings relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 opacity-20 mix-blend-screen">
        <div className="absolute left-[8%] top-20 h-72 w-72 rounded-full bg-red-500/25 blur-[110px]" />
        <div className="absolute right-[10%] top-30 h-72 w-72 rounded-full bg-violet-500/20 blur-[120px]" />
        <div className="absolute bottom-10 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-yellow-400/18 blur-[100px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div>
          <Reveal>
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <span className="panel-soft tint-green inline-flex items-center gap-2 rounded-full px-3 py-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-[11px] tracking-widest text-muted uppercase">
                  {meta.availabilityNote}
                </span>
              </span>
              <span className="panel-soft tint-blue rounded-full px-3 py-1.5 font-mono text-[11px] tracking-widest text-muted uppercase">
                {hero.badge}
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="max-w-3xl font-display text-[2.7rem] leading-[0.98] font-semibold tracking-tight sm:text-6xl lg:text-[4.9rem]">
              {hero.heading}
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              I’m <span className="font-semibold text-txt">{meta.name}</span> — <Rotator words={meta.roles} />
              <span className="mt-3 block">{hero.sub}</span>
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-8 flex flex-wrap gap-3">
              {hero.ctas.map((c) => {
                const external = c.href.startsWith("http");
                return (
                  <a
                    key={c.href}
                    href={c.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className={
                      c.primary
                        ? "rounded-2xl bg-accent px-6 py-3.5 text-sm font-semibold text-onaccent transition hover:opacity-90"
                        : "panel-soft rounded-2xl px-6 py-3.5 text-sm font-semibold text-txt transition hover:border-accent hover:text-accent"
                    }
                  >
                    {c.label}
                  </a>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={280}>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {[
                { k: "Main", v: contact.primaryHandle, tone: "panel-red" },
                { k: "Discord", v: contact.discord, tone: "panel-blue" },
                { k: "Focus", v: "Roblox promo visuals", tone: "panel-violet" },
              ].map((item) => (
                <div key={item.k} className={`panel ${item.tone} rounded-2xl px-4 py-4`}>
                  <p className="font-mono text-[10px] tracking-widest text-muted uppercase">{item.k}</p>
                  <p className="mt-1 text-sm font-medium text-txt">{item.v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="panel-yellow relative overflow-hidden rounded-[2.2rem] p-7 shadow-[0_34px_90px_-34px_rgba(255,190,47,0.45)]">
              <div className="absolute -right-16 top-0 h-40 w-40 rounded-full bg-red-500/20 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl" />
              <div className="relative">
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-black/55">samet nazli</p>
                <h2 className="mt-3 max-w-[15rem] font-display text-4xl leading-[0.92] font-semibold text-black sm:text-5xl">
                  Artwork built to carry mood.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-black/72 sm:text-base">
                  Most of my work is commission-based, but the personal studies matter too.
                  They shape how I handle faces, framing, light, and the kind of color tension
                  that makes a piece feel alive.
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="panel panel-red rounded-[1.6rem] p-5">
                <p className="font-mono text-[10px] tracking-widest text-white/60 uppercase">current visual lane</p>
                <p className="mt-2 font-display text-2xl leading-tight text-white">
                  layered faces, contrast, heat, motion
                </p>
              </div>
              <div className="panel panel-green rounded-[1.6rem] p-5">
                <p className="font-mono text-[10px] tracking-widest text-white/60 uppercase">where it works best</p>
                <p className="mt-2 text-sm leading-relaxed text-white/82">
                  thumbnails, banners, promo drops, release visuals, and character-led posts
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
              <div className="panel panel-blue rounded-[1.5rem] p-4">
                <p className="font-mono text-[10px] tracking-widest text-white/60 uppercase">color instinct</p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  red into black, neon green against violet, or warm orange pressed against colder tones
                </p>
              </div>
              <div className="panel panel-violet rounded-[1.5rem] p-4">
                <p className="font-mono text-[10px] tracking-widest text-white/60 uppercase">why it matters</p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  You can feel the direction quickly. The image should explain the energy before anyone even reads the caption.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-16 overflow-hidden border-y border-white/8 bg-black/16 py-4">
        <div className="flex w-max animate-marquee gap-8 px-2">
          {[...marquee, ...marquee].map((m, i) => (
            <span
              key={m + i}
              className="flex shrink-0 items-center gap-3 font-mono text-xs tracking-widest text-muted uppercase"
            >
              <span className="h-1 w-1 rounded-full bg-accent" />
              {m}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
