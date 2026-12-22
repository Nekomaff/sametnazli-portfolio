import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/utils/cn";

export default function Toaster() {
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    let timer = 0;
    const handler = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setMsg(null), 2200);
    };
    window.addEventListener("app:toast", handler);
    return () => {
      window.removeEventListener("app:toast", handler);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 transition-all duration-300",
        msg ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      )}
    >
      {msg && (
        <div className="flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 font-mono text-xs font-bold text-ink shadow-2xl shadow-black/50">
          <Check className="h-4 w-4 text-lagoon" />
          {msg}
        </div>
      )}
    </div>
  );
}
