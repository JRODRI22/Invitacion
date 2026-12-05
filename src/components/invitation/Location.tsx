import { invitation, getWazeUrl } from "../../config/invitation";
import { Section } from "./Section";

/** Ubicación del evento según activeLocation: pending/primary/secondary */
export function Location() {
  const { activeLocation, event } = invitation;
  const isPending = activeLocation === "pending";

  const wazeUrl = getWazeUrl();
  const mapsUrl = (() => {
    switch (activeLocation) {
      case "primary":
        return invitation.primaryLocation.mapsUrl;
      case "secondary":
        return invitation.secondaryLocation.mapsUrl;
      default:
        return event.mapsUrl;
    }
  })();
  const hasButtons = !isPending && mapsUrl !== "";

  return (
    <Section id="ubicacion" title={invitation.texts.locationTitle}>
      {isPending ? (
        <div className="mx-auto max-w-md rounded-2xl border-[3px] border-edge bg-card px-6 py-8 shadow-[0_4px_0_#000]">
          <p className="text-3xl" aria-hidden="true">
            📍
          </p>
          <p className="mt-3 font-display text-xl font-medium text-ink">
            {event.locationName || invitation.texts.locationPending}
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            {invitation.texts.pendingDetails}
          </p>
        </div>
      ) : (
        <div className="mx-auto max-w-md space-y-4">
          <div className="rounded-2xl border-[3px] border-edge bg-card px-6 py-6 text-left shadow-[0_4px_0_#000]">
            <p className="text-2xl" aria-hidden="true">
              📍
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-ink">
              {event.locationName || invitation.texts.locationPending}
            </h3>
            {event.address && (
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                {event.address}
              </p>
            )}
          </div>

          {hasButtons && mapsUrl && (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-stationery flex items-center justify-center gap-2 rounded-full px-6 py-3.5 transition-transform hover:scale-105 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pika-300"
            >
              <span aria-hidden="true">🗺️</span> Abrir en Google Maps
            </a>
          )}

          {hasButtons && wazeUrl && (
            <a
              href={wazeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border-[3px] border-edge bg-pika-50 px-6 py-3 font-display text-sm font-semibold text-ink shadow-[0_4px_0_#000] transition-transform hover:scale-105 active:translate-y-0.5 active:shadow-[0_2px_0_#000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pika-300"
            >
              <span aria-hidden="true">🚗</span> Abrir en Waze
            </a>
          )}
        </div>
      )}
    </Section>
  );
}
