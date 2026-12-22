import { avatar, links, scenes, timeline } from "../data/site";
import { useSceneZone } from "../lib/scene";
import { ArrowOut } from "./icons";
import { Pane } from "./Pane";

export function About() {
  const zone = useSceneZone<HTMLElement>(scenes.about);
  return (
    <section
      id="about"
      ref={zone}
      aria-labelledby="about-title"
      className="mx-auto max-w-[1480px] px-[var(--gutter)] pt-32 lg:pt-[30vh]"
    >
      <div className="grid items-center md:grid-cols-12">
        <img
          src={avatar.src}
          alt={avatar.alt}
          width={400}
          height={400}
          loading="lazy"
          className="w-full rounded-[34px] shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9)] md:col-start-1 md:col-end-6 md:row-start-1"
        />
        <Pane
          tint={scenes.about.tint}
          deep={scenes.about.deep}
          className="mx-3 -mt-14 p-6 sm:p-10 md:col-start-5 md:col-end-13 md:row-start-1 md:mx-0 md:mt-0"
        >
          <h2 id="about-title" className="letter text-[clamp(3.6rem,7vw,6.4rem)]">
            About me
          </h2>
          <p className="statement mt-5 max-w-[27ch] text-[1.75rem] sm:text-[2.5rem] xl:text-[2.9rem]">
            I started with <b>GFX</b>, quit it in <b>2020</b> and have been <b>drawing</b> ever
            since.
          </p>
          <div className="mt-6 grid max-w-[60ch] gap-4 text-lg leading-relaxed">
            <p>
              I'm Samet. Roblox developers come to me for thumbnails and icons, and I draw layered
              anime faces for characters too.
            </p>
            <p>I'm a blacksmith living somewhere. Every piece is forged from scratch in 2D.</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a className="btn btn-solid" href={links.x} target="_blank" rel="noreferrer">
              @_SametNazli on X <ArrowOut />
            </a>
            <a className="btn btn-soft" href={links.xAlt} target="_blank" rel="noreferrer">
              My second account <ArrowOut />
            </a>
          </div>
        </Pane>
      </div>
      <ol className="years mt-14 lg:mt-20">
        {timeline.map((entry) => (
          <li key={entry.year}>
            <span className="letter text-[2.7rem] leading-none">{entry.year}</span>
            <span className="leading-snug">{entry.text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
