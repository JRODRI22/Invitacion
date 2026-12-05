import { useEffect, useRef } from "react";

type Pt = [number, number];

/**
 * Rayos reales en canvas: caen de forma aleatoria cada pocos segundos
 * y también al escuchar el evento "pika-strike" (se dispara al abrir la Pokébola).
 */
export function Lightning() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let timer = 0;
    let t0 = 0;
    let paths: Pt[][] = [];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const jag = (x: number, y: number, ang: number, n: number, len: number): Pt[] => {
      const pts: Pt[] = [[x, y]];
      for (let i = 0; i < n; i++) {
        ang += (Math.random() - 0.5) * 0.9;
        x += Math.sin(ang) * len * (0.6 + Math.random() * 0.8);
        y += Math.cos(ang) * len * (0.6 + Math.random() * 0.8);
        pts.push([x, y]);
      }
      return pts;
    };

    const draw = (now: number) => {
      const k = 1 - (now - t0) / 650;
      ctx.clearRect(0, 0, w, h);
      if (k <= 0) return;
      const flick = k * (0.55 + Math.random() * 0.45);
      ctx.fillStyle = `rgba(255, 236, 140, ${0.2 * flick * flick})`;
      ctx.fillRect(0, 0, w, h);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      const passes: [string, number, number][] = [
        [`rgba(255, 126, 200, ${0.5 * flick})`, 12, 28],
        [`rgba(255, 240, 120, ${0.9 * flick})`, 5, 12],
        [`rgba(255, 255, 255, ${flick})`, 2.2, 0],
      ];
      for (const [color, width, blur] of passes) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.shadowColor = "#ff7ec8";
        ctx.shadowBlur = blur;
        for (const p of paths) {
          ctx.beginPath();
          p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    const strike = () => {
      const main = jag(w * (0.1 + Math.random() * 0.8), -10, (Math.random() - 0.5) * 0.5, 16, h / 14);
      paths = [main];
      for (let i = 3; i < main.length - 2; i += 2) {
        if (Math.random() < 0.7) {
          const [bx, by] = main[i];
          paths.push(jag(bx, by, (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random() * 0.6), 5, h / 30));
        }
      }
      t0 = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };

    const loop = () => {
      strike();
      timer = window.setTimeout(loop, 3500 + Math.random() * 4500);
    };

    resize();
    timer = window.setTimeout(loop, 1500);
    window.addEventListener("resize", resize);
    window.addEventListener("pika-strike", strike);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pika-strike", strike);
    };
  }, []);

  return <canvas ref={ref} className="lightning" aria-hidden="true" />;
}
