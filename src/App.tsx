import { useState } from "react";
import { About } from "./components/About";
import { Ambient } from "./components/Ambient";
import { Contact } from "./components/Contact";
import { Draws } from "./components/Draws";
import { FiftyTwo } from "./components/FiftyTwo";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Viewer } from "./components/Viewer";
import { Work } from "./components/Work";
import type { PieceId } from "./data/site";

export default function App() {
  const [open, setOpen] = useState<PieceId | null>(null);

  return (
    <>
      <a className="skip" href="#work">
        Skip to the work
      </a>
      <Ambient />
      <div className="relative z-10 overflow-x-clip">
        <Nav />
        <main>
          <Hero />
          <Work onOpen={setOpen} />
          <FiftyTwo />
          <Draws />
          <About />
          <Contact />
        </main>
      </div>
      <Viewer id={open} onChange={setOpen} />
    </>
  );
}
