import { useState, type MouseEvent } from "react";
import {
  ArrowDown,
  AtSign,
  BadgeCheck,
  CalendarDays,
  MapPin,
  MessageCircle,
} from "lucide-react";
import Reveal from "./Reveal";
import Location from "./Location";
import { copyText } from "@/utils/clipboard";

const chips = [
  { icon: MapPin, label: <Location /> },
  { icon: CalendarDays, label: "Joined October 2016" },
  { icon: AtSign, label: "alt: @_ssametto" },
];

const stats = [
  { n: "268", l: "posts" },
  { n: "176", l: "following" },
  { n: "1,294", l: "followers" },
];

export default function Hero() {
  const [glow, setGlow] = useState({ x: 72, y: 18 });

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setGlow({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  return (
    <section id="top" onMouseMove={handleMove} className="relative overflow-hidden px-4 pt-28 md:px-6 md:pt-36">
      {/* ambient color fields */}
      <div aria-hidden className="blob-a pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-ember/25 blur-[120px]" />
      <div aria-hidden className="blob-b pointer-events-none absolute left-[-12%] top-64 h-[380px] w-[380px] rounded-full bg-lust/20 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 right-1/3 h-[300px] w-[300px] rounded-full bg-lagoon/25 blur-[110px]" />
      {/* cursor-follow glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(560px circle at ${glow.x}% ${glow.y}%, rgba(254,126,60,0.14), transparent 65%)`,
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ember">
            Samet Nazli · @_SametNazli
          </p>
          <h1 className="mt-4 max-w-5xl font-display text-[11.5vw] uppercase leading-[0.95] text-cream sm:text-6xl md:text-7xl lg:text-8xl">
              Thumbnails, banners,
         <br />
         and character art
          <br />
         for{" "}
            <span className="font-serif normal-case italic text-ember">Roblox.</span>
          </h1>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-md text-sm leading-relaxed text-white/55 md:text-base">
              Freelance 2D artist since 2016. DM sametto on Discord for commissions.
            </p>
            <a
              href="#work"
              className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-white/60 transition hover:text-cream"
            >
              scroll for work
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </a>
          </div>
        </Reveal>

        {/* profile card */}
        <Reveal delay={150} className="mt-12 md:mt-16">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/50">
            <div className="relative h-52 md:h-72">
              <img
                src="/images/banner.jpg"
                alt="Original dark fantasy banner artwork"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pearl-deep via-pearl-deep/10 to-pearl-deep/30" />
            </div>

            <div className="relative px-5 pb-7 md:px-8 md:pb-9">
              <img
                src="/images/avatar.png"
                alt="Anime-style avatar portrait of Samet"
                className="-mt-14 h-28 w-28 rounded-full border border-white/25 object-cover object-top shadow-xl ring-4 ring-pearl-deep md:-mt-20 md:h-36 md:w-36"
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-4xl uppercase text-cream md:text-5xl">Samet</h2>
                    <BadgeCheck className="h-6 w-6 fill-lagoon text-pearl-deep" />
                  </div>
                  <p className="mt-1 font-mono text-sm text-white/50">@_SametNazli · 268 posts</p>
                </div>
                <a
                  href="https://x.com/_SametNazli"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-cream px-6 py-2.5 text-sm font-bold text-ink transition hover:bg-ember"
                >
                  Follow
                </a>
              </div>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base">
                <span className="font-semibold text-cream">Roblox artist</span> drawing for
                developers — <span className="font-semibold text-neon">commissions are open</span>.
                Thumbnails, banners, icons &amp; character art for games.
              </p>
              <p className="mt-2 text-sm text-white/60">
                Commissions &amp; questions → Discord:{" "}
                <button
                  onClick={() => copyText("sametto", "Discord handle")}
                  className="font-mono font-bold text-ember underline decoration-ember/40 underline-offset-4 transition hover:text-cream"
                >
                  sametto
                </button>{" "}
                · Alt account:{" "}
                <a
                  href="https://x.com/_ssametto"
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono font-bold text-lagoon underline decoration-lagoon/40 underline-offset-4 transition hover:text-cream"
                >
                  @_ssametto
                </a>
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {chips.map((c, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white/60 ring-1 ring-white/10"
                  >
                    <c.icon className="h-3.5 w-3.5 text-ember" />
                    {c.label}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-5">
                {stats.map((s) => (
                  <div key={s.l}>
                    <p className="font-display text-2xl text-cream">{s.n}</p>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">{s.l}</p>
                  </div>
                ))}
                <div className="ml-auto flex flex-wrap gap-3">
                  <a
                    href="#commissions"
                    className="flex items-center gap-2 rounded-full bg-lust px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#f23a34]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Commission me
                  </a>
                  <a
                    href="#work"
                    className="rounded-full px-5 py-2.5 text-sm font-bold text-cream ring-1 ring-white/20 transition hover:bg-white/10"
                  >
                    See the work
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
