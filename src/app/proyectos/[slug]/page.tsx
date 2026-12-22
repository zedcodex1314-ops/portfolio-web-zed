import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AtlasBrand } from "@/components/atlas/Brand";
import { Badge } from "@/components/ui/Badge";
import { ExternalIcon } from "@/components/ui/Icons";
import { TopoBackground } from "@/components/ui/TopoBackground";
import { getProjects } from "@/lib/services/projects.service";
import { slugify } from "@/lib/slug";
import type { Project } from "@/types/portfolio";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const projects = await getProjects();
    return projects.map((project) => ({ slug: slugify(project.title) }));
  } catch {
    return [];
  }
}

async function getProject(slug: string): Promise<Project | null> {
  try {
    const projects = await getProjects();
    return projects.find((project) => slugify(project.title) === slug) ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Proyecto no encontrado — zedCodex Atlas" };
  return {
    title: `${project.title} — zedCodex Atlas`,
    description: project.description,
  };
}

/** Marca un dato aún no disponible, sin inventarlo. */
function Pending({ label = "Pendiente de completar" }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-line px-3 py-1 text-xs text-muted">
      {label}
    </span>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <div className="relative isolate min-h-dvh">
      <TopoBackground />

      <header className="sticky top-0 z-30 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-3">
          <AtlasBrand size={30} />
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.16em] text-muted transition-colors hover:border-sky/50 hover:text-white"
          >
            ← Volver al mapa
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        <p className="text-xs uppercase tracking-[0.24em] text-sky">Proyecto</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-2xl text-muted">{project.description}</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <section className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-ink">
              Problema
            </h2>
            <div className="mt-3">
              <Pending />
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-ink">
              Mi aporte
            </h2>
            <div className="mt-3">
              <Pending />
            </div>
          </section>
        </div>

        <section className="mt-6 rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink">
            Tecnologías
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </section>

        {project.skills?.length ? (
          <section className="mt-6 rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-ink">
              Habilidades aplicadas
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.skills.map((skill) => (
                <Badge key={skill.id}>{skill.name}</Badge>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-6 rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink">
            Enlaces
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-sky transition-colors hover:text-white"
              >
                <ExternalIcon className="h-4 w-4" />
                Repositorio
              </a>
            ) : null}
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-sky transition-colors hover:text-white"
              >
                <ExternalIcon className="h-4 w-4" />
                Demo
              </a>
            ) : null}
            {!project.repoUrl && !project.demoUrl ? (
              <Pending label="Enlaces pendientes de completar" />
            ) : null}
          </div>
        </section>
      </main>
    </div>
  );
}
