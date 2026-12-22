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
    <span className="caret font-semibold text-txt">
      {words[i].slice(0, len)}
      {"\u00A0"}
    </span>
  );
}

const sideCards = [
  { k: "current visual lane", v: "layered faces, contrast, heat, motion" },
  { k: "where it works best", v: "thumbnails, banners, promo drops, release visuals, and character-led posts" },
  { k: "color instinct", v: "red into black, neon green against violet, or warm orange pressed against colder tones" },
  {
    k: "why it matters",
    v: "You can feel the direction quickly. The image should explain the energy before anyone even reads the caption.",
  },
];

export default function Hero() {
  return (
    <section id="top" className="relative pt-16 pb-16 sm:pt-24 lg:pt-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div>
          <Reveal>
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <span className="card inline-flex items-center gap-2 rounded-full px-3 py-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-[11px] tracking-widest text-muted uppercase">
                  {meta.availabilityNote}
                </span>
              </span>
              <span className="card rounded-full px-3 py-1.5 font-mono text-[11px] tracking-widest text-muted uppercase">
                {hero.badge}
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="max-w-3xl text-[2.6rem] leading-[1.02] font-semibold tracking-tight text-balance text-txt sm:text-6xl lg:text-[4.4rem]">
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
                    rel={external ? "noopener noreferrer" : undefined}
                    className={
                      c.primary
                        ? "rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-onaccent transition hover:opacity-90"
                        : "card card-hover rounded-xl px-6 py-3.5 text-sm font-semibold text-txt"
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
                { k: "Main", v: contact.primaryHandle },
                { k: "Discord", v: contact.discord },
                { k: "Focus", v: "Roblox promo visuals" },
              ].map((item) => (
                <div key={item.k} className="card rounded-xl px-4 py-4">
                  <p className="font-mono text-[10px] tracking-widest text-muted uppercase">{item.k}</p>
                  <p className="mt-1 text-sm font-medium text-txt">{item.v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="mx-auto w-full max-w-[500px]">
            <div className="hero-yellow rounded-3xl p-7">
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase opacity-70">samet nazli</p>
              <h2 className="mt-3 max-w-[15rem] text-4xl leading-[0.95] font-semibold tracking-tight sm:text-5xl">
                Artwork built to carry mood.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed opacity-80 sm:text-base">
                Most of my work is commission-based, but the personal studies matter too.
                They shape how I handle faces, framing, light, and the kind of color tension
                that makes a piece feel alive.
              </p>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {sideCards.map((c) => (
                <div key={c.k} className="card rounded-2xl p-5">
                  <p className="font-mono text-[10px] tracking-widest text-muted uppercase">{c.k}</p>
                  <p className="mt-2 text-sm leading-relaxed text-txt">{c.v}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="ticker-mask relative mt-16 overflow-x-clip py-4">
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
