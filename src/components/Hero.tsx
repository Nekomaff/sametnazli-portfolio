import { useEffect, useMemo, useRef, useState } from "react";
import { commissionsOpen, heroOrder, links, pieces } from "../data/site";
import { prefersStill } from "../lib/motion";
import { useSceneZone } from "../lib/scene";
import { useCopy } from "../lib/useCopy";
import { CloseUp } from "./CloseUp";
import { ArrowDown, CheckIcon, CopyIcon, PauseIcon, PlayIcon } from "./icons";
import { MetalLettering, words } from "./Lettering";
import { MosaicFrame, preload } from "./MosaicFrame";
import { Pane } from "./Pane";

const SECONDS_PER_PIECE = 7;
const list = heroOrder.map((id) => pieces[id]);

/** Makes a card you can pull around, it swings back when you let go. */
function usePull<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let from: { x: number; y: number } | null = null;

    const down = (event: PointerEvent) => {
      if ((event.target as Element).closest("a, button")) return;
      from = { x: event.clientX, y: event.clientY };
      element.setPointerCapture(event.pointerId);
      element.style.transition = "none";
      element.style.cursor = "grabbing";
    };
    const move = (event: PointerEvent) => {
      if (!from) return;
      element.style.translate = `${event.clientX - from.x}px ${event.clientY - from.y}px`;
    };
    const up = () => {
      if (!from) return;
      from = null;
      element.style.cursor = "";
      element.style.transition = "translate 0.9s cubic-bezier(0.2, 1.5, 0.35, 1)";
      element.style.translate = "0px 0px";
    };
    element.style.cursor = "grab";
    element.style.userSelect = "none";
    element.addEventListener("pointerdown", down);
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
    return () => {
      element.removeEventListener("pointerdown", down);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", up);
    };
  }, []);
  return ref;
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersStill());
  const [visible, setVisible] = useState(true);
  const piece = list[index];
  const zone = useSceneZone<HTMLElement>(piece.scene);
  const pull = usePull<HTMLDivElement>();
  const { copied, copy } = useCopy();

  useEffect(() => {
    const element = zone.current;
    if (!element) return;
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.35,
    });
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [zone]);

  useEffect(() => {
    if (!playing || !visible) return;
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % list.length),
      SECONDS_PER_PIECE * 1000,
    );
    return () => window.clearTimeout(timer);
  }, [index, playing, visible]);

  const metal = useMemo(
    () => ({ sky: piece.scene.tint, ground: piece.scene.glowA, deep: piece.scene.deep }),
    [piece],
  );

  return (
    <section id="top" ref={zone} className="hero" aria-labelledby="name">
      <MosaicFrame piece={piece} onReady={() => preload(list)} />

      <h1 id="name" className="hero-name">
        <span className="sr-only">Samet, Roblox artist</span>
        <MetalLettering word={words.samet} colors={metal} />
      </h1>

      <div className="hero-side">
        <Pane
          ref={pull}
          tint={piece.scene.tint}
          deep={piece.scene.deep}
          className="rise p-6 sm:p-7"
        >
          <p className="flex items-center gap-3 font-medium">
            <span className={commissionsOpen ? "dot-open" : "dot-closed"} />
            {commissionsOpen ? "Commissions are open" : "Commissions are closed right now"}
          </p>
          <p className="statement mt-4 text-[1.75rem] sm:text-[2.05rem]">
            I draw <b>thumbnails</b>, <b>icons</b> and <b>characters</b> for Roblox games.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              className="btn btn-solid min-w-[11.6rem] flex-1 whitespace-nowrap px-4"
              onClick={() => copy(links.discord)}
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span aria-live="polite">{copied ? "Copied" : `Discord: ${links.discord}`}</span>
            </button>
            <a href="#work" className="btn btn-soft flex-1 whitespace-nowrap px-4">
              See the work <ArrowDown />
            </a>
          </div>
        </Pane>

        <Pane
          tint={`color-mix(in oklab, ${piece.scene.glowA} 41%, #0a0a0a)`}
          deep={piece.scene.base}
          className="rise rounded-[26px] p-3.5"
          style={{ ["--wait" as string]: "0.5s" }}
        >
          <div className="mb-2.5 flex items-center justify-between gap-3 pl-1.5">
            <p className="text-[0.95rem] leading-tight">
              <span className="font-bold">{piece.title}</span>
              <span className="opacity-85">
                {" "}
                {piece.kind.toLowerCase()}, {piece.year}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              aria-label={playing ? "Stop changing pictures" : "Keep changing pictures"}
              className="btn btn-soft h-9 min-h-0 w-9 p-0"
            >
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>
          </div>
          <div className="flex gap-2" role="group" aria-label="Choose a picture">
            {list.map((item, position) => (
              <button
                key={item.id}
                type="button"
                className="chip"
                aria-pressed={position === index}
                aria-label={`${item.title}, ${item.kind.toLowerCase()} ${position + 1} of ${list.length}`}
                onClick={() => {
                  setIndex(position);
                  setPlaying(false);
                }}
              >
                <CloseUp piece={item} />
              </button>
            ))}
          </div>
        </Pane>
      </div>
    </section>
  );
}
