import { useEffect, useState, type CSSProperties } from "react";
import { links, scenes } from "../data/site";
import { prefersStill } from "../lib/motion";
import { useSceneZone } from "../lib/scene";
import { ArrowOut } from "./icons";
import { Lettering, words } from "./Lettering";
import { Pane } from "./Pane";

const TOTAL = 52;
/** Steps around the colour wheel so neighbours never look alike. Starts on neon green. */
const hue = (second: number) => (128 + second * 137.508) % 360;
const front = (second: number) => `oklch(0.88 0.22 ${hue(second)})`;
const frontDeep = (second: number) => `oklch(0.62 0.2 ${hue(second) + 22})`;
const back = (second: number) => `oklch(0.47 0.2 ${hue(second) + 178})`;
const backDeep = (second: number) => `oklch(0.2 0.1 ${hue(second) + 178})`;

/** One second, one artwork: the colours swap for their next opposite pair every second. */
export function FiftyTwo() {
  const zone = useSceneZone<HTMLElement>(scenes.second);
  const [second, setSecond] = useState(0);

  useEffect(() => {
    const element = zone.current;
    if (!element || prefersStill()) return;
    let timer = 0;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        window.clearInterval(timer);
        if (entry.isIntersecting) {
          timer = window.setInterval(() => setSecond((value) => (value + 1) % TOTAL), 1000);
        }
      },
      { threshold: 0.3 },
    );
    watcher.observe(element);
    return () => {
      watcher.disconnect();
      window.clearInterval(timer);
    };
  }, [zone]);

  return (
    <section
      ref={zone}
      aria-labelledby="second-title"
      className="second mx-auto max-w-[1480px] px-[var(--gutter)] pt-32 lg:pt-[34vh]"
      style={{ "--one": front(second), "--two": frontDeep(second) } as CSSProperties}
    >
      <div className="relative">
        <Lettering
          word={words.fiftyTwo}
          from="var(--one)"
          to="var(--two)"
          className="w-full lg:w-[74%]"
        />
        <div className="second-bars mt-5 lg:mt-8" aria-hidden="true">
          {Array.from({ length: TOTAL }, (_, index) => (
            <span
              key={index}
              data-on={index <= second}
              data-now={index === second}
              style={index <= second ? { backgroundColor: front(index) } : undefined}
            />
          ))}
        </div>
        <Pane
          tint={back(second)}
          deep={backDeep(second)}
          className="relative -mt-8 p-6 sm:p-9 lg:absolute lg:bottom-[58px] lg:right-0 lg:mt-0 lg:w-[560px]"
        >
          <h2 id="second-title" className="statement text-[1.9rem] sm:text-[2.7rem]">
            <b>52 more</b> pictures, one <b>second</b> each
          </h2>
          <p className="mt-4 max-w-[44ch] text-lg leading-snug">
            I put 52 commissions I never posted into one 52-second video. Some of them are very old.
          </p>
          <a className="btn btn-solid mt-6" href={links.x} target="_blank" rel="noreferrer">
            Watch it on my X <ArrowOut />
          </a>
        </Pane>
      </div>
    </section>
  );
}
