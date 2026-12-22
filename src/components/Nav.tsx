import { links } from "../data/site";
import { useCopy } from "../lib/useCopy";
import { CheckIcon, CopyIcon } from "./icons";

const sections = [
  { label: "Work", href: "#work", small: true },
  { label: "What I draw", href: "#draw", small: false },
  { label: "About", href: "#about", small: true },
  { label: "Contact", href: "#contact", small: true },
];

export function Nav() {
  const { copied, copy } = useCopy();
  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center px-3 sm:top-4">
      <nav
        aria-label="Main"
        className="pane pane-scene pointer-events-auto flex items-center rounded-full p-1.5"
      >
        <a
          href="#top"
          aria-label="Samet, back to top"
          className="letter mr-1 flex min-h-[42px] items-center rounded-full px-4 pb-0.5 text-[1.7rem] sm:mr-3"
        >
          Samet
        </a>
        {sections.map((section) => (
          <a
            key={section.href}
            href={section.href}
            className={section.small ? "nav-link" : "nav-link max-sm:hidden"}
          >
            {section.label}
          </a>
        ))}
        <button
          type="button"
          onClick={() => copy(links.discord)}
          className="btn btn-solid ml-3 min-h-[42px] min-w-[10.4rem] px-4 text-[0.935rem] max-md:hidden"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          <span aria-live="polite">{copied ? "Copied" : `Discord: ${links.discord}`}</span>
        </button>
      </nav>
    </header>
  );
}
