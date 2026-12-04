import { site } from "../data/site.config";
import { MapPin } from "lucide-react";

export function Lineup() {
  const { eventsHeading, events } = site;

  return (
    <section id="events" className="scroll-mt-6 py-12 sm:py-20 px-4 sm:px-6 bg-[var(--bg-sage)] relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="font-cinzel text-xs sm:text-sm tracking-[0.3em] text-[var(--gold-primary)] uppercase">
            CELEBRATIONS
          </p>
          <h2 className="font-script font-semibold text-4xl sm:text-5xl md:text-7xl text-[var(--rose-deep)] mt-2">
            {eventsHeading}
          </h2>

          <div className="my-4 flex items-center justify-center gap-3 max-w-xs mx-auto">
            <span className="h-px flex-1 bg-[var(--gold-soft)]/60" />
            <span className="text-xl">✨</span>
            <span className="h-px flex-1 bg-[var(--gold-soft)]/60" />
          </div>
        </div>

        {/* 2-Column Grid matching target site screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {events.map((evt, idx) => {
            const isRightSide = idx % 2 === 1;

            return (
              <div
                key={evt.id || idx}
                className="group relative rounded-3xl overflow-hidden border border-[var(--border-gold)] shadow-2xl min-h-[360px] sm:min-h-[460px] flex items-center text-white transition-all duration-300 hover:shadow-[0_15px_40px_rgba(0,0,0,0.4)]"
              >
                {/* Full Bleed Background Image */}
                <img
                  src={evt.bg}
                  alt={evt.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Dark Vignette Overlay for Crisp Reading */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/75 backdrop-blur-[0.5px]" />

                {/* Couple Cutout Illustration (Left / Right Alternating) */}
                {evt.couple && (
                  <img
                    src={evt.couple}
                    alt={`${evt.title} illustration`}
                    className={`absolute bottom-0 h-56 sm:h-72 md:h-80 w-auto object-contain pointer-events-none drop-shadow-2xl z-10 transition-transform duration-500 group-hover:scale-105 ${
                      isRightSide ? "right-0 sm:right-2" : "left-0 sm:left-2"
                    }`}
                  />
                )}

                {/* Card Content — pushed to opposite side of character */}
                <div
                  className={`relative z-20 flex flex-col text-center py-6 px-3 sm:px-4 w-[58%] sm:w-[55%] ${
                    isRightSide ? "mr-auto ml-4 sm:ml-6" : "ml-auto mr-4 sm:mr-6"
                  }`}
                >
                  {/* Frosted glass backdrop */}
                  <div className="absolute inset-0 rounded-2xl bg-black/45 backdrop-blur-sm border border-white/10 shadow-xl" />

                  <div className="relative z-10 flex flex-col items-center">
                    {/* Event Title (Cursive Font) */}
                    <h3 className="font-cursive text-3xl sm:text-5xl text-white drop-shadow-md tracking-wide leading-tight">
                      {evt.title}
                    </h3>

                    {/* Subtitle Description */}
                    <p className="font-serif-display italic text-[11px] sm:text-sm text-amber-100/90 mt-1.5 leading-relaxed drop-shadow">
                      {evt.description}
                    </p>

                    {/* Gold Ornament Divider */}
                    <div className="my-2.5 text-amber-300 text-base">✿</div>

                    {/* DATE Section */}
                    <div className="mb-2">
                      <p className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.3em] text-amber-300 uppercase font-semibold">
                        DATE
                      </p>
                      <p className="font-serif-display text-sm sm:text-base font-semibold text-white mt-0.5 drop-shadow">
                        {evt.day} · {evt.date}
                      </p>
                    </div>

                    {/* TIME Section */}
                    <div className="mb-2">
                      <p className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.3em] text-amber-300 uppercase font-semibold">
                        TIME
                      </p>
                      <p className="font-serif-display text-sm sm:text-base font-semibold text-white mt-0.5 drop-shadow">
                        {evt.time}
                      </p>
                    </div>

                    {/* VENUE Section */}
                    <div className="mb-4">
                      <p className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.3em] text-amber-300 uppercase font-semibold">
                        VENUE
                      </p>
                      <p className="font-serif-display text-[11px] sm:text-sm font-medium text-white/95 mt-0.5 leading-snug drop-shadow">
                        {evt.venue}
                      </p>
                    </div>

                    {/* Google Maps Button */}
                    <a
                      href={
                        evt.mapUrl ||
                        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          evt.venue
                        )}`
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-cinzel text-[10px] tracking-wider bg-black/60 text-amber-200 border border-amber-300/40 backdrop-blur-md hover:bg-amber-400 hover:text-black transition-all shadow-md"
                    >
                      <MapPin className="w-3 h-3" />
                      <span>Open Map</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
