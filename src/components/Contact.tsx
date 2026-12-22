import { useState } from "react";
import { contact, socials } from "../content";
import { Reveal, SectionTitle } from "./ui";
import { Icon } from "./icons";

const tips = [
  "You can explain the game, the character, or the scene as clearly as possible.",
  "You can share references instead of trying to describe everything from memory.",
  "You can mention whether it is for a thumbnail, banner, promo post, or something else.",
  "You can include deadline and budget range if you want the conversation to move faster.",
];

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

  const accounts = [
    { k: "main account", handle: contact.primaryHandle, href: contact.primaryHref, icon: "x" as const },
    { k: "alt account", handle: contact.altHandle, href: contact.altHref, icon: "at" as const },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionTitle
          kicker="contact"
          title="You can reach me most easily through DM"
          sub="If you already know what you want, you can send the brief through X or Discord. More context usually means a faster and clearer conversation."
        />

        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="card h-full rounded-2xl p-6 sm:p-7">
              <p className="font-mono text-[10px] tracking-[0.22em] text-muted uppercase">best way to reach me</p>
              <h3 className="mt-3 max-w-md text-3xl leading-tight font-semibold tracking-tight text-balance text-txt sm:text-4xl">
                You can send the brief first, then message me on X or Discord.
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">{contact.contactNote}</p>

              <div className="mt-8 border-t border-line">
                {accounts.map((acc) => (
                  <a
                    key={acc.k}
                    href={acc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 border-b border-line py-4"
                  >
                    <span className="flex items-center gap-3">
                      <Icon name={acc.icon} className="text-muted" />
                      <span>
                        <span className="block font-mono text-[10px] tracking-widest text-muted uppercase">{acc.k}</span>
                        <span className="mt-0.5 block font-semibold text-txt">{acc.handle}</span>
                      </span>
                    </span>
                    <Icon name="arrow-up-right" className="text-muted transition group-hover:text-accent" />
                  </a>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={copyDiscord}
                  className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-onaccent transition hover:opacity-90"
                >
                  {copied ? "Discord copied ✓" : `Copy Discord: ${contact.discord}`}
                </button>
                <a
                  href={contact.primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-line px-5 py-3 text-sm font-semibold text-txt transition hover:border-line-hover"
                >
                  Open X profile ↗
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col gap-4">
              <div className="card rounded-2xl p-6">
                <p className="font-mono text-[10px] tracking-widest text-muted uppercase">what usually helps</p>
                <ul className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-muted">
                  {tips.map((t) => (
                    <li key={t} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card rounded-2xl px-6 pt-6 pb-2">
                <p className="font-mono text-[10px] tracking-widest text-muted uppercase">elsewhere</p>
                <ul className="mt-2">
                  {socials.map((s) => (
                    <li key={s.label} className="border-b border-line last:border-b-0">
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 py-3.5 text-sm"
                      >
                        <span className="flex items-center gap-3">
                          <Icon name={s.icon} className="text-muted" />
                          <span className="font-medium text-txt">{s.label}</span>
                          <span className="text-muted">{s.handle}</span>
                        </span>
                        <Icon name="arrow-up-right" size={14} className="text-muted transition group-hover:text-accent" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card rounded-2xl p-6">
                <p className="text-lg font-semibold text-txt">A clearer brief usually helps more than a longer one</p>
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
