import { useState } from "react";
import confetti from "canvas-confetti";
import { site } from "../data/site.config";

export function Hero() {
  const { shloka, hero } = site;
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenEnvelope = () => {
    setIsOpen(true);
    confetti({
      particleCount: 120,
      spread: 90,
      startVelocity: 45,
      origin: { y: 0.6 },
      colors: ["#d4af37", "#f5d199", "#c75a6b", "#7a8a6a", "#ffffff"],
    });

    setTimeout(() => {
      const inviteSec = document.getElementById("invitation");
      if (inviteSec) {
        inviteSec.scrollIntoView({ behavior: "smooth" });
      }
    }, 600);
  };

  return (
    <section
      id="hero"
      className="relative flex flex-col items-center overflow-hidden text-center bg-cover bg-center"
      style={{
        backgroundImage: `url('/assets/wedding-hero-BBfn2Y6k.jpg')`,
        minHeight: "100dvh",
        paddingTop: "env(safe-area-inset-top, 0px)",
        paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 80px)",
      }}
    >
      {/* Soft gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/20 backdrop-blur-[1px]" />

      {/* Floating Petals / Leaves */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-10" aria-hidden="true">
        <span className="petal text-xl" style={{ left: "10%", "--delay": "0s", "--dur": "10s", "--drift": "30px" }}>🌿</span>
        <span className="petal text-xl" style={{ left: "25%", "--delay": "2s", "--dur": "14s", "--drift": "-20px" }}>🌸</span>
        <span className="petal text-xl" style={{ left: "50%", "--delay": "4s", "--dur": "11s", "--drift": "40px" }}>✨</span>
        <span className="petal text-xl" style={{ left: "75%", "--delay": "1s", "--dur": "13s", "--drift": "-30px" }}>🌼</span>
        <span className="petal text-xl" style={{ left: "90%", "--delay": "3s", "--dur": "12s", "--drift": "20px" }}>🌿</span>
      </div>

      {/* Main content — evenly spaced using justify-between so nothing is cut off */}
      <div
        className="relative z-20 flex flex-col items-center w-full max-w-md mx-auto px-4"
        style={{
          flex: 1,
          justifyContent: "space-evenly",
          paddingTop: "12px",
          paddingBottom: "8px",
          minHeight: "100%",
        }}
      >
        {/* Ganesh Idol */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-amber-400/30 blur-2xl animate-pulse-subtle" />
          <img
            src="/assets/ganesh-idol-TubyYjSJ.png"
            alt="Lord Ganesha Idol"
            className="relative h-16 sm:h-28 w-auto drop-shadow-[0_0_20px_rgba(212,175,55,0.7)] animate-float"
          />
        </div>

        {/* Sanskrit Shloka */}
        <p className="font-serif-display text-xs sm:text-base text-amber-200 tracking-wide leading-snug sm:leading-relaxed max-w-[240px] sm:max-w-xl mx-auto drop-shadow-md">
          {shloka}
        </p>

        {/* Decorative Divider */}
        <div className="flex items-center justify-center gap-3 w-full max-w-[200px]">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          <span className="text-amber-400 text-sm">🌸</span>
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
        </div>

        {/* Save The Date Badge */}
        <span className="inline-block font-cinzel text-[10px] sm:text-sm tracking-[0.3em] text-amber-300 uppercase px-3 py-1 rounded-full border border-amber-400/40 bg-black/40 backdrop-blur-md">
          {hero.kicker}
        </span>

        {/* Envelope Interactive Card */}
        <div className="relative cursor-pointer group" onClick={handleOpenEnvelope}>
          <div
            className={`relative transition-transform duration-500 active:scale-95 hover:scale-105 ${
              isOpen ? "animate-envelope-open" : ""
            }`}
            style={{ perspective: "1000px" }}
          >
            <img
              src="/assets/envelope-PE3Id_YU.png"
              alt="Wedding invitation envelope"
              className="w-[190px] sm:w-[320px] md:w-[380px] h-auto drop-shadow-2xl mx-auto"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-cinzel text-[9px] sm:text-xs tracking-widest text-amber-200 uppercase bg-black/60 px-3 py-1.5 rounded-full border border-amber-400/50 backdrop-blur-sm group-hover:bg-amber-500 group-hover:text-black transition-all">
                {hero.envelopeText}
              </span>
            </div>
          </div>
        </div>

        {/* Tap Instruction */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-black/75 text-amber-300 border border-amber-400/60 shadow-2xl backdrop-blur-md font-cinzel text-[10px] sm:text-sm font-semibold tracking-wider animate-pulse-subtle">
          <span>💌</span>
          <span>{hero.tapInstruction}</span>
        </div>
      </div>
    </section>
  );
}
