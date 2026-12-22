"use client";

import dynamic from "next/dynamic";

import { cn } from "@/lib/cn";
import type { MapMarker } from "./OpenLayersMap";

export type { MapMarker };

const OLMap = dynamic(() => import("./OpenLayersMap"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

type Props = {
  /** [longitud, latitud] */
  center: [number, number];
  zoom?: number;
  markers?: MapMarker[];
  className?: string;
  ariaLabel: string;
  /** Se invoca al pulsar un marcador (recibe su id). */
  onSelect?: (id: string) => void;
  /** Sin marco ni esquinas redondeadas (visor a pantalla completa). */
  bare?: boolean;
};

function MapSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-surface-2"
    >
      <span className="text-xs uppercase tracking-[0.2em] text-muted">
        Cargando mapa…
      </span>
    </div>
  );
}

/** Panel de mapa con carga diferida de OpenLayers y base oscura. */
export function MapPanel({
  center,
  zoom = 11,
  markers = [],
  className,
  ariaLabel,
  onSelect,
  bare = false,
}: Props) {
  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={cn(
        "atlas-map relative overflow-hidden",
        bare ? "h-full w-full" : "rounded-2xl border border-line bg-surface-2",
        className
      )}
    >
      <OLMap center={center} zoom={zoom} markers={markers} onSelect={onSelect} />
    </div>
  );
}
