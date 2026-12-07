import { useEffect, useRef } from 'react';
import './EmberCanvas.css';

const DARK_COLORS = {
  gold: [236, 180, 72],
  fire: [244, 118, 36],
  soft: [196, 206, 220],
};

const LIGHT_COLORS = {
  gold: [192, 108, 18],
  fire: [208, 76, 20],
  soft: [120, 128, 142],
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mixRgb(a, b, t) {
  const k = Math.max(0, Math.min(1, t));
  return [
    Math.round(lerp(a[0], b[0], k)),
    Math.round(lerp(a[1], b[1], k)),
    Math.round(lerp(a[2], b[2], k)),
  ];
}

function createEmber(width, height, initial = true) {
  const isWarm = Math.random() < 0.55;
  return {
    x: Math.random() * width,
    y: initial ? Math.random() * height : height + 10 + Math.random() * 30,
    r: isWarm ? 0.9 + Math.random() * 0.95 : 0.65 + Math.random() * 0.65,
    vy: -(0.12 + Math.random() * 0.24),
    swayAmp: 0.12 + Math.random() * 0.26,
    swaySpeed: 0.004 + Math.random() * 0.007,
    phase: Math.random() * Math.PI * 2,
    glowPhase: Math.random() * Math.PI * 2,
    glowSpeed: 0.006 + Math.random() * 0.01,
    isWarm,
    fireMix: Math.random() * 0.65,
    baseAlpha: isWarm ? 0.16 + Math.random() * 0.24 : 0.07 + Math.random() * 0.11,
  };
}

const EmberCanvas = ({ theme }) => {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let embers = [];
    let rafId = 0;

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(20, Math.min(34, Math.floor((width * height) / 46000)));
      embers = Array.from({ length: count }, () => createEmber(width, height, true));
    };

    const draw = (animate) => {
      ctx.clearRect(0, 0, width, height);
      const isLight = themeRef.current === 'light';
      const p = isLight ? LIGHT_COLORS : DARK_COLORS;

      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];

        if (animate) {
          e.phase += e.swaySpeed;
          e.glowPhase += e.glowSpeed;
          e.y += e.vy;
          e.x += Math.sin(e.phase) * e.swayAmp;

          if (e.y < -16) {
            embers[i] = createEmber(width, height, false);
            continue;
          }
          if (e.x < -16) e.x = width + 16;
          if (e.x > width + 16) e.x = -16;
        }

        // Smooth edge fade near top and bottom of viewport
        const topFade = Math.min(1, Math.max(0, e.y / 140));
        const bottomFade = Math.min(1, Math.max(0, (height - e.y) / 100));
        const shimmer = 0.65 + 0.35 * Math.sin(e.glowPhase);
        const alpha = e.baseAlpha * shimmer * topFade * bottomFade * (isLight ? 0.85 : 1);

        if (alpha <= 0.005) continue;

        const rgb = e.isWarm
          ? mixRgb(p.gold, p.fire, e.fireMix * (0.5 + 0.5 * Math.sin(e.glowPhase)))
          : p.soft;

        if (e.isWarm && alpha > 0.12) {
          const haloR = e.r * 3.2;
          const halo = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, haloR);
          halo.addColorStop(0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${(alpha * 0.32).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(e.x, e.y, haloR, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (!document.hidden) {
        draw(true);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    setup();
    if (reducedMotion) {
      draw(false);
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', setup);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', setup);
    };
  }, []);

  return <canvas ref={canvasRef} className="ember-canvas" aria-hidden="true" />;
};

export default EmberCanvas;
