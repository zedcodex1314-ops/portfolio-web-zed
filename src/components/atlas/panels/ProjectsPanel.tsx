"use client";

import Link from "next/link";

import { Badge, GlowCard } from "@/components/ui";
import { ExternalIcon } from "@/components/ui/Icons";
import { slugify } from "@/lib/slug";
import type { Project } from "@/types/portfolio";

export function ProjectsPanel({ projects }: { projects: Project[] }) {
  if (!projects.length) {
    return <p className="text-sm text-muted">Aún no hay proyectos publicados.</p>;
  }

  return (
    <div className="grid gap-4">
      <p className="text-xs text-muted">
        Las posiciones de los puntos en el mapa son ilustrativas y no
        representan su ubicación real.
      </p>

      {projects.map((project) => (
        <GlowCard key={project.id} innerClassName="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-semibold text-ink">
              {project.title}
            </h3>
            <Link
              href={`/proyectos/${slugify(project.title)}`}
              className="shrink-0 text-xs text-sky transition-colors hover:text-white"
            >
              Ver detalle
            </Link>
          </div>

          <p className="mt-2 text-sm text-muted">{project.description}</p>

          <div className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          {project.repoUrl || project.demoUrl ? (
            <div className="mt-4 flex flex-wrap gap-4">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-white"
                >
                  <ExternalIcon className="h-3.5 w-3.5" />
                  Repositorio
                </a>
              ) : null}
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-white"
                >
                  <ExternalIcon className="h-3.5 w-3.5" />
                  Demo
                </a>
              ) : null}
            </div>
          ) : null}
        </GlowCard>
      ))}
    </div>
  );
}
