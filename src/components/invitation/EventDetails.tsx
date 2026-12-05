import { invitation } from "../../config/invitation";
import { Section } from "./Section";

/** Archivo .ics (iPhone, Android y Outlook) con recordatorio un día antes */
function buildIcs(): string {
  const { date, time, locationName, address } = invitation.event;
  const m = time.toLowerCase().match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/);
  if (!m) return "";
  let h = parseInt(m[1], 10);
  if (m[3] === "pm" && h < 12) h += 12;
  if (m[3] === "am" && h === 12) h = 0;
  const pad = (n: number) => String(n).padStart(2, "0");
  const day = date.replace(/-/g, "");
  const start = `${day}T${pad(h)}${m[2] ?? "00"}00`;
  const end = `${day}T${pad(Math.min(h + 5, 23))}${m[2] ?? "00"}00`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Hannah//Invitacion//ES",
    "BEGIN:VEVENT",
    `UID:hannah-${day}@invitacion`,
    `DTSTAMP:${day}T000000Z`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:⚡ Cumpleaños #${invitation.age} de ${invitation.childName}`,
    `LOCATION:${[locationName, address].filter(Boolean).join(", ")}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    "DESCRIPTION:Mañana es el cumpleaños de Hannah",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return "data:text/calendar;charset=utf-8," + encodeURIComponent(lines.join("\r\n"));
}

/** Fecha y hora del evento — muestra "por definir" si no hay datos */
export function EventDetails() {
  const { date, time } = invitation.event;
  const hasDate = date !== "";
  const hasTime = time !== "";
  const calendarHref = hasDate && hasTime ? buildIcs() : "";

  return (
    <Section id="fecha" title={invitation.texts.eventTitle}>
      <div className="mx-auto grid max-w-md grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border-[3px] border-edge bg-card px-6 py-6 shadow-[0_4px_0_#000]">
          <p className="text-2xl" aria-hidden="true">
            📅
          </p>
          <h3 className="mt-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-ink-soft">
            Fecha
          </h3>
          <p className="mt-2 font-display text-xl font-medium text-ink">
            {hasDate
              ? new Date(`${date}T12:00:00`).toLocaleDateString("es-CR", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })
              : "Por definir"}
          </p>
        </div>

        <div className="rounded-2xl border-[3px] border-edge bg-card px-6 py-6 shadow-[0_4px_0_#000]">
          <p className="text-2xl" aria-hidden="true">
            🕐
          </p>
          <h3 className="mt-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-ink-soft">
            Hora
          </h3>
          <p className="mt-2 font-display text-xl font-medium text-ink">
            {hasTime ? time : "Por definir"}
          </p>
        </div>
      </div>

      {hasDate && hasTime && calendarHref && (
        <a
          href={calendarHref}
          download="cumple-hannah.ics"
          className="btn-stationery mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3 text-base"
        >
          <span aria-hidden="true">📅</span> Agregar al calendario
        </a>
      )}

      {(!hasDate || !hasTime) && (
        <p className="mt-6 font-display text-lg italic text-ink-soft">
          {invitation.texts.pendingDetails}
        </p>
      )}
    </Section>
  );
}
