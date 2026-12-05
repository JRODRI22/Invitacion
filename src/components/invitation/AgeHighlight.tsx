import { invitation } from "../../config/invitation";
import { useReveal } from "../../hooks/useReveal";
import { Photo } from "../ui/Photo";
import { Bolt, PikachuBadge as Mascot } from "../ui/PikachuBadge";

/** Polígono de estrella cómic (porcentajes) */
function starPolygon(points = 18, inner = 0.82): string {
  return `polygon(${Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 === 0 ? 50 : 50 * inner;
    const a = (Math.PI * i) / points - Math.PI / 2;
    return `${(50 + r * Math.cos(a)).toFixed(1)}% ${(50 + r * Math.sin(a)).toFixed(1)}%`;
  }).join(",")})`;
}
const STAR = starPolygon();

/** "¡Nivel desbloqueado! Hannah cumple 7" — póster cómic con rayos */
export function AgeHighlight() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="sunburst bleed reveal-scale my-6 py-14 text-center sm:py-16">
      <Bolt size={70} className="animate-float absolute! left-[5%] top-[10%]" />

      <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-ink">
        {invitation.texts.ageKicker}
      </p>

      <h2 className="comic mt-3 text-7xl sm:text-8xl">{invitation.childName}</h2>
      <p className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">cumple</p>

      <div className="burst mt-2">
        <div className="burst-ink" style={{ clipPath: STAR }} />
        <div className="burst-fill" style={{ clipPath: STAR }} />
        <span className="comic text-[9rem] leading-none">{invitation.age}</span>
      </div>

      <p className="mt-4 font-display text-3xl font-bold text-ink sm:text-4xl">
        {invitation.texts.ageSuffix}
      </p>

      <div className="age-photo-wrap">
        <Photo
          photo={invitation.photos[1]}
          eager
          fallback={<Mascot size={130} className="animate-float-slow" />}
          className="age-photo"
        />
      </div>
    </section>
  );
}
