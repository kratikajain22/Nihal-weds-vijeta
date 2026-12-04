import { site } from "../data/site.config";

export function Footer() {
  const { footer } = site;

  return (
    <footer className="bg-[var(--bg-dark)] text-white py-16 px-6 text-center pb-28 relative overflow-hidden">
      <div className="relative z-10 max-w-2xl mx-auto">
        <p className="font-cinzel text-xs tracking-[0.4em] text-[var(--gold-soft)] uppercase">
          {footer.eyebrow}
        </p>

        <h3 className="font-script font-semibold text-5xl sm:text-6xl text-[var(--gold-soft)] mt-3 capitalize">
          {footer.names}
        </h3>

        <div className="my-5 flex items-center justify-center gap-3 max-w-xs mx-auto">
          <span className="h-px w-12 bg-[var(--gold-soft)]/40" />
          <span className="text-2xl">💐</span>
          <span className="h-px w-12 bg-[var(--gold-soft)]/40" />
        </div>

        <p className="font-serif-display text-lg italic text-white/80">
          {footer.date}
        </p>
        <p className="mt-3 font-cinzel text-base sm:text-lg tracking-widest text-gold-gradient font-bold" style={{ background: "linear-gradient(135deg, #bf953f, #fcf6ba, #b38728)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          {footer.hashtag}
        </p>

        <div className="mt-8 text-xs font-serif-display text-white/50">
          Crafted with love for Nihal & Vijeta
        </div>
      </div>
    </footer>
  );
}
