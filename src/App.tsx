import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Works from "@/components/Works";
import FrostedCards from "@/components/FrostedCards";
import Palette from "@/components/Palette";
import Commissions from "@/components/Commissions";
import About from "@/components/About";
import Footer from "@/components/Footer";
import Toaster from "@/components/Toaster";

export default function App() {
  return (
    <div className="grain relative min-h-screen bg-pearl-deep font-body text-cream antialiased">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Works />
        <FrostedCards />
        <Palette />
        <Commissions />
        <About />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
