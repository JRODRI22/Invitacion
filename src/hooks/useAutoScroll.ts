import { useCallback, useEffect, useRef, useState } from "react";

const SCROLL_SPEED_PX_PER_FRAME = 0.8;

/**
 * Auto-scroll elegante con respeto al scroll manual.
 * Acumula píxeles fraccionarios y solo hace scrollBy con enteros
 * (Safari iOS redondea a 0 scrollBy fraccionario).
 * Se pausa si el usuario hace scroll manual (wheel/touch/teclado).
 * Se detiene al final de la página.
 */
export function useAutoScroll(enabled: boolean) {
  const [active, setActive] = useState(false);
  const rafRef = useRef<number | null>(null);
  const activeRef = useRef(false);
  const enabledRef = useRef(enabled);
  const accumRef = useRef(0);
  const graceUntilRef = useRef(0);

  enabledRef.current = enabled;

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const loop = useCallback(() => {
    if (!activeRef.current) return;
    const doc = document.documentElement;
    const atBottom =
      window.innerHeight + window.scrollY >= doc.scrollHeight - 2;
    if (atBottom) {
      activeRef.current = false;
      setActive(false);
      stopLoop();
      return;
    }
    accumRef.current += SCROLL_SPEED_PX_PER_FRAME;
    if (accumRef.current >= 1) {
      const whole = Math.floor(accumRef.current);
      accumRef.current -= whole;
      window.scrollBy({ top: whole, behavior: "auto" });
    }
    rafRef.current = requestAnimationFrame(loop);
  }, [stopLoop]);

  const start = useCallback(() => {
    if (!enabledRef.current) return;
    if (activeRef.current) return;
    activeRef.current = true;
    accumRef.current = 0;
    graceUntilRef.current = Date.now() + 1500;
    setActive(true);
    rafRef.current = requestAnimationFrame(loop);
  }, [loop]);

  const pause = useCallback(() => {
    activeRef.current = false;
    setActive(false);
    stopLoop();
  }, [stopLoop]);

  const toggle = useCallback(() => {
    if (activeRef.current) pause();
    else start();
  }, [start, pause]);

  useEffect(() => {
    if (!enabled) return;

    const onUserScroll = () => {
      if (Date.now() < graceUntilRef.current) return;
      if (activeRef.current) {
        activeRef.current = false;
        setActive(false);
        stopLoop();
      }
    };

    const SCROLL_KEYS = new Set([
      "ArrowUp",
      "ArrowDown",
      "PageUp",
      "PageDown",
      "Home",
      "End",
      " ",
    ]);

    const onKeyDown = (e: KeyboardEvent) => {
      if (SCROLL_KEYS.has(e.key)) onUserScroll();
    };

    const passive = { passive: true } as AddEventListenerOptions;
    window.addEventListener("wheel", onUserScroll, passive);
    window.addEventListener("touchmove", onUserScroll, passive);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onUserScroll);
      window.removeEventListener("touchmove", onUserScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [enabled, stopLoop]);

  useEffect(() => {
    if (!enabled) {
      activeRef.current = false;
      setActive(false);
      stopLoop();
    }
  }, [enabled, stopLoop]);

  useEffect(() => () => stopLoop(), [stopLoop]);

  return { active, start, pause, toggle };
}
