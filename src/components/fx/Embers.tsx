"use client";

import { useEffect, useRef } from "react";

interface P {
  x: number; y: number; vx: number; vy: number;
  r: number; life: number; maxLife: number; hue: number;
}

/** Rising ember/spark particles rendered on a canvas. */
export function Embers({ density = 50 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const particles: P[] = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = reduce ? Math.round(density / 3) : density;

    const resize = () => {
      const parent = canvas.parentElement;
      w = parent?.clientWidth ?? window.innerWidth;
      h = parent?.clientHeight ?? window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (initial = false): P => {
      const maxLife = 130 + Math.random() * 200;
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + 10,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -(0.25 + Math.random() * 1),
        r: 0.5 + Math.random() * 2,
        life: initial ? Math.random() * maxLife : 0,
        maxLife,
        hue: Math.random() > 0.5 ? 351 : 16,
      };
    };

    resize();
    for (let i = 0; i < count; i++) particles.push(spawn(true));

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy -= 0.002;
        p.vx += Math.sin(p.life * 0.05) * 0.02;
        const t = p.life / p.maxLife;
        const alpha = Math.sin(t * Math.PI) * 0.85;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, ${55 + p.r * 6}%, ${alpha})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = `hsla(${p.hue}, 95%, 55%, ${alpha})`;
        ctx.fill();
        if (p.life >= p.maxLife || p.y < -20) Object.assign(p, spawn());
      }
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(tick);
    };
    tick();

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}
