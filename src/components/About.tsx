import { about, services, skills, styleNotes } from "../content";
import { Counter, Reveal, SectionTitle } from "./ui";
import { Icon } from "./icons";

export default function About() {
  return (
    <>
      <section id="about" className="relative py-20 sm:py-28">
        <div className="container-page">
          <SectionTitle
            kicker={about.kicker}
            title={about.title}
            sub="This is the side of the portfolio that explains what keeps repeating across the work: close faces, stronger color pressure, and images that try to carry a mood fast."
          />

          <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="flex flex-col gap-5">
              {about.body.map((p, i) => (
                <Reveal key={i} delay={i * 90}>
                  <p className="leading-relaxed text-muted">
                    {i === 0 ? (
                      <span className="float-left mt-1 mr-3 text-5xl leading-none font-semibold text-accent">
                        {p.charAt(0)}
                      </span>
                    ) : null}
                    {i === 0 ? p.slice(1) : p}
                  </p>
                </Reveal>
              ))}

              <Reveal delay={260}>
                <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
                  {about.stats.map((s) => (
                    <div key={s.label} className="card rounded-xl p-4">
                      <Counter to={s.value} suffix={s.suffix} />
                      <p className="mt-1 font-mono text-[10px] tracking-widest text-muted uppercase">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="flex flex-col gap-3">
              {skills.map((g, i) => (
                <Reveal key={g.group} delay={i * 70}>
                  <div className="card card-hover rounded-2xl p-5">
                    <p className="font-mono text-[10px] tracking-widest text-muted uppercase">{g.group}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {g.items.map((it) => (
                        <span key={it} className="rounded-lg bg-surface2 px-2.5 py-1.5 text-xs text-txt">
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

      <section className="relative py-20 sm:py-24">
        <div className="container-page">
          <SectionTitle
            kicker="visual DNA"
            title="Four things that keep showing up in my work"
            sub="These are the tendencies that make the work feel like mine, even when the subject matter changes from post to post."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {styleNotes.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="card h-full rounded-2xl p-5">
                  <p className="text-lg font-semibold text-txt">{item.title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-24">
        <div className="container-page">
          <SectionTitle
            kicker="services"
            title="What I usually make"
            sub="Most of these pieces are for Roblox developers, but the same visual thinking also feeds social posts, personal releases, and more presentation-led studies."
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="card card-hover h-full rounded-2xl p-5 hover:-translate-y-1">
                  <div className="mb-4 grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface2 text-muted">
                    <Icon name={s.icon} />
                  </div>
                  <h3 className="text-base font-semibold text-txt">{s.title}</h3>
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
