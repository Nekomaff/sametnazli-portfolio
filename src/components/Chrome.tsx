import { useEffect, useState } from "react";
import { accents, useTheme } from "./ui";
import { contact, meta, socials } from "../content";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#path", label: "Timeline" },
  { href: "#brief", label: "Commission brief" },
  { href: "#contact", label: "Contact" },
];

export function ThemeBar() {
  const { dark, toggleDark, accent, setAccent } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Choose accent color"
          className="glass grid h-9 w-9 place-items-center rounded-xl transition hover:border-accent"
        >
          <span className="grid grid-cols-2 gap-[2px]">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: i < 2 ? "var(--color-accent)" : "var(--color-muted)" }}
              />
            ))}
          </span>
        </button>
        {open && <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />}
        {open && (
          <div className="glass absolute right-0 z-40 mt-2 w-44 rounded-2xl p-3 shadow-2xl">
            <p className="mb-2 font-mono text-[10px] tracking-widest text-muted uppercase">accent color</p>
            <div className="flex flex-wrap gap-2">
              {accents.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setAccent(a.id)}
                  title={a.label}
                  className={`h-7 w-7 rounded-full transition hover:scale-110 ${
                    accent === a.id ? "ring-2 ring-offset-2" : ""
                  }`}
                  style={{
                    background: dark ? a.dark : a.light,
                    boxShadow: accent === a.id ? `0 0 0 2px var(--color-txt)` : undefined,
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <button
        onClick={toggleDark}
        aria-label="Toggle theme"
        className="glass grid h-9 w-9 place-items-center rounded-xl text-sm transition hover:border-accent"
      >
        {dark ? "🌙" : "☀️"}
      </button>
    </div>
  );
}

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        solid ? "border-b border-white/8 bg-bg/70 backdrop-blur-2xl" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="group flex items-center gap-3">
          <span className="glass grid h-10 w-10 place-items-center rounded-2xl bg-accent font-display text-sm font-bold text-onaccent">
            {meta.initials}
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-sm font-semibold text-txt">{meta.name}</span>
            <span className="block font-mono text-[10px] tracking-widest text-muted uppercase">
              {meta.role}
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-xl px-3 py-2 text-sm text-muted transition hover:bg-white/6 hover:text-txt"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeBar />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Open menu"
            className="glass grid h-9 w-9 place-items-center rounded-xl md:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/8 bg-bg/86 px-5 pb-5 backdrop-blur-2xl md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/7 py-3 text-sm text-muted"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export function TemplateNote() {
  return null;
}

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-surface/25">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-3xl leading-tight font-semibold text-txt sm:text-4xl">
              Need artwork for a Roblox release?
            </p>
            <a
              href={contact.primaryHref}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block font-mono text-sm text-accent hover:underline"
            >
              {contact.primaryHandle}
            </a>
            <p className="mt-2 text-sm text-muted">Discord: {contact.discord}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            {socials.map((s, i) => {
              const tints = ["tint-red", "tint-blue", "tint-violet"];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`glass ${tints[i % tints.length]} flex items-center gap-2 rounded-2xl px-4 py-3 text-sm transition hover:border-accent hover:text-accent`}
                >
                  <span>{s.icon}</span>
                  {s.label}
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/8 pt-6 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {meta.name} · {meta.role}
          </span>
          <span>commission work · promo visuals · personal studies</span>
        </div>
      </div>
    </footer>
  );
}
