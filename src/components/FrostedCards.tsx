import { BarChart3, Check, Layers, MessageCircle, Sparkles, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { cn } from "@/utils/cn";
import { copyText } from "@/utils/clipboard";

function FrostCard({
  blob,
  chip,
  icon: Icon,
  title,
  children,
  delay,
}: {
  blob: string;
  chip: string;
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  delay: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="group relative h-full">
        <div
          aria-hidden
          className={cn(
            "blob-a absolute -inset-6 rounded-[2.5rem] opacity-70 blur-2xl transition duration-700 group-hover:opacity-100 group-hover:blur-3xl",
            blob
          )}
        />
        <div className="frost relative flex h-full min-h-[270px] flex-col rounded-[1.75rem] border border-white/25 p-6 md:p-7">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/90 ring-1 ring-white/20">
              {chip}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/20">
              <Icon className="h-4 w-4" />
            </span>
          </div>
          <h3 className="mt-6 font-display text-2xl uppercase text-white md:text-3xl">{title}</h3>
          <div className="mt-3 text-sm leading-relaxed text-white/80">{children}</div>
        </div>
      </div>
    </Reveal>
  );
}

const menu = [
  "Game thumbnails & banners",
  "Icons and in-game billboards",
  "Character & item art",
  "Social card posts for X",
];

const numbers = [
  { v: "268", l: "posts on X" },
  { v: "1,294", l: "followers" },
  { v: "2016", l: "on Roblox since" },
  { v: "10+", l: "games dressed" },
];

export default function FrostedCards() {
  return (
    <section id="cards" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-6 md:py-28">
      <Reveal>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ember">
              02 · Frosted cards
            </p>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] text-cream md:text-6xl">
              Soft panels over
              <br />
              <span className="text-lust">loud</span> <span className="font-serif normal-case italic text-ember">color.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-white/50">
            The card style I post on X, rebuilt live on this page — each panel is translucent
            with a heavy backdrop blur, floating on its own animated gradient. Green, purple,
            blue, ember: every card keeps its own color.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-7 md:grid-cols-2 md:gap-9">
        <FrostCard
          blob="bg-gradient-to-br from-neon via-emerald-400 to-lagoon"
          chip="Status"
          icon={Sparkles}
          title="Commissions are open"
          delay={0}
        >
          <p>
            Thumbnails, banners, icons &amp; character art for your Roblox game. A few slots
            left this month — first come, first drawn.
          </p>
          <button
            onClick={() => copyText("sametto", "Discord handle")}
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink transition hover:bg-neon"
          >
            <MessageCircle className="h-4 w-4" />
            Discord — sametto
          </button>
        </FrostCard>

        <FrostCard
          blob="bg-gradient-to-br from-violet-400 via-purple-500 to-fuchsia-600"
          chip="What I make"
          icon={Layers}
          title="The menu"
          delay={90}
        >
          <ul className="mt-1 space-y-2">
            {menu.map((f) => (
              <li key={f} className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-white" />
                {f}
              </li>
            ))}
          </ul>
        </FrostCard>

        <FrostCard
          blob="bg-gradient-to-br from-sky-400 via-blue-500 to-lagoon"
          chip="By the numbers"
          icon={BarChart3}
          title="A decade of drawing"
          delay={0}
        >
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5">
            {numbers.map((n) => (
              <div key={n.l}>
                <p className="font-display text-3xl text-white md:text-4xl">{n.v}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-white/60">
                  {n.l}
                </p>
              </div>
            ))}
          </div>
        </FrostCard>

        <FrostCard
          blob="bg-gradient-to-br from-ember via-lust to-rose-700"
          chip="Say hi"
          icon={MessageCircle}
          title="Find me here"
          delay={90}
        >
          <div className="mt-4 space-y-2">
            <button
              onClick={() => copyText("sametto", "Discord handle")}
              className="flex w-full items-center justify-between rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/25"
            >
              <span className="font-mono text-white/70">Discord</span>
              <span className="font-mono">sametto — tap to copy</span>
            </button>
            <a
              href="https://x.com/_SametNazli"
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-between rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/25"
            >
              <span className="font-mono text-white/70">X · main</span>
              <span className="font-mono">@_SametNazli</span>
            </a>
            <a
              href="https://x.com/_ssametto"
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-between rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/25"
            >
              <span className="font-mono text-white/70">X · alt</span>
              <span className="font-mono">@_ssametto</span>
            </a>
          </div>
        </FrostCard>
      </div>
    </section>
  );
}
