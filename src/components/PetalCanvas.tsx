import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  type: 'rose' | 'marigold' | 'sparkle' | 'ivory';
  opacity: number;
}

interface PetalCanvasProps {
  mode: 'cover' | 'invite' | 'ivory';
  burstTrigger?: number;
}

/**
 * Lightweight 60fps HTML5 Canvas for drifting marigold & rose petals (invite mode)
 * or warm golden dust particles (cover mode). Respects prefers-reduced-motion.
 */
export const PetalCanvas: React.FC<PetalCanvasProps> = ({ mode, burstTrigger = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const burstRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const isMobile = width < 640;
    const baseCount =
      mode === 'cover' ? (isMobile ? 28 : 48) : mode === 'ivory' ? (isMobile ? 16 : 26) : isMobile ? 24 : 40;

    const createParticle = (randomY = true): Particle => {
      if (mode === 'cover') {
        return {
          x: Math.random() * width,
          y: randomY ? Math.random() * height : height + 10,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -(0.18 + Math.random() * 0.45),
          size: 1.4 + Math.random() * 3.1,
          rotation: 0,
          vRot: 0,
          swayAmp: 0.3 + Math.random() * 0.5,
          swaySpeed: 0.008 + Math.random() * 0.015,
          phase: Math.random() * Math.PI * 2,
          type: 'sparkle',
          opacity: 0.25 + Math.random() * 0.65,
        };
      }
      if (mode === 'ivory') {
        return {
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -28 - Math.random() * 50,
          vx: (Math.random() - 0.5) * 0.42,
          vy: 0.55 + Math.random() * 0.9,
          size: isMobile ? 7 + Math.random() * 7 : 8 + Math.random() * 9,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.025,
          swayAmp: 0.65 + Math.random() * 1.1,
          swaySpeed: 0.01 + Math.random() * 0.015,
          phase: Math.random() * Math.PI * 2,
          type: 'ivory',
          opacity: 0.5 + Math.random() * 0.42,
        };
      }
      const isMarigold = Math.random() > 0.48;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -24 - Math.random() * 40,
        vx: (Math.random() - 0.5) * 0.55,
        vy: 0.75 + Math.random() * 1.15,
        size: isMobile ? 6 + Math.random() * 6 : 7 + Math.random() * 8,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.032,
        swayAmp: 0.6 + Math.random() * 1.1,
        swaySpeed: 0.012 + Math.random() * 0.018,
        phase: Math.random() * Math.PI * 2,
        type: isMarigold ? 'marigold' : 'rose',
        opacity: 0.72 + Math.random() * 0.24,
      };
    };

    particlesRef.current = Array.from({ length: baseCount }, () => createParticle(true));

    let rafId = 0;
    let tick = 0;

    const drawPetal = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      const tilt = 0.55 + 0.45 * Math.sin(tick * 0.04 + p.phase);
      ctx.scale(1, tilt);
      ctx.globalAlpha = p.opacity;

      if (p.type === 'ivory') {
        ctx.shadowColor = 'rgba(255, 245, 224, 0.7)';
        ctx.shadowBlur = 10;
        const grad = ctx.createRadialGradient(0, -p.size * 0.15, 0.5, 0, 0, p.size);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
        grad.addColorStop(0.6, 'rgba(250, 236, 226, 0.78)');
        grad.addColorStop(1, 'rgba(228, 200, 195, 0.32)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.35, p.size * 0.65, p.size * 0.7, 0, p.size * 0.9);
        ctx.bezierCurveTo(-p.size * 0.65, p.size * 0.65, -p.size * 0.7, -p.size * 0.5, 0, -p.size);
        ctx.fill();
      } else if (p.type === 'rose') {
        const grad = ctx.createRadialGradient(0, -p.size * 0.2, 1, 0, 0, p.size);
        grad.addColorStop(0, '#fbcfe8');
        grad.addColorStop(0.45, '#ec4899');
        grad.addColorStop(1, '#be185d');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.45, p.size * 0.75, p.size * 0.75, 0, p.size * 0.85);
        ctx.bezierCurveTo(-p.size * 0.75, p.size * 0.75, -p.size * 0.85, -p.size * 0.45, 0, -p.size);
        ctx.fill();
      } else {
        const grad = ctx.createRadialGradient(0, 0, 0.5, 0, 0, p.size);
        grad.addColorStop(0, '#fef08a');
        grad.addColorStop(0.45, '#fb923c');
        grad.addColorStop(1, '#ea580c');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.46, p.size * 0.88, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const drawSparkle = (p: Particle) => {
      const pulse = 0.55 + 0.45 * Math.sin(tick * 0.035 + p.phase);
      ctx.save();
      ctx.globalAlpha = p.opacity * pulse;
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.4);
      grad.addColorStop(0, 'rgba(255, 243, 196, 1)');
      grad.addColorStop(0.35, 'rgba(245, 190, 91, 0.65)');
      grad.addColorStop(1, 'rgba(245, 190, 91, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i -= 1) {
        const p = list[i];
        p.x += p.vx + Math.sin(tick * p.swaySpeed + p.phase) * p.swayAmp;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.type === 'sparkle') {
          drawSparkle(p);
          if (p.y < -20 || p.x < -20 || p.x > width + 20) {
            list[i] = createParticle(false);
          }
        } else {
          drawPetal(p);
          if (p.y > height + 36) {
            if (list.length > baseCount) {
              list.splice(i, 1);
            } else {
              list[i] = createParticle(false);
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [mode]);

  // Trigger joyful petal shower burst when scratch card completes
  useEffect(() => {
    if (burstTrigger > burstRef.current && mode === 'invite') {
      burstRef.current = burstTrigger;
      const width = window.innerWidth;
      const extra: Particle[] = Array.from({ length: 34 }, () => ({
        x: width * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * 0.25 + Math.random() * 60,
        vx: (Math.random() - 0.5) * 4.5,
        vy: -2.5 + Math.random() * 3.5,
        size: 7 + Math.random() * 8,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
        swayAmp: 0.9,
        swaySpeed: 0.025,
        phase: Math.random() * Math.PI * 2,
        type: Math.random() > 0.45 ? 'marigold' : 'rose',
        opacity: 0.95,
      }));
      particlesRef.current.push(...extra);
    }
  }, [burstTrigger, mode]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-30"
      aria-hidden="true"
    />
  );
};
