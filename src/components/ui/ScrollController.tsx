interface ScrollControllerProps {
  active: boolean;
  onToggle: () => void;
}

/** Control flotante de auto-scroll: ▶/⏸ */
export function ScrollController({ active, onToggle }: ScrollControllerProps) {
  const label = active ? "Pausar auto-scroll" : "Iniciar auto-scroll";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={active}
      title={label}
      className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full border-2 border-edge bg-pika-50 px-4 py-3 text-sm font-medium text-ink shadow-[0_4px_0_#000] backdrop-blur transition-transform hover:scale-105 active:translate-y-0.5 active:shadow-[0_2px_0_#000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pika-300"
    >
      <span aria-hidden="true">{active ? "⏸" : "▶"}</span>
      <span>Auto-scroll</span>
    </button>
  );
}
