import { useEffect, useRef, useState } from "react";
import { useTheme } from "./ui";
import { Icon } from "./icons";
import { contact, meta, socials } from "../content";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#path", label: "Timeline" },
  { href: "#brief", label: "Commission" },
  { href: "#contact", label: "Contact" },
];

const iconButton =
  "grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted transition hover:border-line-hover hover:text-txt";

function QuickContact() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(contact.discord);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = contact.discord;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const row =
    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition hover:bg-surface2";

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Quick contact"
        aria-expanded={open}
        aria-haspopup="true"
        className={`${iconButton} ${open ? "border-line-hover text-txt" : ""}`}
      >
        <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full ${open && i === 0 ? "bg-accent" : "bg-current"}`}
            />
          ))}
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Quick contact"
          className="popover animate-pop p-1.5"
          style={{ position: "absolute", top: "calc(100% + 10px)", right: 0, zIndex: 60, width: 240 }}
        >
          <p className="px-3 pt-2 pb-1.5 font-mono text-[10px] tracking-widest text-muted uppercase">
            Quick contact
          </p>
          <a
            href={contact.primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className={row}
          >
            <Icon name="x" className="text-muted" />
            <span className="flex-1">
              <span className="block font-medium text-txt">X</span>
              <span className="block text-xs text-muted">{contact.primaryHandle}</span>
            </span>
            <Icon name="arrow-up-right" size={14} className="text-muted" />
          </a>
          <a href={contact.altHref} target="_blank" rel="noopener noreferrer" className={row}>
            <Icon name="at" className="text-muted" />
            <span className="flex-1">
              <span className="block font-medium text-txt">Alt</span>
              <span className="block text-xs text-muted">{contact.altHandle}</span>
            </span>
            <Icon name="arrow-up-right" size={14} className="text-muted" />
          </a>
          <div className="mx-3 my-1 h-px bg-line" />
          <button type="button" onClick={copyDiscord} className={row}>
            <Icon name="discord" className="text-muted" />
            <span className="flex-1">
              <span className="block font-medium text-txt">Discord: {contact.discord}</span>
              <span className="block text-xs text-muted" aria-live="polite">
                {copied ? "Copied" : "Click to copy"}
              </span>
            </span>
            <Icon name={copied ? "check" : "copy"} size={14} className={copied ? "text-accent" : "text-muted"} />
          </button>
        </div>
      )}
    </div>
  );
}

export function ThemeBar() {
  const { dark, toggleDark } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <QuickContact />
      <button
        type="button"
        onClick={toggleDark}
        aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
        className={iconButton}
      >
        <Icon name={dark ? "moon" : "sun"} />
      </button>
    </div>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 h-16 border-b border-line bg-nav"
      style={{ backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
    >
      <nav className="container-page flex h-full items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-sm font-bold text-onaccent">
            {meta.initials}
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-semibold text-txt">{meta.name}</span>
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
              className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-surface2 hover:text-txt"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeBar />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={`${iconButton} md:hidden`}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="absolute inset-x-0 top-full border-b border-line bg-bg md:hidden">
          <div className="container-page flex flex-col py-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3 text-sm text-muted last:border-b-0 hover:text-txt"
              >
                {l.label}
              </a>
            ))}
          </div>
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
    <footer>
      <div className="container-page py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-3xl leading-tight font-semibold tracking-tight text-balance text-txt sm:text-4xl">
              Need artwork for a Roblox release?
            </p>
            <a
              href={contact.primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-medium text-txt underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
            >
              {contact.primaryHandle}
            </a>
            <p className="mt-2 text-sm text-muted">Discord: {contact.discord}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-txt"
              >
                <Icon name={s.icon} className="text-muted" />
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {meta.name} · {meta.role}
          </span>
          <span>commission work · promo visuals · personal studies</span>
        </div>
      </div>
    </footer>
  );
}
