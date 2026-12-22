import { ArrowUpRight, AtSign, Heart, SwatchBook } from "lucide-react";
import Reveal from "./Reveal";
import { cn } from "@/utils/cn";

const miniPalette = [
  { name: "Burnt Orange", hex: "#FE7E3C" },
  { name: "Lust", hex: "#E4201B" },
  { name: "Copper", hex: "#61413C" },
  { name: "Blue Lagoon", hex: "#0E6873" },
  { name: "Black Pearl", hex: "#1A2C30" },
];

const works = [
  { img: "/images/work-red.jpg", title: "Ember Wraith", tag: "Thumbnail", likes: 13, span: "col-span-2 row-span-2" },
  { img: "/images/work-neon.jpg", title: "Neon Ronin", tag: "Thumbnail", likes: 41 },
  { img: "/images/work-orange.jpg", title: "Dustline", tag: "Banner", likes: 27 },
  { img: "/images/work-blue.jpg", title: "Lagoon Deep", tag: "Game art", likes: 19 },
  { img: "/images/work-purple.jpg", title: "Violet Select", tag: "UI art", likes: 33 },
  { img: "/images/work-copper.jpg", title: "Copper Gulch", tag: "Poster", likes: 22 },
];

function WorkTile({ w }: { w: (typeof works)[number] }) {
  return (
    <Reveal className={cn("block h-full", w.span)}>
      <a
        href="https://x.com/_SametNazli"
        target="_blank"
        rel="noreferrer"
        className="group relative block h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-pearl transition hover:border-ember/50"
      >
        <img
          src={w.img}
          alt={`${w.title} — ${w.tag} artwork`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/10 transition group-hover:via-black/0" />
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-white/85 ring-1 ring-white/10 backdrop-blur-md md:text-[10px]">
          {w.tag}
        </span>
        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white/85 ring-1 ring-white/10 backdrop-blur-md">
          <Heart className="h-3 w-3 fill-lust text-lust" />
          {w.likes}
        </span>
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
          <h3 className="font-display text-lg uppercase tracking-wide text-cream md:text-2xl">
            {w.title}
          </h3>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-cream opacity-0 transition group-hover:opacity-100" />
        </div>
      </a>
    </Reveal>
  );
}

function PaletteTile() {
  return (
    <Reveal className="h-full">
      <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-pearl p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-black/40 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-white/85 ring-1 ring-white/10">
            X post
          </span>
          <SwatchBook className="h-4 w-4 text-ember" />
        </div>
        <div className="space-y-1.5">
          {miniPalette.map((c) => (
            <div key={c.hex} className="flex items-center gap-2">
              <span
                className="h-3.5 w-3.5 shrink-0 rounded-full ring-1 ring-white/20"
                style={{ backgroundColor: c.hex }}
              />
              <span className="font-serif text-sm text-cream/90">{c.name}</span>
              <span className="ml-auto font-mono text-[9px] text-white/40">{c.hex}</span>
            </div>
          ))}
        </div>
        <p className="font-mono text-[9px] uppercase tracking-widest text-white/35">
          the palette post
        </p>
      </div>
    </Reveal>
  );
}

function FrostTile() {
  return (
    <Reveal className="h-full">
      <div className="relative h-full overflow-hidden rounded-2xl border border-white/10">
        <div aria-hidden className="blob-a absolute -left-8 -top-10 h-40 w-40 rounded-full bg-neon/60 blur-2xl" />
        <div aria-hidden className="blob-b absolute -bottom-12 -right-8 h-44 w-44 rounded-full bg-lagoon blur-2xl" />
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/50 blur-2xl"
        />
        <span className="absolute left-3 top-3 z-10 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-white/85 ring-1 ring-white/10 backdrop-blur-md">
          X post
        </span>
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="frost w-full max-w-[190px] rounded-2xl border border-white/30 p-4">
            <p className="font-mono text-[9px] uppercase tracking-widest text-white/70">card no. 04</p>
            <p className="mt-1 font-display text-4xl text-white">34°</p>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
              <div className="h-full w-2/3 rounded-full bg-white/80" />
            </div>
            <p className="mt-2 font-mono text-[9px] text-white/60">blur 24px · sat 160%</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function XTile() {
  return (
    <Reveal className="h-full">
      <a
        href="https://x.com/_SametNazli"
        target="_blank"
        rel="noreferrer"
        className="group flex h-full flex-col justify-between rounded-2xl bg-lust p-4 text-ink transition hover:bg-[#f23a34]"
      >
        <span className="font-mono text-[9px] font-bold uppercase tracking-widest md:text-[10px]">
          268 posts
        </span>
        <div>
          <AtSign className="h-6 w-6" />
          <p className="mt-2 font-display text-xl uppercase leading-[0.95] md:text-2xl">
            See them
            <br />
            all on X
          </p>
        </div>
        <span className="flex items-center gap-1 font-mono text-[9px] font-bold uppercase tracking-widest md:text-[10px]">
          @_SametNazli
          <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </a>
    </Reveal>
  );
}

export default function Works() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-6 md:py-28">
      <Reveal>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ember">
              01 · Selected work
            </p>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] text-cream md:text-6xl">
              Made for <span className="text-lust">games</span>.
              <br />
              Posted for <span className="font-serif normal-case italic text-ember">people</span>.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-white/50">
            Client art for Roblox developers mixed with posts from my X — thumbnails, banners,
            palettes and card experiments. Tap a piece to see more on X.
          </p>
        </div>
      </Reveal>

      <div className="grid auto-rows-[168px] grid-cols-2 gap-3 md:auto-rows-[215px] md:grid-cols-4 md:gap-4">
        <WorkTile w={works[0]} />
        <PaletteTile />
        <WorkTile w={works[1]} />
        <FrostTile />
        <WorkTile w={works[2]} />
        <WorkTile w={works[3]} />
        <WorkTile w={works[4]} />
        <WorkTile w={works[5]} />
        <XTile />
      </div>
    </section>
  );
}
