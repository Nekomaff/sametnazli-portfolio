import { useMemo, useRef, useState, useEffect } from "react";
import { AtSign, Check, Copy, MessageCircle } from "lucide-react";
import Reveal from "./Reveal";
import { copyText } from "@/utils/clipboard";
import { cn } from "@/utils/cn";

const types = [
  { label: "Thumbnail", phrase: "a thumbnail" },
  { label: "Icon", phrase: "an icon" },
];

const steps = [
  "Copy the message.",
  "Add sametto as a friend on Discord.",
  "Paste it and send. You can add reference pictures there.",
];

const inputClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-cream placeholder:text-white/30 outline-none transition focus:border-ember/60";

function useCopied() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const flash = () => {
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  };
  return [copied, flash] as const;
}

export default function Contact() {
  const [preset, setPreset] = useState<string | null>(types[0].label);
  const [custom, setCustom] = useState("");
  const [game, setGame] = useState("");
  const [idea, setIdea] = useState("");
  const [deadline, setDeadline] = useState("");
  const [messageCopied, flashMessage] = useCopied();
  const [nameCopied, flashName] = useCopied();

  const message = useMemo(() => {
    const phrase =
      types.find((t) => t.label === preset)?.phrase ?? (custom.trim() || "custom artwork");
    const parts = [`Hey Samet! I'd like to commission ${phrase} for ${game.trim() || "my Roblox game"}.`];
    if (idea.trim()) parts.push(`What I have in mind: ${idea.trim()}`);
    if (deadline.trim()) parts.push(`I need it ${deadline.trim()}.`);
    parts.push("Are you free, and what would it cost?");
    return parts.join("\n\n");
  }, [preset, custom, game, idea, deadline]);

  const copyMessage = async () => {
    if (await copyText(message, undefined, true)) flashMessage();
  };

  const copyUsername = async () => {
    const ok = await copyText("sametto", undefined, true);
    if (!ok) return;
    flashName();
    window.open("https://discord.com/channels/@me", "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative overflow-hidden px-4 py-24 md:px-6 md:py-32">
      <div aria-hidden className="blob-a pointer-events-none absolute -bottom-40 left-1/2 h-[460px] w-[620px] -translate-x-1/2 rounded-full bg-lust/20 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <span id="contact" className="block scroll-mt-24" />
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ember">04 · Contact</p>
          <h2 className="mt-4 font-display text-[12vw] uppercase leading-[0.92] text-cream sm:text-7xl md:text-8xl">
            Here&apos;s where to
            <br />
            <span className="font-serif normal-case italic text-lust">find me.</span>
          </h2>
        </Reveal>

        <Reveal delay={100} className="mt-12">
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                What do you need?
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Type of work">
                {types.map((t) => (
                  <button
                    key={t.label}
                    type="button"
                    role="radio"
                    aria-checked={preset === t.label}
                    onClick={() => setPreset(t.label)}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-semibold transition",
                      preset === t.label
                        ? "bg-lust text-white"
                        : "bg-white/5 text-white/70 ring-1 ring-white/15 hover:bg-white/10"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
                <input
                  type="text"
                  value={custom}
                  onChange={(e) => {
                    setCustom(e.target.value);
                    setPreset(null);
                  }}
                  onFocus={() => setPreset(null)}
                  placeholder="Other"
                  aria-label="Something else you need"
                  className={cn(
                    "min-w-0 flex-1 basis-40 rounded-full bg-white/5 px-4 py-2 text-sm font-semibold text-white/70 outline-none ring-1 transition placeholder:text-white/40 hover:bg-white/10 focus:ring-ember/70",
                    custom.trim() && preset === null ? "text-cream ring-ember/70" : "ring-white/15"
                  )}
                />
              </div>

              <div className="mt-6 space-y-5">
                <label className="block font-mono text-[10px] uppercase tracking-widest text-white/45">
                  Name of the game
                  <input
                    value={game}
                    onChange={(e) => setGame(e.target.value)}
                    placeholder="e.g. Fighters Arena"
                    className={cn(inputClass, "font-body text-sm normal-case tracking-normal")}
                  />
                </label>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-white/45">
                  What should be in the picture?
                  <textarea
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    rows={3}
                    placeholder="Pose, characters, lighting, references..."
                    className={cn(inputClass, "resize-none font-body text-sm normal-case tracking-normal")}
                  />
                </label>
                <label className="block font-mono text-[10px] uppercase tracking-widest text-white/45">
                  When do you need it?
                  <input
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    placeholder="e.g. Friday / no rush"
                    className={cn(inputClass, "font-body text-sm normal-case tracking-normal")}
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-col">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                Your message
              </p>
              <div className="mt-3 flex-1 rounded-2xl border border-white/10 bg-[#0B0B0D] p-5">
                <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                  <MessageCircle className="h-4 w-4 text-lust" />
                  <span className="font-mono text-xs text-white/60">DM to sametto</span>
                </div>
                <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-cream/90" aria-live="polite">
                  {message}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={copyMessage}
                  className="flex items-center gap-2 rounded-full bg-lust px-6 py-3 text-sm font-bold text-white transition hover:bg-[#f23a34]"
                >
                  {messageCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {messageCopied ? "Copied" : "Copy the message"}
                </button>
                <button
                  type="button"
                  onClick={copyUsername}
                  className="flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-bold text-ink transition hover:bg-ember"
                >
                  {nameCopied ? <Check className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
                  {nameCopied ? "Copied" : "Copy username"}
                </button>
              </div>

              <ol className="mt-5 list-inside list-decimal space-y-1.5 text-sm leading-relaxed text-white/60 marker:font-mono marker:text-ember">
                {steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
                <a
                  href="https://x.com/_SametNazli"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-white/60 underline decoration-white/20 underline-offset-4 transition hover:text-cream"
                >
                  <AtSign className="h-3.5 w-3.5" />
                  X (@_SametNazli)
                </a>
                <a
                  href="https://x.com/_ssametto"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-white/60 underline decoration-white/20 underline-offset-4 transition hover:text-cream"
                >
                  <AtSign className="h-3.5 w-3.5" />
                  Alt (@_ssametto)
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
