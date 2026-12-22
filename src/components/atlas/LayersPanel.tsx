"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { CloseIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

export type AtlasLayerId =
  | "proyectos"
  | "habilidades"
  | "experiencia"
  | "educacion"
  | "contacto";

export type AtlasLayer = {
  id: AtlasLayerId;
  label: string;
};

type Props = {
  layers: AtlasLayer[];
  active: AtlasLayerId;
  open: boolean;
  onSelect: (id: AtlasLayerId) => void;
  onClose: () => void;
  children: ReactNode;
};

/**
 * Panel de capas: lateral a la derecha en escritorio, hoja inferior en móvil.
 * Cambia de contenido sin recargar la página.
 */
export function LayersPanel({
  layers,
  active,
  open,
  onSelect,
  onClose,
  children,
}: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const activeLabel = layers.find((l) => l.id === active)?.label ?? "";

  return (
    <>
      {/* Fondo oscurecido (solo móvil / tableta) */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      <aside
        id="panel-capas"
        role="region"
        aria-label="Panel de capas"
        inert={!open}
        className={cn(
          "fixed z-50 flex flex-col border-line bg-bg/95 backdrop-blur-xl",
          "inset-x-0 bottom-0 h-[82dvh] rounded-t-2xl border-t",
          "lg:inset-x-auto lg:bottom-0 lg:right-0 lg:top-0 lg:h-auto lg:w-[400px] lg:max-w-[92vw] lg:rounded-none lg:border-l lg:border-t-0",
          "transition-transform duration-300 ease-out",
          open
            ? "translate-y-0 lg:translate-x-0"
            : "translate-y-full lg:translate-y-0 lg:translate-x-full"
        )}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
              Capas
            </p>
            <p className="text-sm font-semibold text-ink">{activeLabel}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de capas"
            className="rounded-full border border-line bg-white/[0.04] p-2 text-muted transition-colors hover:border-sky/50 hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Secciones del portafolio"
          className="atlas-scroll flex gap-1 overflow-x-auto border-b border-line px-3 py-2"
        >
          {layers.map((layer) => (
            <button
              key={layer.id}
              type="button"
              role="tab"
              aria-selected={layer.id === active}
              onClick={() => onSelect(layer.id)}
              className={cn(
                "whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                layer.id === active
                  ? "bg-gradient-to-r from-sky/25 to-violet/25 text-white"
                  : "text-muted hover:text-white"
              )}
            >
              {layer.label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          aria-label={activeLabel}
          tabIndex={0}
          className="atlas-scroll flex-1 overflow-y-auto px-5 py-5"
        >
          {children}
        </div>
      </aside>
    </>
  );
}
