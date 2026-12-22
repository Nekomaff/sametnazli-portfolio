import { useEffect } from "react";
import { Nav, Footer } from "./components/Chrome";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import Brief from "./components/Brief";
import Contact from "./components/Contact";
import { ThemeProvider } from "./components/ui";
import { meta } from "./content";

function Shell() {
  useEffect(() => {
    document.title = `${meta.name} — ${meta.role}`;
  }, []);

  return (
    <div className="min-h-screen bg-bg text-txt antialiased">
      <Nav />
      <main className="pt-[52px]">
        <Hero />
        <About />
        <Work />
        <Brief />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Shell />
    </ThemeProvider>
  );
}
