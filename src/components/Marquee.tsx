import { Asterisk } from "lucide-react";

const items = [
  "Roblox thumbnails",
  "Game banners",
  "Character art",
  "Frosted cards",
  "Palettes",
  "Commissions open",
];

function Row({ id }: { id: string }) {
  return (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={id + item} className="flex items-center">
          <span className="mx-6 whitespace-nowrap font-display text-2xl uppercase tracking-wide md:text-3xl">
            {item}
          </span>
          <Asterisk className="h-6 w-6 shrink-0" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-hidden className="relative overflow-hidden py-10">
      <div className="-ml-[3%] w-[106%] -rotate-1 border-y-2 border-ink bg-neon py-3.5 text-ink shadow-lg shadow-black/30">
        <div className="animate-marquee flex w-max">
          <Row id="a" />
          <Row id="b" />
        </div>
      </div>
    </section>
  );
}
