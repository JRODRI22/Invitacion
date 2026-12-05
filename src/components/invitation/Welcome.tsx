import { invitation } from "../../config/invitation";
import { DialogBox } from "../ui/DialogBox";
import { PikachuBadge as Mascot } from "../ui/PikachuBadge";
import { GifSticker } from "../ui/GifSticker";
import { Section } from "./Section";

/** Bienvenida: Pikachu + mensaje en cuadro de diálogo estilo videojuego */
export function Welcome() {
  return (
    <>
      <div className="text-center">
        <Mascot size={210} className="animate-float-slow mx-auto" />
      </div>
      <Section id="bienvenida" title={invitation.texts.welcomeTitle}>
        <DialogBox text={invitation.texts.welcomeMessage} className="mx-auto max-w-md text-left" />
        <GifSticker id={invitation.gifs.welcome} className="mx-auto mt-8" />
      </Section>
    </>
  );
}
