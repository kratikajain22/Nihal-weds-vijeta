import { site } from "../data/site.config";
import { MapPin, Navigation } from "lucide-react";

export function Venue() {
  const { venue } = site;

  return (
    <section id="venue" className="relative scroll-mt-6 py-12 sm:py-20 px-4 sm:px-6 bg-[var(--bg-cream)]">
      <div className="relative max-w-4xl mx-auto text-center">
        <p className="font-cinzel text-xs sm:text-sm tracking-[0.3em] text-[var(--gold-primary)] uppercase">
          {venue.eyebrow}
        </p>
        <h2 className="font-script text-4xl sm:text-6xl text-[var(--rose-deep)] mt-2">
          {venue.heading}
        </h2>

        <div className="my-4 flex items-center justify-center gap-3 max-w-xs mx-auto">
          <span className="h-px flex-1 bg-[var(--gold-soft)]/60" />
          <span className="text-xl">📍</span>
          <span className="h-px flex-1 bg-[var(--gold-soft)]/60" />
        </div>

        <p className="font-serif-display text-xl sm:text-2xl text-[var(--text-main)] max-w-xl mx-auto mt-4 font-semibold">
          {venue.name}
        </p>
        <p className="font-sans text-sm sm:text-base text-[var(--text-muted)] mt-1">
          {venue.address}
        </p>

        {/* Embedded Google Map */}
        <div className="mt-8 rounded-3xl overflow-hidden border border-[var(--border-gold)] shadow-2xl bg-[var(--bg-card)]">
          <iframe
            title="Venue Location Map"
            src={venue.embedUrl}
            className="w-full h-[260px] sm:h-[380px] border-0"
            loading="lazy"
            allowFullScreen
          />
        </div>

        {/* Get Directions Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={venue.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full font-cinzel text-xs font-bold tracking-widest bg-[var(--gradient-gold)] text-black shadow-lg hover:scale-105 transition-all"
          >
            <Navigation className="w-4 h-4 fill-current" />
            <span>APPLE MAPS</span>
          </a>
          {venue.googleMapsUrl && (
            <a
              href={venue.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full font-cinzel text-xs font-bold tracking-widest border border-[var(--border-gold)] bg-[var(--bg-card)] text-[var(--text-main)] shadow-lg hover:scale-105 transition-all"
            >
              <MapPin className="w-4 h-4" />
              <span>GOOGLE MAPS</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
