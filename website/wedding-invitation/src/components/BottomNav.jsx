import { useEffect, useState } from "react";
import { navItems } from "../data/site.config";

export function BottomNav() {
  const [active, setActive] = useState(navItems[0]?.id);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.15, 0.4, 0.7] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="fixed bottom-4 left-1/2 z-40 w-[min(94%,32rem)] -translate-x-1/2"
      aria-label="Main sections"
    >
      <div className="nav-scroll rounded-full border border-[var(--border-gold)] bg-[var(--bg-card)]/90 px-1 py-1 shadow-2xl backdrop-blur-md">
        <ul className="flex items-center justify-around gap-0.5">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`inline-flex items-center justify-center rounded-full px-2 py-1 text-[10px] font-cinzel tracking-wide whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-[var(--gradient-gold)] text-black font-bold shadow-md scale-105"
                      : "text-[var(--text-main)] opacity-80 hover:opacity-100 hover:text-[var(--gold-primary)]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
