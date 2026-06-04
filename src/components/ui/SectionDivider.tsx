interface SectionDividerProps {
  variant?: "line" | "om";
  className?: string;
}

export function SectionDivider({ variant = "line", className }: SectionDividerProps) {
  if (variant === "om") {
    return (
      <div className={["my-10 text-center font-sanskrit text-4xl text-[var(--color-gold-dim)]/80", className].join(" ")}>
        ॐ
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={["h-px w-full bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent opacity-40", className].join(" ")}
    />
  );
}
