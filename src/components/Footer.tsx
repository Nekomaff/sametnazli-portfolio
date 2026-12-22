import { ArrowUp, AtSign, MessageCircle } from "lucide-react";
import Reveal from "./Reveal";
import { copyText } from "@/utils/clipboard";

export default function Footer() {
  return (
    <footer id="contact" className="relative scroll-mt-24 overflow-hidden px-4 pb-10 pt-24 md:px-6 md:pt-32">
      <div aria-hidden className="blob-a pointer-events-none absolute -bottom-40 left-1/2 h-[460px] w-[620px] -translate-x-1/2 rounded-full bg-lust/25 blur-[130px]" />
      <div aria-hidden className="blob-b pointer-events-none absolute -right-24 top-0 h-[320px] w-[320px] rounded-full bg-ember/20 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl text-center">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ember">
            06 · Contact
          </p>
          <h2 className="mt-4 font-display text-[12vw] uppercase leading-[0.92] text-cream sm:text-7xl md:text-8xl">
            Got a game?
            <br />
            Let&apos;s <span className="font-serif normal-case italic text-lust">dress it up.</span>
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://x.com/_SametNazli"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-ember"
            >
              <AtSign className="h-4 w-4" />
              @_SametNazli on X
            </a>
            <button
              onClick={() => copyText("sametto", "Discord handle")}
              className="flex items-center gap-2 rounded-full bg-lust px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#f23a34]"
            >
              <MessageCircle className="h-4 w-4" />
              Discord: sametto — tap to copy
            </button>
            <a
              href="https://x.com/_ssametto"
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-6 py-3.5 text-sm font-bold text-cream ring-1 ring-white/20 transition hover:bg-white/10"
            >
              alt: @_ssametto
            </a>
          </div>
        </Reveal>

        <div className="mt-20 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] text-white/40 md:flex-row">
          <p>© 2026 Samet Nazli — @_SametNazli</p>
          <p>Demirci, Türkiye · on Roblox since 2016</p>
          <a href="#top" className="flex items-center gap-1.5 transition hover:text-cream">
            back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
