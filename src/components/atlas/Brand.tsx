import Link from "next/link";

import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

type Props = {
  size?: number;
  className?: string;
  /** Muestra el subtítulo "Portafolio geoespacial". */
  subtitle?: boolean;
};

/** Marca "zedCodex ". Enlaza al mapa principal. */
export function AtlasBrand({ size = 34, className, subtitle = true }: Props) {
  return (
    <Link href="/" className={cn("flex items-center gap-3", className)}>
      <Logo size={size} alt="" />
      <span className="leading-tight">
        <span className="block text-sm font-semibold tracking-tight text-ink">
          zedCodex
        </span>
        {subtitle ? (
          <span className="block text-[10px] uppercase tracking-[0.18em] text-muted">
            Portafolio
          </span>
        ) : null}
      </span>
    </Link>
  );
}
