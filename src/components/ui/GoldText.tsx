import { cn } from "@/lib/utils";

interface GoldTextProps {
  children: React.ReactNode;
  className?: string;
}

export function GoldText({ children, className }: GoldTextProps) {
  return <span className={cn("text-gradient-gold text-glow-gold", className)}>{children}</span>;
}
