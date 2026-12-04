import { useRef, useState, useEffect } from "react";
import { site } from "../data/site.config";
import { Music, Volume2, VolumeX, Palette, Check } from "lucide-react";

export function FloatingControls() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTheme, setCurrentTheme] = useState("emerald-gold");
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const { music, themes } = site;

  // Apply theme to html element
  const applyTheme = (themeId) => {
    setCurrentTheme(themeId);
    document.documentElement.setAttribute("data-theme", themeId);
    setShowThemeMenu(false);
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(
        () => setIsPlaying(true),
        (err) => console.log("Audio autoplay prevented:", err)
      );
    }
  };

  return (
    <div className="fixed bottom-24 right-4 z-40 flex flex-col gap-3 items-end">
      <audio ref={audioRef} src={music.src} loop preload="auto" />

      {/* Theme Switcher Dropdown Menu */}
      {showThemeMenu && (
        <div className="bg-[var(--bg-card)] border border-[var(--border-gold)] p-3 rounded-2xl shadow-2xl backdrop-blur-lg flex flex-col gap-2 min-w-[200px] animate-fade-in mb-1">
          <p className="font-cinzel text-[0.65rem] tracking-widest text-[var(--gold-primary)] uppercase px-2 py-1 border-b border-[var(--border-gold)]/40 font-bold">
            Trending Color Palettes
          </p>
          {themes.map((th) => (
            <button
              key={th.id}
              onClick={() => applyTheme(th.id)}
              className={`flex items-center justify-between text-left text-xs font-sans px-3 py-2 rounded-xl transition-all ${
                currentTheme === th.id
                  ? "bg-[var(--gold-primary)] text-black font-semibold"
                  : "hover:bg-[var(--bg-sage)] text-[var(--text-main)]"
              }`}
            >
              <div>
                <span className="block font-medium">{th.label}</span>
                <span className="text-[0.65rem] opacity-75">{th.badge}</span>
              </div>
              {currentTheme === th.id && <Check className="w-4 h-4 ml-2 flex-shrink-0" />}
            </button>
          ))}
        </div>
      )}

      {/* Floating Buttons Group */}
      <div className="flex items-center gap-2">
        {/* Color Theme Switcher Button */}
        <button
          onClick={() => setShowThemeMenu(!showThemeMenu)}
          className="relative p-3 rounded-full border border-[var(--border-gold)] bg-[var(--bg-card)] text-[var(--gold-primary)] shadow-xl hover:scale-110 transition-all flex items-center justify-center group"
          aria-label="Change color theme"
          title="Choose trending color theme"
        >
          <Palette className="w-5 h-5" />
          <span className="absolute right-full mr-2 px-2.5 py-1 rounded-md bg-black/80 text-amber-200 text-[0.65rem] font-cinzel whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Colors
          </span>
        </button>

        {/* Music Play/Pause Button */}
        <button
          onClick={toggleMusic}
          className={`relative p-3 rounded-full border border-[var(--border-gold)] shadow-xl transition-all flex items-center justify-center group ${
            isPlaying
              ? "bg-[var(--gold-primary)] text-black animate-pulse-subtle"
              : "bg-[var(--bg-card)] text-[var(--gold-primary)]"
          }`}
          aria-label={isPlaying ? music.labelPause : music.labelPlay}
          title={isPlaying ? "Mute Music" : "Play Music"}
        >
          {isPlaying ? (
            <Volume2 className="w-5 h-5 animate-spin-slow" />
          ) : (
            <VolumeX className="w-5 h-5 opacity-70" />
          )}

          <span className="absolute right-full mr-2 px-2.5 py-1 rounded-md bg-black/80 text-amber-200 text-[0.65rem] font-cinzel whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            {isPlaying ? "Pause Music" : "Play Shehnai Music"}
          </span>
        </button>
      </div>
    </div>
  );
}
