import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  alpha: number;
}

export function ParticleWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let t = 0;

    const palette = ['#22d3ee', '#3b82f6', '#8b5cf6', '#f5b942'];
    let particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(44, Math.max(20, Math.floor(width / 36)));
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.8 + 0.8,
        color: palette[idx % palette.length],
        alpha: Math.random() * 0.42 + 0.16,
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw gentle digital light waves along the lower horizon
      const waveConfigs = [
        { amp: 24, freq: 0.0042, speed: 0.011, yBase: 0.74, color: 'rgba(34, 211, 238, 0.12)' },
        { amp: 18, freq: 0.0056, speed: -0.009, yBase: 0.8, color: 'rgba(59, 130, 246, 0.11)' },
        { amp: 14, freq: 0.0035, speed: 0.007, yBase: 0.86, color: 'rgba(245, 185, 66, 0.09)' },
      ];

      for (const wc of waveConfigs) {
        ctx.beginPath();
        const baseY = height * wc.yBase;
        for (let x = 0; x <= width; x += 12) {
          const y =
            baseY +
            Math.sin(x * wc.freq + t * wc.speed) * wc.amp +
            Math.cos(x * wc.freq * 0.5 - t * wc.speed * 0.8) * (wc.amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wc.color;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Draw floating subtle particles and delicate neighbor lines
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
            ctx.globalAlpha = (1 - dist / 115) * 0.65;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        t += 1;
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
