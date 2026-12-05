import { invitation } from "../../config/invitation";
import { useReveal } from "../../hooks/useReveal";
import { Photo } from "../ui/Photo";
import { FloatingHearts } from "../ui/FloatingHearts";
import { GifSticker } from "../ui/GifSticker";
import { Bolt, PikachuBadge as Mascot } from "../ui/PikachuBadge";

/** Cierre: banda de tormenta con Pikachu feliz */
export function Closing() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="storm reveal relative py-16 text-center sm:py-20">
      <FloatingHearts />
      <Bolt size={58} className="animate-float absolute! left-[8%] top-[10%]" />
      <Bolt size={46} flip className="animate-float-slow absolute! bottom-[12%] right-[9%]" />

      <div className="relative z-10 mx-auto max-w-md px-6">
        <div className="closing-portrait">
          <Photo
            photo={invitation.photos[6]}
            fallback={<Mascot size={190} className="animate-float-slow mx-auto" />}
          />
        </div>

        <h2 className="font-display text-3xl font-bold leading-snug text-bolt sm:text-4xl">
          {invitation.texts.closingTitle}
        </h2>
        <p className="mt-4 font-display text-xl leading-relaxed text-ink/90">
          {invitation.texts.closingMessage}
        </p>

        <GifSticker id={invitation.gifs.closing} className="mx-auto mt-8" />

        <p className="comic mt-8 text-6xl sm:text-7xl">{invitation.childName}</p>
        <p className="mt-4 font-display text-2xl font-bold text-ink">{invitation.age} años</p>
      </div>
    </section>
  );
}
