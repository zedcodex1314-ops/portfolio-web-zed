"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { PropsWithChildren } from "react";

import { useFadeInOnScroll } from "@/hooks/useFadeInOnScroll";
import { cn } from "@/lib/cn";

type Props = PropsWithChildren<{
  className?: string;
  /** Clase extra para el contenedor interior (padding, etc.). */
  innerClassName?: string;
}>;

/**
 * Tarjeta con marco degradado azul→violeta de 1px.
 * El interior es opaco para que el marco se vea como una sola línea fina
 * (sin franjas sobrantes). Respeta "reducir movimiento".
 */
export function GlowCard({ children, className, innerClassName }: Props) {
  const { ref, isVisible } = useFadeInOnScroll<HTMLDivElement>();
  const reduceMotion = useReducedMotion();
  const shown = reduceMotion || isVisible;

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={cn(
        "group relative rounded-2xl p-px transition-colors duration-300",
        "bg-gradient-to-br from-sky/45 via-violet/35 to-sky/20",
        "hover:from-sky/70 hover:via-violet/55 hover:to-sky/40",
        className
      )}
    >
      <div
        className={cn(
          "h-full rounded-[15px] border border-line/70 bg-surface",
          innerClassName
        )}
      >
        {children}
      </div>
    </motion.div>
  );
}
