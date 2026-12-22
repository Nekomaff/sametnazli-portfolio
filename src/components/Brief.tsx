import { useMemo, useState } from "react";
import {
  briefGroups,
  characterCountFrom,
  contact,
  extraCharacterAddOn,
  totalBriefFields,
  type BriefField,
} from "../content";
import { Reveal, SectionTitle } from "./ui";
import { Icon } from "./icons";

const STORE = "samet-commission-brief-v1";

type Answers = Record<string, string>;

function load(): Answers {
  try {
    return JSON.parse(localStorage.getItem(STORE) || "{}");
  } catch {
    return {};
  }
}

const allFields = briefGroups.flatMap((g) => g.fields);

function isFilled(f: BriefField, a: Answers) {
  if (f.type === "count") return true;
  return (a[f.id] ?? "").trim().length > 0;
}

function CountStepper({
  field,
  value,
  onChange,
}: {
  field: BriefField;
  value: number;
  onChange: (n: number) => void;
}) {
  const min = field.min ?? 1;
  const max = field.max ?? 10;
  const btn =
    "grid h-10 w-10 place-items-center text-muted transition hover:bg-surface2 hover:text-txt disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div>
      <span className="mb-1.5 flex items-center gap-2 text-xs font-medium text-txt">{field.label}</span>
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center overflow-hidden rounded-xl border border-line bg-surface2">
          <button
            type="button"
            aria-label="Remove a character"
            onClick={() => onChange(Math.max(min, value - 1))}
            disabled={value <= min}
            className={btn}
          >
            <Icon name="minus" size={14} />
          </button>
          <output
            aria-live="polite"
            aria-label={`${value} character${value === 1 ? "" : "s"}`}
            className="w-10 text-center font-mono text-sm text-txt tabular-nums"
          >
            {value}
          </output>
          <button
            type="button"
            aria-label="Add a character"
            onClick={() => onChange(Math.min(max, value + 1))}
            disabled={value >= max}
            className={btn}
          >
            <Icon name="plus" size={14} />
          </button>
        </div>
        <span className="text-sm text-txt">
          Add-on: <span className="font-semibold">{extraCharacterAddOn(value)}</span>
        </span>
      </div>
      {field.helper && <p className="mt-2 text-xs leading-relaxed text-muted">{field.helper}</p>}
    </div>
  );
}

export default function Brief() {
  const [a, setA] = useState<Answers>(load);
  const [copied, setCopied] = useState(false);

  const filled = allFields.filter((f) => isFilled(f, a)).length;
  const typedCount = allFields.filter((f) => f.type !== "count" && isFilled(f, a)).length;
  const pct = Math.round((filled / totalBriefFields) * 100);
  const nothingTyped = typedCount === 0;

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
        if (f.type === "count") {
          const n = characterCountFrom(a[f.id]);
          lines.push(`- ${f.label}: ${n}`);
          lines.push(`- Extra character add-on: ${extraCharacterAddOn(n)}`);
          return;
        }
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
    } catch {
      const ta = document.createElement("textarea");
      ta.value = summary;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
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
    <section id="brief" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionTitle
          kicker="commission brief"
          title="You can use this brief to explain the piece clearly"
          sub="You can fill this out, copy the summary, and send it through X DM or Discord. That usually makes direction, timing, and expectations much easier to understand early on."
        />

        <Reveal>
          <div className="card mb-10 rounded-2xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted">
                <span className="font-mono text-xl font-medium text-txt">{pct}%</span> complete ·{" "}
                <span className="font-mono">
                  {filled}/{totalBriefFields}
                </span>{" "}
                fields filled
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={copy}
                  disabled={nothingTyped}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    nothingTyped
                      ? "cursor-not-allowed border border-line text-muted"
                      : "bg-accent text-onaccent hover:opacity-90"
                  }`}
                >
                  {copied ? "✓ Copied" : "Copy summary"}
                </button>
                <button
                  type="button"
                  onClick={download}
                  disabled={nothingTyped}
                  className="rounded-xl border border-line bg-surface2 px-4 py-2.5 text-sm font-semibold text-txt transition hover:border-line-hover disabled:opacity-40"
                >
                  Download .txt
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setA({});
                    localStorage.removeItem(STORE);
                  }}
                  className="rounded-xl px-3 py-2.5 text-sm text-muted transition hover:text-txt"
                >
                  Clear
                </button>
              </div>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface2">
              <div
                className="h-full rounded-full bg-accent transition-all duration-500"
                style={{ width: `${Math.max(2, pct)}%` }}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Everything stays in your browser until you choose to copy it and send it.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {briefGroups.map((g, gi) => (
            <Reveal key={g.id} delay={gi * 90}>
              <div className="card h-full rounded-2xl p-5">
                <h3 className="text-lg font-semibold text-txt">{g.title}</h3>
                <p className="mt-1 mb-5 text-sm leading-relaxed text-muted">{g.hint}</p>
                <div className="flex flex-col gap-4">
                  {g.fields.map((f) => {
                    if (f.type === "count") {
                      return (
                        <CountStepper
                          key={f.id}
                          field={f}
                          value={characterCountFrom(a[f.id])}
                          onChange={(n) => persist({ ...a, [f.id]: String(n) })}
                        />
                      );
                    }
                    const value = a[f.id] ?? "";
                    const done = value.trim().length > 0;
                    const common =
                      "w-full rounded-xl border bg-surface2 px-3.5 py-3 text-sm text-txt outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";
                    const border = done ? "border-line-hover" : "border-line";
                    return (
                      <label key={f.id} className="block">
                        <span className="mb-1.5 flex items-center gap-2 text-xs font-medium text-txt">
                          {f.label}
                          {f.required && <span className="text-accent">*</span>}
                          {done && <Icon name="check" size={12} className="text-accent" />}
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
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="card rounded-2xl p-6">
              <p className="text-lg font-semibold text-txt">Clarity helps the work</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                You can make the whole process easier by sharing the game, the mood, the key references, and the color direction early on.
              </p>
            </div>
            <a
              href={contact.primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-accent px-6 py-4 text-center text-sm font-semibold text-onaccent transition hover:opacity-90"
            >
              Open X DM ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
