import { about, services, skills, styleNotes } from "../content";
import { Counter, Reveal, SectionTitle } from "./ui";

const skillTones = ["panel-cream", "panel-cream", "panel-cream", "panel-cream"];
const noteTones = ["panel-cream", "panel-cream", "panel-cream", "panel-cream"];
const serviceTones = ["panel-cream", "panel-cream", "panel-cream", "panel-cream"];

export default function About() {
  return (
    <>
      <section id="about" className="section-cream pattern-rings relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle
            kicker={about.kicker}
            title={about.title}
            sub="This is the side of the portfolio that explains what keeps repeating across the work: close faces, stronger color pressure, and images that try to carry a mood fast." 
          />

          <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="space-y-5">
              {about.body.map((p, i) => (
                <Reveal key={i} delay={i * 90}>
                  <p className="leading-relaxed text-muted">
                    {i === 0 ? (
                      <span className="float-left mr-3 mt-1 font-display text-5xl leading-none font-semibold text-accent">
                        {p.charAt(0)}
                      </span>
                    ) : null}
                    {i === 0 ? p.slice(1) : p}
                  </p>
                </Reveal>
              ))}

              <Reveal delay={260}>
                <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
                  {about.stats.map((s, i) => (
                    <div key={s.label} className={`${noteTones[i % noteTones.length]} rounded-2xl p-4`}>
                      <Counter to={s.value} suffix={s.suffix} />
                      <p className="mt-1 font-mono text-[10px] tracking-widest text-muted uppercase">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="space-y-3">
              {skills.map((g, i) => (
                <Reveal key={g.group} delay={i * 70}>
                  <div className={`${skillTones[i % skillTones.length]} rounded-2xl p-5 transition hover:border-accent/70`}>
                    <p className="font-mono text-[10px] tracking-widest text-accent uppercase">
                      {g.group}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {g.items.map((it) => (
                        <span
                          key={it}
                          className="rounded-xl border border-black/8 bg-black/4 px-2.5 py-1.5 text-xs text-muted"
                        >
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-cream pattern-threads relative border-t border-black/8 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle
            kicker="visual DNA"
            title="Four things that keep showing up in my work"
            sub="These are the tendencies that make the work feel like mine, even when the subject matter changes from post to post."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {styleNotes.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className={`${noteTones[i % noteTones.length]} h-full rounded-3xl p-5`}>
                  <p className="font-display text-lg font-semibold text-txt">{item.title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-cream pattern-zig relative border-t border-black/8 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle
            kicker="services"
            title="What I usually make"
            sub="Most of these pieces are for Roblox developers, but the same visual thinking also feeds social posts, personal releases, and more presentation-led studies."
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className={`${serviceTones[i % serviceTones.length]} h-full rounded-3xl p-5 transition hover:-translate-y-1 hover:border-accent/70`}>
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-black/6 text-2xl">
                    {s.icon}
                  </div>
                  <h3 className="font-display text-base font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
