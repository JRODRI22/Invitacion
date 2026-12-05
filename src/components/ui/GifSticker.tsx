import { useState } from "react";

interface GifStickerProps {
  /** ID de GIPHY (lo que va al final del enlace, ej. "M1cRRj90qVVkqV7kwf") */
  id: string;
  className?: string;
  size?: number;
}

/**
 * Animación de GIPHY en marco redondeado, centrada y sin cuadro blanco.
 * - El `<img>` usa mix-blend-mode: multiply para que el fondo blanco del GIF
 *   se vuelva transparente y muestre el morado del proyecto detrás.
 * - Si no carga (sin internet o bloqueada), no muestra nada.
 */
export function GifSticker({ id, className = "", size = 220 }: GifStickerProps) {
  const [failed, setFailed] = useState(false);
  if (!id || failed) return null;
  return (
    <figure
      className={`gif-sticker reveal mx-auto ${className}`}
      style={{ maxWidth: size }}
    >
      <img
        src={`https://media.giphy.com/media/${id}/giphy.gif`}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </figure>
  );
}
