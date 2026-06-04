import Link from "next/link";
import { cn } from "@/lib/utils";

interface SacredButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
}

export function SacredButton({
  children,
  href,
  className,
  onClick,
  type = "button",
  ariaLabel,
}: SacredButtonProps) {
  const classes = cn(
    "sacred-button inline-flex items-center justify-center px-6 py-3 font-ui text-xs tracking-[0.28em] uppercase",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
