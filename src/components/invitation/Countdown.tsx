import { invitation } from "../../config/invitation";
import { useCountdown } from "../../hooks/useCountdown";
import { Section } from "./Section";

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex min-w-[4.2rem] flex-col items-center rounded-2xl border-[3px] border-bolt bg-edge/10 px-2 py-3">
      <span className="font-display text-4xl font-bold tabular-nums text-bolt sm:text-5xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-1 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-ink/80">
        {label}
      </span>
    </div>
  );
}

/** Cuenta regresiva en banda de tormenta eléctrica */
export function Countdown() {
  const { status, values } = useCountdown();

  return (
    <div className="storm bleed my-6">
      <Section id="cuenta" title={invitation.texts.countdownTitle}>
        {status === "pending" && (
          <p className="font-display text-lg italic text-ink/80">{invitation.texts.countdownPending}</p>
        )}

        {status === "counting" && (
          <div role="timer" aria-live="polite" aria-label="Cuenta regresiva del evento">
            <p className="font-display text-xs font-bold uppercase tracking-[0.35em] text-ink/80">Faltan</p>
            <div className="mt-2 flex items-baseline justify-center gap-3">
              <span className="comic text-[6.5rem] sm:text-[8rem]">{values.days}</span>
              <span className="font-display text-2xl font-bold text-ink">días</span>
            </div>
            <div className="mt-5 flex items-center justify-center gap-2 sm:gap-3">
              <Unit value={values.hours} label="Hrs" />
              <span className="font-display text-3xl text-bolt" aria-hidden="true">:</span>
              <Unit value={values.minutes} label="Min" />
              <span className="font-display text-3xl text-bolt" aria-hidden="true">:</span>
              <Unit value={values.seconds} label="Seg" />
            </div>
          </div>
        )}

        {status === "today" && (
          <p className="comic text-4xl sm:text-5xl">⚡ {invitation.texts.countdownToday} ⚡</p>
        )}

        {status === "past" && (
          <p className="font-display text-xl italic text-ink/80">{invitation.texts.countdownPast}</p>
        )}
      </Section>
    </div>
  );
}
