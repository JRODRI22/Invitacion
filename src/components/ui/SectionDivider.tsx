import { Bolt, PikachuBadge } from "./PikachuBadge";

interface SectionDividerProps {
  className?: string;
}

/** Separador: rayo · Pikachu · rayo */
export function SectionDivider({ className = "" }: SectionDividerProps) {
  return (
    <div className={`flex items-center justify-center gap-3 py-3 ${className}`} aria-hidden="true">
      <span className="h-[3px] w-12 rounded-full bg-edge sm:w-20" />
      <Bolt size={30} />
      <PikachuBadge size={46} className="animate-float-slow" />
      <Bolt size={30} flip />
      <span className="h-[3px] w-12 rounded-full bg-edge sm:w-20" />
    </div>
  );
}
