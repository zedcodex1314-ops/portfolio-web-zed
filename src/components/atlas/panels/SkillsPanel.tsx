"use client";

import { GlowCard } from "@/components/ui";
import type { Project, Skill } from "@/types/portfolio";

const CATEGORY_LABELS: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Bases de datos",
  mobile: "Móvil",
  gis: "GIS",
  devops: "DevOps",
  testing: "Testing",
  tooling: "Herramientas",
  design: "Diseño",
};

function groupByCategory(skills: Skill[]) {
  const map = new Map<string, Skill[]>();
  for (const skill of skills) {
    const key = skill.category || "otras";
    map.set(key, [...(map.get(key) ?? []), skill]);
  }
  return Array.from(map.entries());
}

/** Mapa habilidad → proyectos donde se aplica. */
function buildUsage(projects: Project[]) {
  const usage = new Map<string, string[]>();
  for (const project of projects) {
    for (const skill of project.skills ?? []) {
      usage.set(skill.name, [...(usage.get(skill.name) ?? []), project.title]);
    }
  }
  return usage;
}

export function SkillsPanel({
  skills,
  projects,
}: {
  skills: Skill[];
  projects: Project[];
}) {
  if (!skills.length) {
    return (
      <p className="text-sm text-muted">Aún no hay habilidades publicadas.</p>
    );
  }

  const usage = buildUsage(projects);
  const groups = groupByCategory(skills);

  return (
    <div className="grid gap-4">
      <p className="text-xs text-muted">
        Cada habilidad es una capa vinculada a los proyectos donde se aplica.
      </p>

      {groups.map(([category, items]) => (
        <GlowCard key={category} innerClassName="p-5">
          <h3 className="flex items-center justify-between text-sm font-semibold uppercase tracking-wide text-ink">
            {CATEGORY_LABELS[category] ?? category}
            <span className="text-xs font-normal text-muted">
              {items.length}
            </span>
          </h3>

          <ul className="mt-3 divide-y divide-line/50">
            {items.map((skill) => {
              const usedIn = usage.get(skill.name) ?? [];
              return (
                <li
                  key={skill.id}
                  className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2"
                >
                  <span className="text-sm text-ink/90">{skill.name}</span>
                  {usedIn.length ? (
                    <span className="flex flex-wrap justify-end gap-1.5">
                      {usedIn.map((title) => (
                        <span
                          key={title}
                          className="rounded-full border border-line px-2 py-0.5 text-[11px] text-muted"
                        >
                          {title}
                        </span>
                      ))}
                    </span>
                  ) : (
                    <span className="text-[11px] text-muted/70">
                      Uso general
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </GlowCard>
      ))}
    </div>
  );
}
