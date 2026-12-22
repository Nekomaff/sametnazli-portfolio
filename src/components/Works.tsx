import { useState } from "react";
import { ArrowUpRight, AtSign, Heart } from "lucide-react";
import Reveal from "./Reveal";
import Lightbox from "./Lightbox";
import { cn } from "@/utils/cn";

export type Work = {
  img: string;
  title: string;
  tag: string;
  note?: string;
  likes?: number | null;
  link?: string;
  scrim?: boolean;
  span?: string;
};

const works: Work[] = [
  {
    img: "/images/work-red.jpg",
    title: "FIGHTERS ARENA",
    tag: "THUMBNAIL",
    span: "col-span-2 row-span-2",
  },
  {
    img: "/images/work-neon.jpg",
    title: "KAIDO",
    tag: "THUMBNAIL",
    note: "(FOR SALE)",
    link: "https://x.com/_SametNazli/status/2093817088427069578",
  },
  {
    img: "/images/work-orange.jpg",
    title: "SHADOW RISING",
    tag: "BANNER",
    note: "Unreleased game",
  },
  {
    img: "/images/work-blue.jpg",
    title: "GEAR UP",
    tag: "GAME ART",
    scrim: true,
  },
  { img: "/images/work-purple.jpg", title: "HUNTERS", tag: "COMMISSION" },
  { img: "/images/work-copper.jpg", title: "FIRE FORCE", tag: "THUMBNAIL", span: "col-span-2" },
];

function WorkTile({ w, onOpen }: { w: Work; onOpen: (w: Work) => void }) {
  return (
    <Reveal className={cn("block h-full", w.span)}>
      <button
        type="button"
        onClick={() => onOpen(w)}
        aria-label={`Preview ${w.title}`}
        className="group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-pearl text-left transition hover:border-ember/50"
      >
        <img
          src={w.img}
          alt={`${w.title} — ${w.tag.toLowerCase()} artwork`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
        />
        {w.scrim ? (
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(11,11,13,0.88), transparent 55%)" }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/10 transition group-hover:via-black/0" />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-white/85 ring-1 ring-white/10 backdrop-blur-md md:text-[10px]">
          {w.tag}
        </span>
        {typeof w.likes === "number" && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white/85 ring-1 ring-white/10 backdrop-blur-md">
            <Heart className="h-3 w-3 fill-lust text-lust" />
            {w.likes}
          </span>
        )}
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
          <div>
            <h3 className="font-display text-lg uppercase tracking-wide text-cream md:text-2xl">
              {w.title}
            </h3>
            {w.note && (
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-white/50">
                {w.note}
              </p>
            )}
          </div>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-cream opacity-0 transition group-hover:opacity-100" />
        </div>
      </button>
    </Reveal>
  );
}

function XTile() {
  return (
    <Reveal className="col-span-2 h-full">
      <a
        href="https://x.com/_SametNazli"
        target="_blank"
        rel="noreferrer"
        className="group flex h-full flex-col justify-between rounded-2xl bg-lust p-4 text-ink transition hover:bg-[#f23a34] md:p-5"
      >
        <span className="font-mono text-[9px] font-bold uppercase tracking-widest md:text-[10px]">
          268 posts
        </span>
        <div>
          <AtSign className="h-6 w-6" />
          <p className="mt-2 font-display text-xl uppercase leading-[0.95] md:text-3xl">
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
  const [active, setActive] = useState<Work | null>(null);

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-6 md:py-28">
      <Reveal>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ember">
              01 · Work
            </p>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] text-cream md:text-6xl">
              Selected <span className="font-serif normal-case italic text-ember">work</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-white/50">
            Recent commissions and personal pieces. Click any image to preview.
          </p>
        </div>
      </Reveal>

      <div className="grid auto-rows-[168px] grid-cols-2 gap-3 md:auto-rows-[215px] md:grid-cols-4 md:gap-4">
        {works.map((w) => (
          <WorkTile key={w.title} w={w} onOpen={setActive} />
        ))}
        <XTile />
      </div>

      {active && <Lightbox work={active} onClose={() => setActive(null)} />}
    </section>
  );
}
