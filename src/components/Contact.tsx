import { useState } from "react";
import { commissionsOpen, links, scenes } from "../data/site";
import { useSceneZone } from "../lib/scene";
import { useCopy } from "../lib/useCopy";
import { ArrowOut, CheckIcon, CopyIcon } from "./icons";
import { Lettering, words } from "./Lettering";
import { Pane } from "./Pane";

/** What can be picked, and how it reads inside the message. */
const kinds: Record<string, string> = {
  Thumbnail: "a thumbnail",
  Icon: "an icon",
  Face: "a face",
  Interface: "an interface",
  "Finished artwork": "one of your finished artworks",
};
const kindNames = Object.keys(kinds);

function sentence(picks: string[]) {
  const parts = picks.map((pick) => kinds[pick]);
  if (!parts.length) return "your work";
  if (parts.length === 1) return parts[0];
  return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}

function write(form: { picks: string[]; game: string; idea: string; date: string }) {
  const game = form.game.trim();
  const lines = [
    `Hi Samet! I'm interested in ${sentence(form.picks)}${game ? ` for my game ${game}` : ""}.`,
  ];
  if (form.idea.trim()) lines.push(`What should be in it: ${form.idea.trim()}`);
  if (form.date.trim()) lines.push(`When I need it: ${form.date.trim()}`);
  return lines.join("\n\n");
}

/** A gap in the message that fills up while you type. */
function Blank({ value, wide }: { value: string; wide?: boolean }) {
  return value.trim() ? (
    <b className="font-semibold">{value.trim()}</b>
  ) : (
    <span className="blank" style={wide ? { width: "11ch" } : undefined}>
      <span className="sr-only">not filled in yet</span>&nbsp;
    </span>
  );
}

/** Builds a ready-to-send message, because everything happens on Discord. */
export function Contact() {
  const zone = useSceneZone<HTMLElement>(scenes.contact);
  const [form, setForm] = useState({
    picks: ["Thumbnail"],
    game: "",
    idea: "",
    date: "",
  });
  const message = useCopy();
  const name = useCopy();
  const text = write(form);

  const toggle = (kind: string) =>
    setForm((current) => ({
      ...current,
      picks: current.picks.includes(kind)
        ? current.picks.filter((pick) => pick !== kind)
        : kindNames.filter((option) => option === kind || current.picks.includes(option)),
    }));

  return (
    <section
      id="contact"
      ref={zone}
      aria-labelledby="contact-title"
      className="relative mx-auto max-w-[1480px] px-[var(--gutter)] pt-32 lg:pt-[32vh]"
    >
      <Lettering
        word={words.sametto}
        from="#fe7e3c"
        to="#e4201b"
        className="drift pointer-events-none mx-auto w-full"
      />
      <Pane
        tint={scenes.contact.tint}
        deep={scenes.contact.deep}
        className="relative -mt-[8%] p-6 [--density:86%] sm:p-10 lg:mx-[5%] lg:p-14"
      >
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <form onSubmit={(event) => event.preventDefault()} className="grid content-start gap-6">
            <div>
              <h2 id="contact-title" className="statement text-[2rem] sm:text-[2.9rem]">
                Tell me about <b>your game</b>
              </h2>
              <p className="mt-3 text-lg">
                {commissionsOpen
                  ? "Fill this in and it writes the message for you."
                  : "Commissions are closed right now, but you can still leave me a message."}
              </p>
            </div>
            <fieldset>
              <legend className="mb-2.5 font-semibold">What do you need?</legend>
              <div className="flex flex-wrap gap-2">
                {kindNames.map((kind) => (
                  <label key={kind} className="pick">
                    <input
                      type="checkbox"
                      checked={form.picks.includes(kind)}
                      onChange={() => toggle(kind)}
                    />
                    <span>{kind}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="grid gap-2 font-semibold">
              Name of the game
              <input
                className="field font-normal"
                value={form.game}
                onChange={(event) => setForm({ ...form, game: event.target.value })}
              />
            </label>
            <label className="grid gap-2 font-semibold">
              What should be in the picture?
              <textarea
                className="field min-h-28 resize-y font-normal"
                value={form.idea}
                onChange={(event) => setForm({ ...form, idea: event.target.value })}
              />
            </label>
            <label className="grid gap-2 font-semibold">
              When do you need it?
              <input
                className="field font-normal"
                value={form.date}
                onChange={(event) => setForm({ ...form, date: event.target.value })}
              />
            </label>
          </form>

          <div className="flex flex-col gap-4 lg:pt-3">
            <p className="font-semibold">Your message</p>
            <div className="grid content-start gap-4 rounded-[26px] rounded-bl-md bg-bone p-6 text-lg leading-relaxed text-ink [overflow-wrap:anywhere] sm:p-7">
              <p>
                Hi Samet! I'm interested in {sentence(form.picks)} for my game{" "}
                <Blank value={form.game} />.
              </p>
              <p className="whitespace-pre-wrap">
                What should be in it: <Blank value={form.idea} wide />
              </p>
              <p>
                When I need it: <Blank value={form.date} />
              </p>
            </div>
            <button
              type="button"
              className="btn min-h-14 bg-burnt text-[1.05rem] text-ink hover:bg-[#ff935a]"
              onClick={() => message.copy(text)}
            >
              {message.copied ? <CheckIcon /> : <CopyIcon />}
              <span aria-live="polite">
                {message.copied ? "Copied" : "Copy the message"}
              </span>
            </button>
            <ol className="steps mt-1 text-lg leading-snug">
              <li>Copy the message.</li>
              <li>
                <span>
                  Add <b className="font-semibold">{links.discord}</b> as a friend on Discord.
                </span>
              </li>
              <li>Paste it and send. You can add reference pictures there.</li>
            </ol>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                className="btn btn-soft min-w-[12rem] flex-1 whitespace-nowrap"
                onClick={() => name.copy(links.discord)}
              >
                {name.copied ? <CheckIcon /> : <CopyIcon />}
                <span aria-live="polite">{name.copied ? "Copied" : "Copy username"}</span>
              </button>
              <a
                className="btn btn-soft flex-1 whitespace-nowrap"
                href="https://discord.com/app"
                target="_blank"
                rel="noreferrer"
              >
                Open Discord <ArrowOut />
              </a>
            </div>
          </div>
        </div>
      </Pane>

      <footer className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 pb-10 pt-16 lg:pt-24">
        <p>
          Artwork by Samet Nazlı.
          <span className="block opacity-80">Games and their logos belong to their studios.</span>
        </p>
        <ul className="flex flex-wrap gap-x-7 gap-y-2 font-semibold">
          <li>
            <a className="link" href={links.x} target="_blank" rel="noreferrer">
              @_SametNazli on X
            </a>
          </li>
          <li>
            <a className="link" href={links.xAlt} target="_blank" rel="noreferrer">
              @_ssametto, my second account
            </a>
          </li>
        </ul>
      </footer>
    </section>
  );
}
