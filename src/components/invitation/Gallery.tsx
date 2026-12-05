import { invitation } from "../../config/invitation";
import { useReveal } from "../../hooks/useReveal";
import { Photo } from "../ui/Photo";
import { Section } from "./Section";

/** Álbum estilo Pokédex: cada foto es una "captura" numerada con su leyenda */
export function Gallery() {
  const ref = useReveal<HTMLDivElement>();
  const shots = invitation.photos.slice(2, 5);

  return (
    <Section
      id="galeria"
      title={invitation.texts.galleryTitle}
      subtitle={invitation.texts.gallerySubtitle}
    >
      <div ref={ref} className="dex-grid mx-auto max-w-md">
        {shots.map((photo, i) => (
          <figure
            key={photo.src}
            className={`reveal dex-card ${i === 0 ? "dex-wide" : ""}`}
            style={{ transitionDelay: `${(i % 2) * 120}ms` }}
          >
            <div className="dex-img">
              <Photo photo={photo} className="dex-photo" />
              <span className="dex-no">#{String(i + 1).padStart(3, "0")}</span>
            </div>
            <figcaption className="dex-cap">{invitation.texts.galleryCaptions[i]}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
