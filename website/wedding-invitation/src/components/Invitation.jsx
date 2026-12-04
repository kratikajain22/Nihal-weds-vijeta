import { useState } from "react";
import { site } from "../data/site.config";
import { ScratchCard } from "./ScratchCard";

export function Invitation() {
  const { couple, displayDate, hashtag } = site;
  const [revealed, setRevealed] = useState(false);

  return (
    <section id="invitation" className="relative scroll-mt-6 py-12 sm:py-20 px-4 sm:px-6 bg-[var(--bg-cream)]">
      {/* Top Ornamental Divider */}
      <div className="flex items-center justify-center gap-3 max-w-sm mx-auto mb-10">
        <span className="h-px flex-1 bg-[var(--gold-soft)]/50" />
        <span className="text-xl text-[var(--gold-primary)]">🪷</span>
        <span className="h-px flex-1 bg-[var(--gold-soft)]/50" />
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Eyebrow */}
        <p className="font-cinzel text-xs sm:text-sm tracking-[0.3em] text-[var(--text-muted)] uppercase">
          Together with our families
        </p>

        {/* Couple Photo — at the top */}
        <div className="mt-8 mb-2 flex flex-col items-center gap-3 w-full">
          <div
            style={{
              padding: "5px",
              borderRadius: "20px",
              background: "linear-gradient(135deg, #d4af37, #f5d199, #c75a6b, #d4af37)",
              boxShadow: "0 0 50px rgba(212,175,55,0.4), 0 12px 40px rgba(199,90,107,0.3)",
              display: "inline-block",
              maxWidth: "100%",
            }}
          >
            <div
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                width: "min(280px, calc(100vw - 64px))",
                height: "min(320px, calc((100vw - 64px) * 1.14))",
                border: "3px solid rgba(255,255,255,0.5)",
                background: "#fff",
              }}
            >
              <img
                src="/photos/couple.jpeg"
                alt="Nihal & Vijeta"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  transition: "transform 0.6s ease",
                  display: "block",
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
          </div>
          <p className="font-cinzel text-xs tracking-[0.3em] text-[var(--gold-primary)] uppercase opacity-80">
            💍 Together Forever 💍
          </p>
        </div>

        {/* Groom Section */}
        <div className="mt-8">
          <h2 className="font-script font-semibold text-4xl sm:text-5xl md:text-7xl text-[var(--text-rose)] tracking-tight capitalize drop-shadow-sm">
            {couple.groom.name}
          </h2>
          <p className="mt-3 font-serif-display text-base sm:text-lg text-[var(--text-muted)]">
            S/o {couple.groom.father}
            <br />
            & {couple.groom.mother}
          </p>
        </div>

        {/* Connector */}
        <div className="my-4">
          <span className="font-cursive text-3xl sm:text-4xl text-[var(--rose-deep)] italic">
            with
          </span>
        </div>

        {/* Bride Section */}
        <div className="mb-12">
          <h2 className="font-script font-semibold text-4xl sm:text-5xl md:text-7xl text-[var(--text-rose)] tracking-tight capitalize drop-shadow-sm">
            {couple.bride.name}
          </h2>
          <p className="mt-3 font-serif-display text-base sm:text-lg text-[var(--text-muted)]">
            D/o {couple.bride.father}
            <br />
            & {couple.bride.mother}
          </p>
        </div>

        {/* Heartfelt Invitation Message */}
        <div className="relative my-10 mx-auto max-w-xl">
          {/* Decorative top divider */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--gold-soft)] to-transparent" />
            <span className="text-2xl">🌸</span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--gold-soft)] to-transparent" />
          </div>

          {/* Message Card */}
          <div className="relative px-5 sm:px-8 py-5 sm:py-6 rounded-2xl border border-[var(--border-gold)] bg-gradient-to-br from-[var(--bg-sage)] to-[var(--bg-card)] shadow-md overflow-hidden">
            {/* Subtle corner decorations */}
            <span className="absolute top-3 left-3 text-[var(--gold-soft)] text-lg opacity-60 select-none">✦</span>
            <span className="absolute top-3 right-3 text-[var(--gold-soft)] text-lg opacity-60 select-none">✦</span>
            <span className="absolute bottom-3 left-3 text-[var(--gold-soft)] text-lg opacity-60 select-none">✦</span>
            <span className="absolute bottom-3 right-3 text-[var(--gold-soft)] text-lg opacity-60 select-none">✦</span>

            <p className="font-serif-display text-lg sm:text-xl md:text-2xl italic text-[var(--text-main)] leading-relaxed text-center px-2">
              "We invite you to celebrate our wedding and witness the beginning of our journey together as{" "}
              <span className="font-semibold not-italic text-[var(--rose-deep)]">Husband & Wife</span>."
            </p>
          </div>

          {/* Decorative bottom divider */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--gold-soft)] to-transparent" />
            <span className="text-2xl">🌺</span>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--gold-soft)] to-transparent" />
          </div>
        </div>

        {/* Interactive Scratch Card for Date Reveal */}
        <ScratchCard onRevealed={() => setRevealed(true)}>
          <div className="relative">
            <p className="font-cinzel text-xs tracking-[0.3em] text-[var(--gold-primary)] uppercase">
              Save The Date
            </p>
            <h3 className="font-script font-bold text-4xl sm:text-5xl text-[var(--rose-deep)] mt-2">
              {displayDate}
            </h3>
            <p className="mt-3 font-cinzel text-xs tracking-widest text-[var(--text-muted)]">
              {hashtag}
            </p>

            {revealed && (
              <div className="mt-4 text-xs font-serif-display italic text-[var(--rose-deep)] animate-pulse-subtle">
                💖 Date Revealed! We look forward to seeing you!
              </div>
            )}
          </div>
        </ScratchCard>
      </div>

      {/* Bottom Ornamental Divider */}
      <div className="flex items-center justify-center gap-3 max-w-sm mx-auto mt-12">
        <span className="h-px flex-1 bg-[var(--gold-soft)]/50" />
        <span className="text-xl text-[var(--gold-primary)]">🌺</span>
        <span className="h-px flex-1 bg-[var(--gold-soft)]/50" />
      </div>
    </section>
  );
}
