import { useMemo, useState } from "react";
import { briefGroups, contact, totalBriefFields } from "../content";
import { Reveal, SectionTitle } from "./ui";

const STORE = "samet-commission-brief-v1";

type Answers = Record<string, string>;

function load(): Answers {
  try {
    return JSON.parse(localStorage.getItem(STORE) || "{}");
  } catch {
    return {};
  }
}

export default function Brief() {
  const [a, setA] = useState<Answers>(load);
  const [copied, setCopied] = useState(false);

  const filled = briefGroups
    .flatMap((g) => g.fields)
    .filter((f) => (a[f.id] ?? "").trim().length > 0).length;

  const pct = Math.round((filled / totalBriefFields) * 100);

  const summary = useMemo(() => {
    const lines: string[] = [
      "# Samet Nazli Commission Brief",
      "",
      `X: ${contact.primaryHandle} (${contact.primaryHref})`,
      `Discord: ${contact.discord}`,
      "",
    ];
    briefGroups.forEach((g) => {
      lines.push(`## ${g.title}`);
      g.fields.forEach((f) => {
        const v = (a[f.id] ?? "").trim();
        lines.push(`- ${f.label}: ${v || "— (empty)"}`);
      });
      lines.push("");
    });
    return lines.join("\n");
  }, [a]);

  const persist = (next: Answers) => {
    setA(next);
    localStorage.setItem(STORE, JSON.stringify(next));
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = summary;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const download = () => {
    const blob = new Blob([summary], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "samet-commission-brief.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="brief" className="section-violet pattern-rings relative py-20 sm:py-28">
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionTitle
          kicker="commission brief"
          title="You can use this brief to explain the piece clearly"
          sub="You can fill this out, copy the summary, and send it through X DM or Discord. That usually makes direction, timing, and expectations much easier to understand early on."
        />

        <Reveal>
          <div className="panel panel-violet mb-10 rounded-3xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted">
                <span className="font-display text-xl font-semibold text-txt">{pct}%</span> complete · {filled}/{totalBriefFields} fields filled
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={copy}
                  disabled={filled === 0}
                  className={`rounded-2xl px-4 py-2.5 text-sm font-semibold transition ${
                    filled === 0
                      ? "cursor-not-allowed border border-line text-muted"
                      : "bg-accent text-onaccent hover:opacity-90"
                  }`}
                >
                  {copied ? "✓ Copied" : "Copy summary"}
                </button>
                <button
                  onClick={download}
                  disabled={filled === 0}
                  className="panel panel-blue rounded-2xl px-4 py-2.5 text-sm font-semibold transition hover:border-accent disabled:opacity-40"
                >
                  Download .txt
                </button>
                <button
                  onClick={() => {
                    setA({});
                    localStorage.removeItem(STORE);
                  }}
                  className="rounded-2xl px-3 py-2.5 text-sm text-muted transition hover:text-txt"
                >
                  Clear
                </button>
              </div>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/7">
              <div
                className="h-full rounded-full bg-accent transition-all duration-500"
                style={{ width: `${Math.max(2, pct)}%` }}
              />
            </div>
            <p className="mt-3 font-mono text-[11px] leading-relaxed text-muted">
              Everything stays in your browser until you choose to copy it and send it.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {briefGroups.map((g, gi) => {
            const tones = ["panel-violet", "panel-blue", "panel-green"];
            return (
              <Reveal key={g.id} delay={gi * 90}>
                <div className={`panel ${tones[gi % tones.length]} h-full rounded-3xl p-5`}>
                  <h3 className="font-display text-lg font-semibold text-txt">{g.title}</h3>
                  <p className="mt-1 mb-5 text-sm text-muted">{g.hint}</p>
                  <div className="space-y-4">
                    {g.fields.map((f) => {
                      const value = a[f.id] ?? "";
                      const done = value.trim().length > 0;
                      const common =
                        "w-full rounded-2xl border bg-white/6 px-3.5 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-accent";
                      const border = done ? "border-accent/70" : "border-white/10";
                      return (
                        <label key={f.id} className="block">
                          <span className="mb-1.5 flex items-center gap-2 text-xs font-medium text-txt">
                            {f.label}
                            {f.required && <span className="text-accent">*</span>}
                            {done && <span className="text-accent">✓</span>}
                          </span>

                          {f.type === "text" ? (
                            <input
                              value={value}
                              placeholder={f.placeholder}
                              onChange={(e) => persist({ ...a, [f.id]: e.target.value })}
                              className={`${common} ${border}`}
                            />
                          ) : f.type === "textarea" ? (
                            <textarea
                              value={value}
                              rows={f.id === "refs" || f.id === "characters" ? 4 : 3}
                              placeholder={f.placeholder}
                              onChange={(e) => persist({ ...a, [f.id]: e.target.value })}
                              className={`${common} ${border} resize-y`}
                            />
                          ) : (
                            <select
                              value={value}
                              onChange={(e) => persist({ ...a, [f.id]: e.target.value })}
                              className={`${common} ${border}`}
                            >
                              <option value="">Select…</option>
                              {(f.options ?? []).map((o) => (
                                <option key={o} value={o}>
                                  {o}
                                </option>
                              ))}
                            </select>
                          )}
                        </label>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="panel panel-green rounded-3xl p-6">
              <p className="font-display text-lg font-semibold text-txt">Clarity helps the work</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                You can make the whole process easier by sharing the game, the mood, the key references, and the color direction early on.
              </p>
            </div>
            <a
              href={contact.primaryHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-accent px-6 py-4 text-center text-sm font-semibold text-onaccent transition hover:opacity-90"
            >
              Open X DM ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
