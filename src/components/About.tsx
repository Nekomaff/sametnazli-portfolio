import Reveal from "./Reveal";

const facts = [
  { k: "On Roblox since", v: "Oct 2016" },
  { k: "Based in", v: "Demirci, Türkiye" },
  { k: "Discord", v: "sametto" },
  { k: "Alt account", v: "@_ssametto" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 md:px-6 md:py-32">
      <div className="grid gap-10 md:grid-cols-[220px_1fr]">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ember md:sticky md:top-28">
            05 · About
          </p>
        </Reveal>
        <div>
          <Reveal>
            <p className="max-w-3xl text-2xl font-medium leading-snug text-cream md:text-4xl">
              I&apos;m <span className="font-serif italic text-ember">Samet</span> — a Roblox
              artist from Demirci, Türkiye. Since{" "}
              <span className="font-semibold text-neon">2016</span> I&apos;ve drawn mostly for
              developers: thumbnails, banners, icons and character art that make a game look
              like it belongs on the front page. When I&apos;m not working on a game, I post{" "}
              <span className="font-serif italic text-ember">frosted cards</span>, palettes and
              little UI experiments on X.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {facts.map((f, i) => (
              <Reveal key={f.k} delay={i * 70}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-ember/40">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                    {f.k}
                  </p>
                  <p className="mt-2 font-semibold text-cream">{f.v}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
