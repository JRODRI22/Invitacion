import { invitation } from "../../config/invitation";
import { useReveal } from "../../hooks/useReveal";
import { Photo } from "../ui/Photo";
import { PikachuBadge as Mascot } from "../ui/PikachuBadge";

/** Tarjeta de entrenadora con la foto principal de Hannah y barras de estadísticas */
export function TrainerCard() {
  const ref = useReveal<HTMLElement>();
  const { trainer, childName, age } = invitation;

  return (
    <section ref={ref} className="reveal-scale py-8" aria-label="Tarjeta de entrenadora">
      <div className="trainer-card">
        <div className="tc-head">
          <span>{trainer.title}</span>
          <span aria-hidden="true">⚡</span>
        </div>

        <div className="tc-body">
          <div className="tc-photo">
            <Photo
              photo={invitation.photos[0]}
              eager
              fallback={
                <div className="grid h-full w-full place-items-center bg-pika-100">
                  <Mascot size={86} />
                </div>
              }
            />
          </div>

          <dl className="tc-info">
            <div>
              <dt>Nombre</dt>
              <dd className="tc-name">{childName}</dd>
            </div>
            <div>
              <dt>Nivel</dt>
              <dd>{age}</dd>
            </div>
            <div>
              <dt>Tipo</dt>
              <dd>⚡ {trainer.type}</dd>
            </div>
            <div>
              <dt>ID</dt>
              <dd>{trainer.id}</dd>
            </div>
          </dl>
        </div>

        <div className="tc-stats">
          {trainer.stats.map((s) => (
            <div key={s.label} className="tc-stat">
              <span className="tc-stat-label">{s.label}</span>
              <div
                className={`hp-bar ${s.tone}`}
                role="img"
                aria-label={`${s.label}: ${s.value} de 100`}
              >
                <div className="hp-fill" style={{ "--w": `${s.value}%` } as React.CSSProperties} />
              </div>
              <span className="tc-stat-value">{s.value}</span>
            </div>
          ))}
        </div>

        <p className="tc-foot">{trainer.footer}</p>
      </div>
    </section>
  );
}
