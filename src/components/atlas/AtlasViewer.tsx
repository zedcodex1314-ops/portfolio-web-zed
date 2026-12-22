"use client";

import { useRouter } from "next/navigation";
import { useCallback, useMemo, useRef, useState } from "react";

import { MapPanel, type MapMarker } from "@/components/map";
import {
  GitHubIcon,
  LayersIcon,
  LinkedinIcon,
  MailIcon,
} from "@/components/ui/Icons";
import { GlowButton } from "@/components/ui/GlowButton";
import { slugify } from "@/lib/slug";
import type {
  Education,
  Experience,
  Profile,
  Project,
  Skill,
} from "@/types/portfolio";

import { AtlasBrand } from "./Brand";
import { LayersPanel, type AtlasLayer, type AtlasLayerId } from "./LayersPanel";
import { ContactPanel } from "./panels/ContactPanel";
import { EducationPanel } from "./panels/EducationPanel";
import { ExperiencePanel } from "./panels/ExperiencePanel";
import { ProjectsPanel } from "./panels/ProjectsPanel";
import { SkillsPanel } from "./panels/SkillsPanel";

/** Centro del visor: Huancayo, Perú. */
const HUANCAYO: [number, number] = [-75.2049, -12.0651];

/** Posiciones ilustrativas de los proyectos (no son ubicaciones reales). */
const DECOR_COORDS: Record<string, [number, number]> = {
  BIZGIS: [-75.24, -12.02],
  "FISE Móvil": [-75.15, -11.99],
  GeoMidis: [-75.27, -12.11],
  SurveyGo: [-75.13, -12.12],
};

const LAYERS: AtlasLayer[] = [
  { id: "proyectos", label: "Proyectos" },
  { id: "habilidades", label: "Habilidades" },
  { id: "experiencia", label: "Experiencia" },
  { id: "educacion", label: "Educación" },
  { id: "contacto", label: "Contacto" },
];

type Props = {
  profile: Profile | null;
  projects: Project[];
  skills: Skill[];
  experience: Experience[];
  education: Education[];
};

/** Visor GIS de pantalla completa: mapa + capas intercambiables. */
export function AtlasViewer({
  profile,
  projects,
  skills,
  experience,
  education,
}: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<AtlasLayerId>("proyectos");
  const capasRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    capasRef.current?.focus();
  }, []);

  const openLayer = useCallback((id: AtlasLayerId) => {
    setActive(id);
    setOpen(true);
  }, []);

  const markers = useMemo<MapMarker[]>(() => {
    return [
      {
        id: "huancayo",
        label: "Huancayo, Perú",
        coord: HUANCAYO,
        accent: "sky" as const,
      },
      ...projects.map((project, index) => ({
        id: project.id,
        label: project.title,
        coord: DECOR_COORDS[project.title] ?? [-75.2, -12.06],
        accent: (index % 2 === 0 ? "violet" : "sky") as "sky" | "violet",
      })),
    ];
  }, [projects]);

  const onSelectMarker = useCallback(
    (id: string) => {
      if (id === "huancayo") return;
      const project = projects.find((p) => p.id === id);
      if (project) router.push(`/proyectos/${slugify(project.title)}`);
    },
    [projects, router]
  );

  return (
    <div className="fixed inset-0 overflow-hidden">
      <MapPanel
        bare
        center={HUANCAYO}
        zoom={11}
        markers={markers}
        onSelect={onSelectMarker}
        ariaLabel="Mapa interactivo del portafolio, centrado en Huancayo, Perú"
        className="absolute inset-0"
      />

      {/* Matiz azul / violeta sobre el mapa base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(130% 90% at 12% 8%, rgba(56,189,248,0.18), transparent 55%), radial-gradient(130% 90% at 88% 92%, rgba(168,85,247,0.20), transparent 55%)",
          mixBlendMode: "screen",
        }}
      />

      {/* Cabecera flotante */}
      <header className="absolute inset-x-0 top-0 z-30 flex items-center gap-3 p-4 sm:p-6">
        <AtlasBrand
          className="rounded-2xl border border-line bg-bg/80 px-3.5 py-2.5 backdrop-blur-md"
          size={32}
        />
        <button
          ref={capasRef}
          type="button"
          onClick={() => (open ? close() : setOpen(true))}
          aria-expanded={open}
          aria-controls="panel-capas"
          aria-label="Capas"
          title="Capas"
          className={
            "inline-flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-sm backdrop-blur-md transition-colors " +
            (open
              ? "border-sky/60 bg-sky/15 text-white"
              : "border-line bg-bg/80 text-ink hover:border-sky/50")
          }
        >
          <LayersIcon className="h-4 w-4 text-sky" />
          <span className="hidden sm:inline">Capas</span>
        </button>
      </header>

      {/* Presentación */}
      <section
        aria-label="Presentación"
        className={
          "absolute z-20 transition-opacity duration-300 " +
          "inset-x-0 top-[84px] p-4 sm:p-6 " +
          "lg:inset-x-auto lg:bottom-auto lg:left-6 lg:top-1/2 lg:max-w-md lg:-translate-y-1/2 " +
          (open ? "pointer-events-none opacity-0 lg:pointer-events-auto lg:opacity-100" : "")
        }
      >
        <div className="rounded-2xl border border-line bg-bg/85 p-6 backdrop-blur-md">
          {profile ? (
            <>
              <p className="text-[11px] uppercase tracking-[0.24em] text-sky">
                Visor GIS
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {profile.name}
              </h1>
              <p className="mt-1.5 text-sm text-ink/85">{profile.title}</p>
              <p className="mt-3 hidden text-sm text-muted lg:block">
                {profile.bio}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <GlowButton onClick={() => openLayer("proyectos")}>
                  Ver proyectos
                </GlowButton>
                <GlowButton
                  variant="ghost"
                  disabled
                  title="Disponible próximamente"
                >
                  Descargar CV
                </GlowButton>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                {profile.githubUrl ? (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                ) : null}
                {profile.linkedinUrl ? (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                ) : null}
                {/* Sitio web comentado por ahora (en la BD apunta a este mismo portafolio).
                {profile.websiteUrl ? (
                  <a
                    href={profile.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
                  >
                    <GlobeIcon className="h-4 w-4" />
                    Sitio web
                  </a>
                ) : null}
                */}
                {profile.email ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
                  >
                    <MailIcon className="h-4 w-4" />
                    Correo
                  </a>
                ) : null}
              </div>
            </>
          ) : (
            <p className="text-sm text-muted">
              No se pudieron cargar los datos del perfil.
            </p>
          )}
        </div>
      </section>

      {/* Panel de capas */}
      <LayersPanel
        layers={LAYERS}
        active={active}
        open={open}
        onSelect={setActive}
        onClose={close}
      >
        {active === "proyectos" ? <ProjectsPanel projects={projects} /> : null}
        {active === "habilidades" ? (
          <SkillsPanel skills={skills} projects={projects} />
        ) : null}
        {active === "experiencia" ? (
          <ExperiencePanel experience={experience} />
        ) : null}
        {active === "educacion" ? (
          <EducationPanel education={education} />
        ) : null}
        {active === "contacto" ? <ContactPanel profile={profile} /> : null}
      </LayersPanel>
    </div>
  );
}
