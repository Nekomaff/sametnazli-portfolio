import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/* ---------------------------------------------------------------- tema */
export const accents = [
  { id: "lime", label: "Lime", dark: "#c9f24d", light: "#5f9b00" },
  { id: "blue", label: "Blue", dark: "#6b9dff", light: "#2451d8" },
  { id: "coral", label: "Coral", dark: "#ff7a6b", light: "#d23a2b" },
  { id: "violet", label: "Violet", dark: "#b18bff", light: "#6d3fd4" },
  { id: "mint", label: "Mint", dark: "#4fe0a8", light: "#0f9c66" },
  { id: "amber", label: "Amber", dark: "#ffbe4d", light: "#c27500" },
];

type ThemeCtx = {
  dark: boolean;
  toggleDark: () => void;
  accent: string;
  setAccent: (id: string) => void;
};

const Ctx = createContext<ThemeCtx>({
  dark: true,
  toggleDark: () => {},
  accent: "amber",
  setAccent: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(true);
  const [accent, setAccentId] = useState("amber");

  const apply = (isDark: boolean, accId: string) => {
    const root = document.documentElement;
    const a = accents.find((x) => x.id === accId) ?? accents[0];
    root.style.setProperty("--color-accent", isDark ? a.dark : a.light);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("light", !dark);
    apply(dark, accent);
  }, [dark, accent]);

  return (
    <Ctx.Provider
      value={{
        dark,
        toggleDark: () => setDark((d) => !d),
        accent,
        setAccent: (id) => setAccentId(id),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const useTheme = () => useContext(Ctx);

/* ---------------------------------------------------------- görünürlük */
export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/* ------------------------------------------------------------ bileşenler */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref} className="font-display text-4xl font-semibold tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
      <span className="h-px w-6 bg-accent" />
      {children}
    </p>
  );
}

export function SectionTitle({
  kicker,
  title,
  sub,
  id,
}: {
  kicker: string;
  title: ReactNode;
  sub?: string;
  id?: string;
}) {
  return (
    <div id={id} className="mb-12 max-w-2xl scroll-mt-28">
      <Eyebrow>{kicker}</Eyebrow>
      <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {sub && <p className="mt-4 leading-relaxed text-muted">{sub}</p>}
    </div>
  );
}
