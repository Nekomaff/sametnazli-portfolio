import Reveal from "./Reveal";
import Location from "./Location";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 md:px-6 md:py-32">
      <div className="grid gap-10 md:grid-cols-[220px_1fr]">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ember md:sticky md:top-28">
            03 · About
          </p>
        </Reveal>
        <div>
          <Reveal>
            <p className="max-w-3xl text-2xl font-medium leading-snug text-cream md:text-4xl">
              I&apos;m <span className="font-serif italic text-ember">Samet</span>, a 2D Roblox
              artist based in <Location />. I switched from GFX to hand-drawn 2D art in{" "}
              <span className="font-semibold text-neon">2020</span> and draw thumbnails,
              banners, icons, and character art for developers.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            <Fact k="On Roblox since" delay={0}>
              Oct 2016
            </Fact>
            <Fact k="Based in" delay={70}>
              <Location />
              <span className="mt-0.5 block text-xs font-normal text-white/40">(lit. Blacksmiths)</span>
            </Fact>
            <Fact k="Discord" delay={140}>
              sametto
            </Fact>
            <Fact k="Alt account" delay={210}>
              @_ssametto
            </Fact>
          </div>
        </div>
      </div>
    </section>
  );
}

function Fact({ k, delay, children }: { k: string; delay: number; children: React.ReactNode }) {
  return (
    <Reveal delay={delay}>
      <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-ember/40">
        <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">{k}</p>
        <p className="mt-2 font-semibold text-cream">{children}</p>
      </div>
    </Reveal>
  );
}
