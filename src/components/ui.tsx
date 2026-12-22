import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/* ---------------------------------------------------------------- tema */
export type Theme = "dark" | "light";
const THEME_KEY = "samet-theme";

type ThemeCtx = {
  theme: Theme;
  dark: boolean;
  toggleDark: () => void;
};

const Ctx = createContext<ThemeCtx>({
  theme: "dark",
  dark: true,
  toggleDark: () => {},
});

function initialTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  return (
    <Ctx.Provider
      value={{
        theme,
        dark: theme === "dark",
        toggleDark: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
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
    <span ref={ref} className="text-3xl font-semibold tracking-tight text-txt tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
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
      <h2 className="text-3xl leading-[1.1] font-semibold tracking-tight text-balance text-txt sm:text-4xl">
        {title}
      </h2>
      {sub && <p className="mt-4 leading-relaxed text-muted">{sub}</p>}
    </div>
  );
}
