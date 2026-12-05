import { useState } from "react";

interface GifStickerProps {
  /** Ruta al GIF local (en public/images/gifs/) — ej. "pikachu-run.gif" */
  id: string;
  className?: string;
  size?: number;
}

/**
 * Sticker animado local: GIF cargado desde public/images/gifs/.
 * - Si el archivo no existe o falla, no se muestra nada (silencioso).
 * - El `<img>` lleva mix-blend-mode: multiply para que cualquier fondo
 *   blanco/transparente del GIF se integre con el morado del proyecto.
 */
export function GifSticker({ id, className = "", size = 220 }: GifStickerProps) {
  const [failed, setFailed] = useState(false);
  if (!id || failed) return null;
  const src = id.startsWith("/") || id.startsWith("http")
    ? id
    : `${import.meta.env.BASE_URL}images/gifs/${id}`;
  return (
    <figure
      className={`gif-sticker reveal mx-auto ${className}`}
      style={{ maxWidth: size }}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </figure>
  );
}
