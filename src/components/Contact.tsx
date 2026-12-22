import { useState } from "react";
import { contact, socials } from "../content";
import { Reveal, SectionTitle } from "./ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(contact.discord);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section-green pattern-threads relative border-t border-white/8 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          kicker="contact"
          title="You can reach me most easily through DM"
          sub="If you already know what you want, you can send the brief through X or Discord. More context usually means a faster and clearer conversation."
        />

        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="panel panel-green relative overflow-hidden rounded-[2rem] p-4 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
              <div className="panel panel-blue rounded-[1.6rem] p-6 sm:p-7">
                <p className="font-mono text-[10px] tracking-[0.22em] text-white/60 uppercase">
                  best way to reach me
                </p>
                <h3 className="mt-3 max-w-md font-display text-3xl leading-tight font-semibold text-white sm:text-4xl">
                  You can send the brief first, then message me on X or Discord.
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/72 sm:text-base">
                  {contact.contactNote}
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <a
                    href={contact.primaryHref}
                    target="_blank"
                    rel="noreferrer"
                    className="panel panel-red rounded-2xl px-4 py-4 text-white transition hover:border-accent"
                  >
                    <p className="font-mono text-[10px] tracking-widest text-white/55 uppercase">
                      main account
                    </p>
                    <p className="mt-1 font-semibold">{contact.primaryHandle}</p>
                  </a>
                  <a
                    href={contact.altHref}
                    target="_blank"
                    rel="noreferrer"
                    className="panel panel-violet rounded-2xl px-4 py-4 text-white transition hover:border-accent"
                  >
                    <p className="font-mono text-[10px] tracking-widest text-white/55 uppercase">
                      alt account
                    </p>
                    <p className="mt-1 font-semibold">{contact.altHandle}</p>
                  </a>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    onClick={copyDiscord}
                    className="rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-onaccent transition hover:opacity-90"
                  >
                    {copied ? "Discord copied ✓" : `Copy Discord: ${contact.discord}`}
                  </button>
                  <a
                    href={contact.primaryHref}
                    target="_blank"
                    rel="noreferrer"
                    className="panel panel-green rounded-2xl px-5 py-3 text-sm font-semibold text-white transition hover:border-accent"
                  >
                    Open X profile ↗
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col gap-4">
              <div className="panel panel-green rounded-3xl p-6">
                <p className="font-mono text-[10px] tracking-widest text-accent uppercase">what usually helps</p>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                  <li>• You can explain the game, the character, or the scene as clearly as possible.</li>
                  <li>• You can share references instead of trying to describe everything from memory.</li>
                  <li>• You can mention whether it is for a thumbnail, banner, promo post, or something else.</li>
                  <li>• You can include deadline and budget range if you want the conversation to move faster.</li>
                </ul>
              </div>

              <div className="panel panel-blue rounded-3xl p-6">
                <p className="font-mono text-[10px] tracking-widest text-accent uppercase">elsewhere</p>
                <div className="mt-4 space-y-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm transition hover:border-accent"
                    >
                      <span className="flex items-center gap-3">
                        <span>{s.icon}</span>
                        <span>
                          <span className="block font-medium text-txt">{s.label}</span>
                          <span className="font-mono text-[11px] text-muted">{s.handle}</span>
                        </span>
                      </span>
                      <span className="text-muted">↗</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="panel panel-violet rounded-3xl p-6">
                <p className="font-display text-lg font-semibold text-txt">A clearer brief usually helps more than a longer one</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  You can keep it short, as long as the purpose, mood, references, and practical details are all there.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
