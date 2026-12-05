import { invitation } from "../../config/invitation";
import { useReveal } from "../../hooks/useReveal";
import { PikachuBadge } from "../ui/PikachuBadge";
import { Photo } from "../ui/Photo";

/** Consejos de la familia: piscina + silla plegable */
export function Tips() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="reveal relative mx-auto w-full max-w-xl px-6 py-10 text-center sm:py-12"
      aria-labelledby="tips-title"
    >
      <div className="mx-auto max-w-md rounded-3xl border-[3px] border-edge bg-pika-50 px-6 py-7 shadow-[0_5px_0_#000] sm:px-8">
        <div className="tips-photo">
          <Photo
            photo={invitation.photos[5]}
            fallback={<PikachuBadge size={40} className="animate-float-slow mx-auto" />}
          />
        </div>

        <h3
          id="tips-title"
          className="font-display text-2xl font-semibold text-ink sm:text-3xl"
        >
          {invitation.texts.tipsTitle}
        </h3>

        <div className="mt-5 space-y-4 text-left">
          <div className="flex items-start gap-3.5 rounded-2xl border-[3px] border-edge bg-card px-4 py-3.5 shadow-[0_3px_0_#000]">
            <span className="text-2xl leading-none" aria-hidden="true">
              🏊‍♀️
            </span>
            <p className="font-body text-sm leading-relaxed text-ink sm:text-base">
              {invitation.texts.tipsPool}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
