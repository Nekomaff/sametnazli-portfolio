import type { CSSProperties } from "react";
import { drawings, scenes } from "../data/site";
import { useSceneZone } from "../lib/scene";
import { cn } from "../utils/cn";
import { initials, Lettering } from "./Lettering";
import { Pane } from "./Pane";

/** One poster per thing I draw. Every card sits on its opposite colour. */
export function Draws() {
  const zone = useSceneZone<HTMLElement>(scenes.draw);
  return (
    <section
      id="draw"
      ref={zone}
      aria-labelledby="draw-title"
      className="mx-auto max-w-[1480px] px-[var(--gutter)] pt-32 lg:pt-[30vh]"
    >
      <h2 id="draw-title" className="letter text-[clamp(4rem,11vw,10rem)]">
        What I draw
      </h2>
      <div className="posters mt-8 lg:mt-12">
        {drawings.map(({ id, initial, title, text, note, colors }) => (
          <article
            key={id}
            className="poster"
            data-id={id}
            style={
              {
                "--p-a": colors.a,
                "--p-b": colors.b,
                "--p-c": colors.c,
              } as CSSProperties
            }
          >
            <div className="dots" />
            <div className="grain" />
            <Lettering
              word={initials[initial]}
              from={colors.letter}
              to={colors.letter2}
              className="poster-initial drift"
            />
            <Pane className="poster-card" tint={colors.tint} deep={colors.deep}>
              <h3
                className={cn(
                  "text-[1.7rem] font-bold leading-tight tracking-[-0.02em] sm:text-[1.9rem]",
                  id === "thumbnails" && "lg:text-[2.9rem]",
                )}
              >
                {title}
              </h3>
              <p
                className={cn(
                  "mt-2 max-w-[36ch] leading-snug",
                  id === "thumbnails" && "lg:mt-3 lg:text-[1.3rem]",
                )}
              >
                {text}
              </p>
              <p className="mt-4 text-[0.95rem] font-semibold">{note}</p>
            </Pane>
          </article>
        ))}
      </div>
    </section>
  );
}
