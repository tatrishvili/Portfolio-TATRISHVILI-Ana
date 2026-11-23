import { useEffect, useState } from "react";
import Cursor from "./components/Cursor";
import Marquee from "./components/Marquee";
import Nav from "./components/Nav";
import About from "./sections/About";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Work from "./sections/Work";

export default function App() {
  const [boops, setBoops] = useState<number>(() => {
    try {
      return Number(localStorage.getItem("kiki-hifives")) || 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("kiki-hifives", String(boops));
    } catch {
      /* private mode — kiki forgives */
    }
  }, [boops]);

  const onBoop = () => setBoops((b) => b + 1);

  return (
    <div id="top" className="grain relative min-h-screen overflow-x-clip bg-cream font-body text-ink">
      <Cursor />
      <Nav />
      <main>
        <Hero boops={boops} onBoop={onBoop} />
        <Marquee />
        <Work />
        <About onBoop={onBoop} />
        <Footer onBoop={onBoop} />
      </main>
    </div>
  );
}
