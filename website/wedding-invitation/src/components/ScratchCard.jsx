import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";

export function ScratchCard({ children, onRevealed }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const lastPosRef = useRef(null);
  const strokeDistanceRef = useRef(0);
  const [isScratching, setIsScratching] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  // Initialize and draw gold scratch layer
  const drawCover = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Handle high DPI screens
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.scale(dpr, dpr);

    // Gold metallic gradient background
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#d4af37");
    grad.addColorStop(0.3, "#fcf6ba");
    grad.addColorStop(0.6, "#aa771c");
    grad.addColorStop(1, "#fbf5b7");

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Decorative inner border
    ctx.strokeStyle = "rgba(255, 255, 255, 0.6)";
    ctx.lineWidth = 2;
    ctx.strokeRect(8, 8, width - 16, height - 16);

    // Text on scratch cover (Only SCRATCH TO REVEAL DATE centered)
    ctx.fillStyle = "#3b2418";
    ctx.font = 'bold 15px "Cinzel", Georgia, serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦ SCRATCH TO REVEAL DATE ✦", width / 2, height / 2);
  };

  useEffect(() => {
    drawCover();
    window.addEventListener("resize", drawCover);
    return () => window.removeEventListener("resize", drawCover);
  }, []);

  const scratch = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Standard scratch brush radius 22px
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    // Track distance moved to require real 7-8 back & forth strokes
    if (lastPosRef.current) {
      const dist = Math.hypot(x - lastPosRef.current.x, y - lastPosRef.current.y);
      strokeDistanceRef.current += dist;
    }
    lastPosRef.current = { x, y };

    checkScratchPercentage(ctx, canvas.width, canvas.height);
  };

  const checkScratchPercentage = (ctx, w, h) => {
    try {
      const imageData = ctx.getImageData(0, 0, w, h);
      const pixels = imageData.data;
      let transparentCount = 0;

      for (let i = 3; i < pixels.length; i += 16) {
        if (pixels[i] === 0) {
          transparentCount++;
        }
      }

      const totalSampled = pixels.length / 16;
      const percent = (transparentCount / totalSampled) * 100;

      // Only reveal after substantial scratch work (45% cleared or ~800px total stroke distance)
      if ((percent > 45 || strokeDistanceRef.current > 800) && !isRevealed) {
        triggerFullReveal();
      }
    } catch (e) {
      // Fallback
    }
  };

  const triggerFullReveal = () => {
    if (isRevealed) return;
    setIsRevealed(true);
    if (onRevealed) onRevealed();

    // Trigger celebratory confetti
    confetti({
      particleCount: 130,
      spread: 90,
      startVelocity: 45,
      origin: { y: 0.6 },
      colors: ["#d4af37", "#f5d199", "#c75a6b", "#7a8a6a", "#ffffff"],
    });
  };

  // Pointer event handlers for touch & mouse
  const handlePointerDown = (e) => {
    setIsScratching(true);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      lastPosRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    scratch(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!isScratching) return;
    scratch(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    setIsScratching(false);
    lastPosRef.current = null;
  };

  return (
    <div
      ref={containerRef}
      className="relative rounded-3xl overflow-hidden border border-[var(--border-gold)] bg-[var(--bg-card)] shadow-2xl max-w-md mx-auto my-10 touch-none select-none"
    >
      {/* Underlying Date Content (Secret to be revealed) */}
      <div className="p-8 text-center">{children}</div>

      {/* Overlying Scratch Canvas (Requires true 7-8 back & forth strokes) */}
      {!isRevealed && (
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="absolute inset-0 z-20 cursor-grab active:cursor-grabbing transition-opacity duration-500"
        />
      )}
    </div>
  );
}
