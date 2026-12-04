import { useEffect, useState } from "react";
import { site } from "../data/site.config";

function remaining(iso) {
  const diff = new Date(iso).getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
  };
}

export function Countdown() {
  const { countdown, weddingDateIso } = site;
  const [parts, setParts] = useState(() => remaining(weddingDateIso));

  useEffect(() => {
    const id = setInterval(() => setParts(remaining(weddingDateIso)), 1000);
    return () => clearInterval(id);
  }, [weddingDateIso]);

  return (
    <section id="countdown" className="relative py-12 sm:py-20 px-4 sm:px-6 bg-[var(--bg-dark)] text-white overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-3xl mx-auto text-center">
        <p className="font-cinzel text-xs tracking-[0.35em] text-[var(--gold-soft)] uppercase mb-2">
          COUNTDOWN TO MUHURAT
        </p>
        <h2 className="font-script text-4xl sm:text-6xl text-[var(--gold-primary)] drop-shadow-md">
          {countdown.heading}
        </h2>

        {parts ? (
          <div className="mt-10 grid grid-cols-4 gap-3 sm:gap-6 max-w-xl mx-auto">
            {[
              { key: "days", label: countdown.labels.days },
              { key: "hours", label: countdown.labels.hours },
              { key: "minutes", label: countdown.labels.minutes },
              { key: "seconds", label: countdown.labels.seconds },
            ].map(({ key, label }) => (
              <div
                key={key}
                className="relative rounded-2xl border border-[var(--border-gold)] bg-black/40 backdrop-blur-md p-4 flex flex-col items-center justify-center shadow-lg group hover:border-[var(--gold-primary)] transition-all"
              >
                <div className="font-cinzel text-3xl sm:text-5xl font-bold text-[var(--gold-soft)] tabular-nums tracking-tight drop-shadow">
                  {String(parts[key]).padStart(2, "0")}
                </div>
                <div className="mt-2 text-[0.65rem] sm:text-xs font-cinzel tracking-widest text-white/70 uppercase">
                  {label}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 p-6 rounded-2xl border border-[var(--border-gold)] bg-black/50 backdrop-blur-md">
            <h3 className="font-script text-4xl text-[var(--gold-soft)]">
              {countdown.arrivedHeading}
            </h3>
            <p className="mt-2 font-serif-display text-lg text-white/90">
              {countdown.arrivedMessage}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
