import { useMusic } from "../../hooks/useMusic";
import { invitation } from "../../config/invitation";

interface MusicButtonProps {
  music: ReturnType<typeof useMusic>;
}

/** Control flotante de música — nota + barras equalizer cuando reproduce */
export function MusicButton({ music }: MusicButtonProps) {
  if (!invitation.music.enabled) return null;

  const label = music.playing ? "Silenciar música" : "Reproducir música";

  return (
    <button
      type="button"
      data-music-btn
      onClick={music.toggle}
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 z-50 flex h-11 items-center gap-2 rounded-full border-2 border-edge bg-pika-50 px-3.5 text-ink shadow-[0_4px_0_#000] backdrop-blur transition-transform hover:scale-105 active:translate-y-0.5 active:shadow-[0_2px_0_#000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pika-300"
    >
      {music.playing ? (
        <span className="eq-on flex h-4 items-end gap-[3px]" aria-hidden="true">
          <span className="eq-bar" />
          <span className="eq-bar" />
          <span className="eq-bar" />
        </span>
      ) : (
        <span aria-hidden="true" className="text-base">
          ♪
        </span>
      )}
    </button>
  );
}
