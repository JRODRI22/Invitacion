import type { CSSProperties } from "react";

interface PikachuBadgeProps {
  size?: number;
  className?: string;
  style?: CSSProperties;
  /** aria-hidden por defecto — es decorativo */
  label?: string;
}

/** Pikachu: sticker real en public/images/pikachu.png */
export function PikachuBadge({ size = 48, className = "", style, label }: PikachuBadgeProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/pikachu.png`}
      width={size}
      height={size}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      decoding="async"
      className={`pika-drop ${className}`}
      style={style}
    />
  );
}

/** Rayo con contorno tinta — decoración y separadores */
export function Bolt({ size = 36, className = "", flip = false }: { size?: number; className?: string; flip?: boolean }) {
  return (
    <svg
      width={size * 0.64}
      height={size}
      viewBox="0 0 64 100"
      aria-hidden="true"
      className={`pika-drop ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M40 4 L7 57 H29 L21 96 L57 41 H35 Z" fill="#ffd21f" stroke="#fff6b0" strokeWidth="6" strokeLinejoin="round" />
    </svg>
  );
}
