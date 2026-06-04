import { cn } from "@/lib/utils";

interface MandalaBackgroundProps {
  className?: string;
}

export function MandalaBackground({ className }: MandalaBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]",
        className,
      )}
    >
      <svg
        viewBox="0 0 800 800"
        className="h-[92vw] max-h-[760px] w-[92vw] max-w-[760px] animate-[spin_120s_linear_infinite]"
      >
        <defs>
          <radialGradient id="mandalaGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F0C060" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C9922A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="400" cy="400" r="320" fill="none" stroke="url(#mandalaGlow)" strokeWidth="1.5" />
        <circle cx="400" cy="400" r="255" fill="none" stroke="#C9922A" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="400" cy="400" r="170" fill="none" stroke="#C9922A" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="400" cy="400" r="95" fill="none" stroke="#F0C060" strokeOpacity="0.3" strokeWidth="1.2" />
        <g fill="none" stroke="#C9922A" strokeOpacity="0.65" strokeWidth="1">
          {Array.from({ length: 16 }).map((_, index) => {
            const angle = (Math.PI * 2 * index) / 16;
            const x1 = 400 + Math.cos(angle) * 110;
            const y1 = 400 + Math.sin(angle) * 110;
            const x2 = 400 + Math.cos(angle) * 285;
            const y2 = 400 + Math.sin(angle) * 285;
            return <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} />;
          })}
        </g>
        <g fill="none" stroke="#F0C060" strokeOpacity="0.45">
          {Array.from({ length: 16 }).map((_, index) => {
            const angle = (Math.PI * 2 * index) / 16;
            const x = 400 + Math.cos(angle) * 230;
            const y = 400 + Math.sin(angle) * 230;
            return <path key={index} d={`M400 400 L${x} ${y}`} strokeWidth="1" />;
          })}
        </g>
        <path
          d="M400 130 L470 240 L400 350 L330 240 Z"
          fill="none"
          stroke="#F0C060"
          strokeOpacity="0.3"
        />
        <path
          d="M400 650 L470 560 L400 450 L330 560 Z"
          fill="none"
          stroke="#F0C060"
          strokeOpacity="0.3"
        />
        <path
          d="M130 400 L240 330 L350 400 L240 470 Z"
          fill="none"
          stroke="#F0C060"
          strokeOpacity="0.3"
        />
        <path
          d="M670 400 L560 330 L450 400 L560 470 Z"
          fill="none"
          stroke="#F0C060"
          strokeOpacity="0.3"
        />
      </svg>
    </div>
  );
}
