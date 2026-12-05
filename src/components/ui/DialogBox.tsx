import { useEffect, useRef, useState } from "react";

interface DialogBoxProps {
  text: string;
  className?: string;
}

/** Cuadro de diálogo estilo videojuego: el texto se escribe al entrar en pantalla y parpadea ▼ */
export function DialogBox({ text, className = "" }: DialogBoxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(text.length);
      return;
    }
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        let i = 0;
        const tick = () => {
          i += 1;
          setN(i);
          if (i < text.length) timer = window.setTimeout(tick, 24);
        };
        tick();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [text]);

  return (
    <div ref={ref} className={`dialog ${className}`}>
      <p className="sr-only">{text}</p>
      <p aria-hidden="true" className="dialog-text">
        {text.slice(0, n)}
        <span className="invisible">{text.slice(n)}</span>
      </p>
      {n >= text.length && <span className="dialog-arrow" aria-hidden="true">▼</span>}
    </div>
  );
}
