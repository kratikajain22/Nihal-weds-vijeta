import { site } from "../data/site.config";

export function Families() {
  const { families, quote } = site;

  return (
    <>
      {/* Quote Section */}
      <section className="relative py-12 sm:py-24 px-4 sm:px-6 bg-[var(--bg-cream)] text-center">
        <div className="relative max-w-2xl mx-auto">
          <h2 className="font-script text-4xl sm:text-5xl sm:text-6xl text-[var(--rose-deep)] drop-shadow-sm">
            {quote.heading}
          </h2>

          <div className="my-5 flex items-center justify-center gap-3 max-w-xs mx-auto">
            <span className="h-px flex-1 bg-[var(--gold-soft)]/50" />
            <span className="text-xl">💐</span>
            <span className="h-px flex-1 bg-[var(--gold-soft)]/50" />
          </div>

          <p className="font-serif-display italic text-xl sm:text-2xl text-[var(--text-main)] leading-relaxed max-w-xl mx-auto">
            "{quote.subtext}"
          </p>
        </div>
      </section>

      {/* Families Section */}
      <section id="families" className="relative scroll-mt-6 py-12 sm:py-20 px-4 sm:px-6 bg-[var(--bg-sage)]">
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="font-cinzel text-xs sm:text-sm tracking-[0.3em] text-[var(--gold-primary)] uppercase">
            {families.eyebrow}
          </p>
          <h2 className="font-script text-4xl sm:text-6xl text-[var(--rose-deep)] mt-2">
            {families.title}
          </h2>

          <div className="my-4 flex items-center justify-center gap-3 max-w-xs mx-auto">
            <span className="h-px flex-1 bg-[var(--gold-soft)]/60" />
            <span className="text-xl">🕊️</span>
            <span className="h-px flex-1 bg-[var(--gold-soft)]/60" />
          </div>

          <p className="font-serif-display text-lg text-[var(--text-muted)] italic mb-10">
            {families.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Groom's Family Card */}
            <div className="p-5 sm:p-8 rounded-3xl border border-[var(--border-gold)] bg-[var(--bg-card)] shadow-lg hover:shadow-xl transition-all text-center">
              <span className="font-cinzel text-xs tracking-widest text-[var(--gold-primary)] uppercase block mb-3">
                Chaurasiya — Groom's Side
              </span>
              <h3 className="font-script text-4xl text-[var(--text-rose)] mb-4">
                Groom's Side
              </h3>
              <div className="space-y-2 font-serif-display text-lg text-[var(--text-main)]">
                {families.groomParents.map((parent) => (
                  <p key={parent} className="font-medium">
                    {parent}
                  </p>
                ))}
              </div>
            </div>

            {/* Bride's Family Card */}
            <div className="p-5 sm:p-8 rounded-3xl border border-[var(--border-gold)] bg-[var(--bg-card)] shadow-lg hover:shadow-xl transition-all text-center">
              <span className="font-cinzel text-xs tracking-widest text-[var(--gold-primary)] uppercase block mb-3">
                Chaurasiya — Bride's Side
              </span>
              <h3 className="font-script text-4xl text-[var(--text-rose)] mb-4">
                Bride's Side
              </h3>
              <div className="space-y-2 font-serif-display text-lg text-[var(--text-main)]">
                {families.brideParents.map((parent) => (
                  <p key={parent} className="font-medium">
                    {parent}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
