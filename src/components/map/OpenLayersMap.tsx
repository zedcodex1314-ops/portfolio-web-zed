"use client";

import { useEffect, useRef } from "react";
import "ol/ol.css";
import Feature from "ol/Feature";
import type { FeatureLike } from "ol/Feature";
import Map from "ol/Map";
import View from "ol/View";
import Point from "ol/geom/Point";
import TileLayer from "ol/layer/Tile";
import VectorLayer from "ol/layer/Vector";
import { fromLonLat } from "ol/proj";
import OSM from "ol/source/OSM";
import VectorSource from "ol/source/Vector";
import { Circle as CircleStyle, Fill, Stroke, Style, Text } from "ol/style";

export type MapMarker = {
  id: string;
  label: string;
  /** [longitud, latitud] — posición ilustrativa. */
  coord: [number, number];
  accent?: "sky" | "violet";
};

type Props = {
  center: [number, number];
  zoom: number;
  markers: MapMarker[];
  /** Se invoca al pulsar un marcador (recibe su id). */
  onSelect?: (id: string) => void;
};

const ACCENT: Record<string, string> = {
  sky: "#38bdf8",
  violet: "#a855f7",
};

function buildFeature(marker: MapMarker): Feature {
  const feature = new Feature({
    geometry: new Point(fromLonLat(marker.coord)),
  });
  feature.setId(marker.id);
  feature.set("label", marker.label);
  feature.set("accent", marker.accent ?? "sky");
  return feature;
}

function styleFor(feature: FeatureLike): Style[] {
  const accent = ACCENT[feature.get("accent") as string] ?? ACCENT.sky;
  return [
    // Halo suave
    new Style({
      image: new CircleStyle({
        radius: 15,
        fill: new Fill({ color: `${accent}2e` }),
      }),
    }),
    // Punto + etiqueta
    new Style({
      image: new CircleStyle({
        radius: 6.5,
        fill: new Fill({ color: accent }),
        stroke: new Stroke({ color: "#070b16", width: 2.5 }),
      }),
      text: new Text({
        text: feature.get("label") as string,
        offsetY: -22,
        font: "600 12px ui-sans-serif, system-ui, sans-serif",
        fill: new Fill({ color: "#e8ecf6" }),
        backgroundFill: new Fill({ color: "rgba(7,11,22,0.78)" }),
        padding: [3, 7, 3, 7],
      }),
    }),
  ];
}

/**
 * Mapa base OpenLayers con teselas OSM (oscurizadas vía CSS en `.atlas-map`).
 * Se importa de forma diferida (ssr:false) para no penalizar la carga inicial.
 * Las posiciones de los marcadores son ilustrativas.
 */
export default function OpenLayersMap({ center, zoom, markers, onSelect }: Props) {
  const targetRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const sourceRef = useRef<VectorSource | null>(null);
  const selectRef = useRef(onSelect);

  useEffect(() => {
    selectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    if (!targetRef.current || mapRef.current) return;

    const source = new VectorSource();
    sourceRef.current = source;
    for (const marker of markers) source.addFeature(buildFeature(marker));

    const markerLayer = new VectorLayer({ source, style: styleFor });

    const map = new Map({
      target: targetRef.current,
      layers: [new TileLayer({ source: new OSM() }), markerLayer],
      view: new View({
        center: fromLonLat(center),
        zoom,
        minZoom: 3,
        maxZoom: 18,
      }),
    });

    map.on("pointermove", (evt) => {
      const hit = map.hasFeatureAtPixel(evt.pixel);
      const viewport = map.getViewport();
      if (viewport) viewport.style.cursor = hit ? "pointer" : "";
    });

    map.on("click", (evt) => {
      const feature = map.forEachFeatureAtPixel(evt.pixel, (f) => f);
      if (feature && selectRef.current) {
        selectRef.current(String(feature.getId()));
      }
    });

    const observer = new ResizeObserver(() => map.updateSize());
    observer.observe(targetRef.current);

    mapRef.current = map;
    return () => {
      observer.disconnect();
      map.setTarget(undefined);
      mapRef.current = null;
      sourceRef.current = null;
    };
    // El mapa se inicializa una sola vez; los marcadores se refrescan aparte.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const source = sourceRef.current;
    if (!source) return;
    source.clear();
    for (const marker of markers) source.addFeature(buildFeature(marker));
  }, [markers]);

  return <div ref={targetRef} className="h-full w-full" />;
}
