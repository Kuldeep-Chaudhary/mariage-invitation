import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface BandhejScratchCardProps {
  revealedValue: string;
  bottomLabel: string;
  scratchLabel: string;
  isHindi: boolean;
  forceReveal: boolean;
  onRevealed: () => void;
}

/**
 * Interactive HTML5 Canvas scratch-off card dressed in a magenta Rajasthani
 * Bandhej tie-dye pattern with gold border & star diamond motif.
 * Supports smooth mobile touch scratching (`touch-action: none`) and desktop mouse.
 */
export const BandhejScratchCard: React.FC<BandhejScratchCardProps> = ({
  revealedValue,
  bottomLabel,
  scratchLabel,
  isHindi,
  forceReveal,
  onRevealed,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [isDone, setIsDone] = useState(false);

  const paintBandhejOverlay = useCallback(
    (canvas: HTMLCanvasElement) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;

      // Rich magenta Bandhej base gradient
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#c2185b');
      bg.addColorStop(0.5, '#9d174d');
      bg.addColorStop(1, '#7a103c');
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Traditional diamond Bandhej dot clusters
      const step = 38;
      ctx.fillStyle = 'rgba(255, 241, 224, 0.72)';
      for (let y = 18; y < h - 12; y += step) {
        for (let x = 18; x < w - 12; x += step) {
          const offsetX = ((y / step) % 2) * (step / 2);
          const cx = x + offsetX;
          if (cx > w - 14) continue;
          // 4-dot tie-dye diamond motif
          const r = 2.1;
          ctx.beginPath();
          ctx.arc(cx, y - 4, r, 0, Math.PI * 2);
          ctx.arc(cx + 4, y, r, 0, Math.PI * 2);
          ctx.arc(cx, y + 4, r, 0, Math.PI * 2);
          ctx.arc(cx - 4, y, r, 0, Math.PI * 2);
          ctx.fill();

          // Tiny center dot
          ctx.fillStyle = 'rgba(253, 224, 71, 0.55)';
          ctx.beginPath();
          ctx.arc(cx, y, 1.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(255, 241, 224, 0.72)';
        }
      }

      // Soft magenta translucent ribbon behind label for legibility
      ctx.fillStyle = 'rgba(136, 19, 55, 0.55)';
      ctx.fillRect(0, h / 2 - 28, w, 56);

      // Double gold inset frame
      ctx.strokeStyle = 'rgba(250, 224, 150, 0.85)';
      ctx.lineWidth = 3;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.strokeStyle = 'rgba(250, 224, 150, 0.4)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(14, 14, w - 28, h - 28);

      // Small gold 4-point star diamond above label
      const sx = w / 2;
      const sy = h / 2 - 58;
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.moveTo(sx, sy - 11);
      ctx.quadraticCurveTo(sx + 2, sy - 2, sx + 11, sy);
      ctx.quadraticCurveTo(sx + 2, sy + 2, sx, sy + 11);
      ctx.quadraticCurveTo(sx - 2, sy + 2, sx - 11, sy);
      ctx.quadraticCurveTo(sx - 2, sy - 2, sx, sy - 11);
      ctx.fill();

      // Prompt label
      ctx.fillStyle = '#fffbeb';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = isHindi
        ? '600 32px "Noto Serif Devanagari", serif'
        : '600 28px "Cormorant Garamond", serif';
      ctx.fillText(scratchLabel, w / 2, h / 2);
    },
    [isHindi, scratchLabel],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isDone) return;
    paintBandhejOverlay(canvas);
  }, [paintBandhejOverlay, isDone]);

  useEffect(() => {
    if (forceReveal && !isDone) {
      setIsDone(true);
      onRevealed();
    }
  }, [forceReveal, isDone, onRevealed]);

  const checkProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isDone) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentPixels = 0;
    const stride = 24; // sample every 6th pixel for fast mobile perf
    let total = 0;
    for (let i = 3; i < data.length; i += stride) {
      total += 1;
      if (data[i] < 120) transparentPixels += 1;
    }

    if (transparentPixels / total >= 0.42) {
      setIsDone(true);
      onRevealed();
    }
  }, [isDone, onRevealed]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const scratchAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 44;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    } else {
      ctx.moveTo(x - 0.5, y - 0.5);
    }
    ctx.lineTo(x, y);
    ctx.stroke();

    lastPointRef.current = { x, y };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isDone) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    const pt = getCoords(e);
    if (pt) scratchAt(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isDone) return;
    const pt = getCoords(e);
    if (pt) scratchAt(pt.x, pt.y);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkProgress();
  };

  return (
    <div className="flex flex-col items-center">
      <motion.div
        whileHover={isDone ? {} : { y: -3 }}
        className="relative w-full aspect-[4/5] max-w-[195px] rounded-2xl overflow-hidden border-[2px] border-[#d4942a]/85 shadow-[0_14px_30px_-10px_rgba(124,16,59,0.38)] bg-gradient-to-br from-[#fffdf7] via-[#faeed7] to-[#f4dfba]"
      >
        {/* Revealed sacred date layer underneath */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center">
          <div className="w-full h-full rounded-xl border border-[#d4942a]/45 flex flex-col items-center justify-center bg-[#fffaf0]/60">
            <span className="w-2 h-2 rotate-45 bg-[#d4942a] mb-3 opacity-80" />
            <motion.span
              animate={isDone ? { scale: [0.92, 1.08, 1] } : {}}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className={`text-2xl sm:text-3xl md:text-[2.15rem] font-bold text-[#9d174d] leading-tight ${
                isHindi ? 'font-hindiDisplay' : 'font-englishDisplay'
              }`}
            >
              {revealedValue}
            </motion.span>
            <span className="w-2 h-2 rotate-45 bg-[#d4942a] mt-3 opacity-80" />
          </div>
        </div>

        {/* Scratchable Bandhej Fabric Canvas Overlay */}
        <motion.canvas
          ref={canvasRef}
          width={240}
          height={300}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          animate={{ opacity: isDone ? 0 : 1, scale: isDone ? 1.06 : 1 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          style={{ touchAction: 'none' }}
          className={`relative z-10 w-full h-full cursor-crosshair select-none ${
            isDone ? 'pointer-events-none' : ''
          }`}
          aria-label={`Scratch card for ${bottomLabel}`}
        />
      </motion.div>

      <span
        className={`mt-3 text-xs sm:text-sm tracking-widest text-[#7c3f26] font-medium ${
          isHindi ? 'font-hindiBody' : 'font-englishBody uppercase text-[11px] tracking-[0.22em]'
        }`}
      >
        {bottomLabel}
      </span>
    </div>
  );
};
