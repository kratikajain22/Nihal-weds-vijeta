import { useEffect } from "react";
import { site } from "./data/site.config";
import { scrollToHash } from "./lib/scrollToHash";
import { Hero } from "./components/Hero";
import { Invitation } from "./components/Invitation";
import { Countdown } from "./components/Countdown";
import { Lineup } from "./components/Lineup";
import { Families } from "./components/Families";
import { Venue } from "./components/Venue";
import { Footer } from "./components/Footer";
import { BottomNav } from "./components/BottomNav";
import { FloatingControls } from "./components/FloatingControls";
import { FallingPetals } from "./components/Florals";

export default function App() {
  useEffect(() => {
    const id = window.setTimeout(() => scrollToHash(), 50);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <>
      <a className="skip-link" href="#invitation">
        {site.skipLink}
      </a>

      {/* Global Continuous Falling Flowers & Leaves across the entire site */}
      <FallingPetals />

      {/* Hero Header with Ganesh Idol, Sanskrit Shloka & Envelope */}
      <Hero />

      <main>
        {/* Couple & Families Save the Date Invitation */}
        <Invitation />

        {/* Live Countdown Timer to Muhurat */}
        <Countdown />

        {/* 5 Events Schedule */}
        <Lineup />

        {/* Quote & The Families */}
        <Families />

        {/* Venue Location & Google Maps */}
        <Venue />
      </main>

      {/* Footer */}
      <Footer />

      {/* Background Music & Live Color Theme Selector */}
      <FloatingControls />

      {/* Floating Bottom Navigation */}
      <BottomNav />
    </>
  );
}
