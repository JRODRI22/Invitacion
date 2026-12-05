const ITEMS = ["♥", "✦", "♥", "★", "✦", "♥", "★", "♥"];

/** Corazones y estrellitas que suben suavemente (decorativo) */
export function FloatingHearts({ className = "" }: { className?: string }) {
  return (
    <div className={`hearts ${className}`} aria-hidden="true">
      {ITEMS.map((c, i) => (
        <span
          key={i}
          style={{
            left: `${6 + ((i * 12.5) % 90)}%`,
            animationDelay: `${(i * 1.1) % 7}s`,
            animationDuration: `${7 + (i % 4) * 1.5}s`,
            fontSize: `${0.9 + (i % 3) * 0.45}rem`,
          }}
        >
          {c}
        </span>
      ))}
    </div>
  );
}
