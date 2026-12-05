import { useState, type ReactNode } from "react";
import type { Photo as PhotoData } from "../../config/invitation";

interface PhotoProps {
  photo?: PhotoData;
  className?: string;
  /** Se muestra mientras la foto no exista o falle al cargar (por defecto, nada) */
  fallback?: ReactNode;
  eager?: boolean;
}

/** Foto de Hannah con respaldo elegante si el archivo aún no está en public/images */
export function Photo({ photo, className = "", fallback = null, eager = false }: PhotoProps) {
  const [failed, setFailed] = useState(false);
  if (!photo || failed) return <>{fallback}</>;
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      decoding="async"
      loading={eager ? "eager" : "lazy"}
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
