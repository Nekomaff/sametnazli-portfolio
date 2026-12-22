import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Works from "@/components/Works";
import Commissions from "@/components/Commissions";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Toaster from "@/components/Toaster";

export default function App() {
  return (
    <div className="grain relative min-h-screen bg-pearl-deep font-body text-cream antialiased">
      <Nav />
      <main className="-mb-6">
        <Hero />
        <Marquee />
        <Works />
        <Commissions />
        <About />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
