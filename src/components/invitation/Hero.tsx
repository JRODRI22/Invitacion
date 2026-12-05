import { useMemo, type CSSProperties } from "react";
import { invitation } from "../../config/invitation";
import { FloatingHearts } from "../ui/FloatingHearts";
import { Bolt, PikachuBadge } from "../ui/PikachuBadge";

interface HeroProps {
  onOpen: () => void;
  opening: boolean;
  leaving: boolean;
}

interface ConfettiPiece {
  id: number;
  tx: number;
  ty: number;
  rotate: number;
  delay: number;
  size: number;
  bar: boolean;
  color: string;
}

const CONFETTI_COLORS = ["#ffd21f", "#ff7eb6", "#ffffff", "#ffb3d6", "#c9a0ff"];

function buildConfetti(): ConfettiPiece[] {
  return Array.from({ length: 26 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 26 + Math.random() * 0.4;
    const distance = 140 + Math.random() * 160;
    return {
      id: i,
      tx: Math.cos(angle) * distance,
      ty: Math.sin(angle) * distance - 40,
      rotate: Math.random() * 540 - 270,
      delay: Math.random() * 0.2,
      size: 7 + Math.random() * 8,
      bar: i % 3 === 0,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    };
  });
}

/**
 * Portada: una Pokébola. Al pulsar "¡Atrápame!" se sacude, la tapa se abre,
 * sale un destello, aparece Pikachu y estalla el confeti.
 */
export function Hero({ onOpen, opening, leaving }: HeroProps) {
  const confetti = useMemo(() => buildConfetti(), []);
  const open = () => {
    if (!opening) onOpen();
  };

  return (
    <div
      className={`hero ${opening ? "is-opening" : ""} ${leaving ? "hero-leave" : ""}`}
      role="dialog"
      aria-label="Portada de la invitación"
    >
      <div className="hero-rays" aria-hidden="true" />

      <FloatingHearts />
      <Bolt size={64} className="animate-float absolute! left-[7%] top-[9%] opacity-90" />
      <Bolt size={44} flip className="animate-float-slow absolute! right-[9%] top-[14%] opacity-90" />
      <Bolt size={52} className="animate-float-slow absolute! bottom-[12%] left-[10%] opacity-90" />
      <Bolt size={70} flip className="animate-float absolute! bottom-[9%] right-[8%] opacity-90" />

      <p className="hero-kicker">{invitation.texts.envelopeHint}</p>
      <h1 className="comic hero-name">{invitation.childName}</h1>

      <div className="pokeball-wrap">
        <div
          className="pokeball"
          role="button"
          tabIndex={0}
          aria-label={`${invitation.texts.heroButton} — pokébola de la invitación`}
          onClick={open}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              open();
            }
          }}
        >
          <div className="pb-half pb-bottom" />
          <div className="pb-light" />
          <div className="pika-pop" aria-hidden="true">
            <PikachuBadge size={200} />
          </div>
          <div className="pb-half pb-top">
            <span className="pb-gloss" />
          </div>
          <div className="pb-band" />
          <div className="pb-btn" />
        </div>

        {opening && (
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-40" aria-hidden="true">
            {confetti.map((p) => (
              <span
                key={p.id}
                className="animate-confetti absolute"
                style={
                  {
                    "--tx": `${p.tx}px`,
                    "--ty": `${p.ty}px`,
                    "--r": `${p.rotate}deg`,
                    "--delay": `${p.delay}s`,
                    width: p.bar ? p.size * 1.8 : p.size,
                    height: p.bar ? p.size * 0.5 : p.size,
                    backgroundColor: p.color,
                    borderRadius: p.bar ? "2px" : "9999px",
                  } as CSSProperties
                }
              />
            ))}
          </div>
        )}
      </div>

      <div className="hero-box">{invitation.texts.heroSubtitle}</div>

      <button
        type="button"
        onClick={open}
        disabled={opening}
        className="btn-stationery mt-7 rounded-full px-10 py-4 text-lg disabled:opacity-60"
      >
        {invitation.texts.heroButton}
      </button>
      {invitation.music.enabled && (
        <p className="mt-4 font-display text-xs font-semibold tracking-[0.12em] text-ink-soft">
          {invitation.texts.soundHint}
        </p>
      )}

      <div className="hero-flash" aria-hidden="true" />
    </div>
  );
}
