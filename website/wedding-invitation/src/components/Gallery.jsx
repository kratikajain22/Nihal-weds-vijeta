import { useState } from "react";
import { site } from "../data/site.config";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export function Gallery() {
  const { gallery } = site;
  const [activeIdx, setActiveIdx] = useState(null);

  const photos = gallery.photos || [];

  return (
    <section id="gallery" className="relative scroll-mt-6 py-20 px-6 bg-[var(--bg-sage)]">
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-cinzel text-xs sm:text-sm tracking-[0.3em] text-[var(--gold-primary)] uppercase">
          {gallery.eyebrow}
        </p>
        <h2 className="font-script text-5xl sm:text-6xl text-[var(--rose-deep)] mt-2">
          {gallery.heading}
        </h2>

        <div className="my-4 flex items-center justify-center gap-3 max-w-xs mx-auto">
          <span className="h-px flex-1 bg-[var(--gold-soft)]/60" />
          <span className="text-xl">📸</span>
          <span className="h-px flex-1 bg-[var(--gold-soft)]/60" />
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((item, index) => (
            <div
              key={index}
              onClick={() => setActiveIdx(index)}
              className="group relative rounded-2xl overflow-hidden border border-[var(--border-gold)] bg-[var(--bg-card)] shadow-lg cursor-pointer h-64 hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={item.src}
                alt={item.caption || "Wedding photo"}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-left">
                <span className="font-cinzel text-xs text-[var(--gold-soft)] font-semibold uppercase">
                  {item.caption}
                </span>
                <div className="flex items-center gap-1 text-white text-xs mt-1">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Tap to view full screen</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeIdx !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={() => setActiveIdx(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
            aria-label="Close photo viewer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={() => setActiveIdx((prev) => (prev > 0 ? prev - 1 : photos.length - 1))}
            className="absolute left-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="max-w-4xl max-h-[85vh] text-center">
            <img
              src={photos[activeIdx].src}
              alt={photos[activeIdx].caption || "Full view"}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain mx-auto border border-amber-400/40 shadow-2xl"
            />
            {photos[activeIdx].caption && (
              <p className="mt-4 font-cinzel text-sm text-amber-200 tracking-wider">
                {photos[activeIdx].caption}
              </p>
            )}
          </div>

          <button
            onClick={() => setActiveIdx((prev) => (prev < photos.length - 1 ? prev + 1 : 0))}
            className="absolute right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
