import { useEffect, useMemo, useRef, useState } from "react";
import { experience, projectCategories, projects, type Project } from "../content";
import { Reveal, SectionTitle, useTheme } from "./ui";

declare global {
  interface Window {
    twttr?: {
      widgets?: {
        createTweet: (
          id: string,
          element: HTMLElement,
          options?: Record<string, unknown>,
        ) => Promise<HTMLElement | undefined>;
        load?: (element?: HTMLElement) => void;
      };
    };
  }
}

let widgetsPromise: Promise<void> | null = null;

function loadWidgets() {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.twttr?.widgets) return Promise.resolve();
  if (widgetsPromise) return widgetsPromise;

  widgetsPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[src="https://platform.x.com/widgets.js"]');
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("widgets.js failed")), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://platform.x.com/widgets.js";
    script.async = true;
    script.charset = "utf-8";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("widgets.js failed"));
    document.body.appendChild(script);
  });

  return widgetsPromise;
}

function tweetIdFromUrl(url: string) {
  const match = url.match(/status\/(\d+)/i);
  return match?.[1] ?? null;
}

function EmbeddedPost({ url }: { url: string }) {
  const { dark } = useTheme();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const id = tweetIdFromUrl(url);
    const host = hostRef.current;
    if (!id || !host) {
      setFailed(true);
      return;
    }

    let cancelled = false;
    host.innerHTML = "";
    setFailed(false);

    loadWidgets()
      .then(() => {
        if (cancelled || !window.twttr?.widgets?.createTweet) return;
        return window.twttr.widgets.createTweet(id, host, {
          align: "center",
          theme: dark ? "dark" : "light",
          dnt: true,
          width: "100%",
        });
      })
      .then((el) => {
        if (cancelled) return;
        if (!el) setFailed(true);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      if (host) host.innerHTML = "";
    };
  }, [url, dark]);

  if (failed) {
    return (
      <div className="rounded-3xl border border-white/10 bg-black/18 p-6 text-center">
        <p className="text-sm text-white/72">The post embed did not load here.</p>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-onaccent"
        >
          Open the X post ↗
        </a>
      </div>
    );
  }

  return <div ref={hostRef} className="min-h-[240px]" />;
}

function Thumb({ p }: { p: Project }) {
  return (
    <div className="relative h-56 overflow-hidden rounded-[1.45rem] border border-white/10 bg-black/30">
      <img
        src={p.previewImageUrl}
        alt={p.title}
        className="h-full w-full object-cover"
        loading="lazy"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/12" />
      <div className="absolute top-3 left-3 rounded-full border border-white/12 bg-black/55 px-3 py-1 font-mono text-[10px] tracking-widest text-white uppercase backdrop-blur-sm">
        {p.category}
      </div>
      <div className="absolute top-3 right-3 rounded-full border border-white/12 bg-black/55 px-3 py-1 font-mono text-[10px] text-white backdrop-blur-sm">
        {p.year}
      </div>
    </div>
  );
}

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/78 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-rise max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-[2rem] border border-white/10 bg-[#0c0a0b]/95 p-5 shadow-2xl sm:rounded-[2rem] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
              {p.category} · {p.year}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
              {p.title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/72 sm:text-base">
              {p.description}
            </p>
          </div>
          <button
            onClick={onClose}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/6 text-white transition hover:border-accent"
          >
            ✕
          </button>
        </div>

        <div className="mb-5 overflow-hidden rounded-[1.5rem] border border-white/10">
          <img
            src={p.previewImageUrl}
            alt={p.title}
            className="h-auto max-h-[420px] w-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="rounded-[1.6rem] border border-white/10 bg-black/18 p-3 sm:p-4">
          <EmbeddedPost url={p.xPostUrl} />
        </div>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
          <a
            href={p.xPostUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-onaccent transition hover:opacity-90"
          >
            Open on X ↗
          </a>
          <button
            onClick={onClose}
            className="rounded-2xl border border-white/10 px-5 py-3 text-sm font-semibold text-white/85 transition hover:border-accent"
          >
            Back to gallery
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<Project | null>(null);

  const list = useMemo(
    () => (cat === "All" ? projects : projects.filter((p) => p.category === cat)),
    [cat],
  );

  return (
    <>
      <section id="work" className="section-red pattern-zig relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle
            kicker="selected work"
            title="Commission pieces, personal studies, and presentation-led experiments"
            sub="Some of these posts come directly from developer work, while others show the studies that keep shaping how I build color, framing, and visual pressure."
          />

          <div className="mb-8 flex flex-wrap gap-2">
            {projectCategories.map((c, idx) => {
              const tones = ["panel-red", "panel-blue", "panel-violet", "panel-green"];
              return (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`rounded-2xl px-4 py-2.5 text-sm font-medium transition ${
                    cat === c
                      ? "bg-accent text-onaccent"
                      : `panel ${tones[idx % tones.length]} text-muted hover:border-accent hover:text-txt`
                  }`}
                >
                  {c}
                  <span className="ml-2 font-mono text-[11px] opacity-65">
                    {c === "All" ? projects.length : projects.filter((p) => p.category === c).length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 90}>
                <button
                  onClick={() => setOpen(p)}
                  className="panel panel-red group h-full w-full rounded-[1.8rem] p-3 text-left transition hover:-translate-y-1 hover:border-accent/70"
                >
                  <Thumb p={p} />
                  <div className="px-2 pt-4 pb-2">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold text-txt">{p.title}</h3>
                      <span className="font-mono text-[10px] tracking-widest text-muted uppercase">
                        {p.category}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
                    <p className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] tracking-widest text-accent uppercase">
                      open details
                      <span className="transition group-hover:translate-x-1">→</span>
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="path" className="section-gold pattern-threads relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle
            kicker="timeline"
            title="How I’d tell the story myself"
            sub="This is less a résumé and more the way I’d describe how the work gradually found its shape."
          />

          <div className="relative">
            <div className="absolute top-2 bottom-2 left-[7px] w-px bg-white/12" />
            <div className="space-y-8">
              {experience.map((e, i) => (
                <Reveal key={e.role} delay={i * 80}>
                  <div className="relative pl-10">
                    <span
                      className={`absolute top-1.5 left-0 h-3.5 w-3.5 rounded-full border-2 ${
                        e.current ? "border-accent bg-accent" : "border-white/20 bg-transparent"
                      }`}
                    />
                    <p className="font-mono text-[11px] tracking-widest text-accent uppercase">
                      {e.period}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-txt">
                      {e.role}
                      <span className="text-muted"> · {e.org}</span>
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{e.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {open && <Modal p={open} onClose={() => setOpen(null)} />}
    </>
  );
}
