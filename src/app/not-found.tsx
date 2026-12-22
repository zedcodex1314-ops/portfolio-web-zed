import Link from "next/link";

import { AtlasBrand } from "@/components/atlas/Brand";
import { TopoBackground } from "@/components/ui/TopoBackground";

export default function NotFound() {
  return (
    <div className="relative isolate grid min-h-dvh place-items-center px-6">
      <TopoBackground />
      <div className="text-center">
        <div className="flex justify-center">
          <AtlasBrand />
        </div>
        <h1 className="mt-6 text-2xl font-semibold text-ink">
          Coordenada no encontrada
        </h1>
        <p className="mt-2 text-sm text-muted">
          La capa o página que buscas no existe en este atlas.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full border border-line bg-white/[0.04] px-5 py-2 text-sm text-ink transition-colors hover:border-sky/50 hover:text-white"
        >
          Volver al mapa
        </Link>
      </div>
    </div>
  );
}
