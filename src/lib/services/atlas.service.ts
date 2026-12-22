import type {
  Education,
  Experience,
  Profile,
  Project,
  Skill,
} from "@/types/portfolio";

import { getEducation } from "./education.service";
import { getExperience } from "./experience.service";
import { getProfile } from "./profile.service";
import { getProjects } from "./projects.service";
import { getSkills } from "./skills.service";

export type AtlasData = {
  profile: Profile | null;
  projects: Project[];
  skills: Skill[];
  experience: Experience[];
  education: Education[];
};

/** Ejecuta la consulta y devuelve un valor por defecto si el backend falla. */
async function safe<T>(run: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await run();
  } catch {
    return fallback;
  }
}

function bySortOrder<T extends { sortOrder: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.sortOrder - b.sortOrder);
}

/** Reúne todos los datos del visor en una sola consulta paralela. */
export async function getAtlasData(): Promise<AtlasData> {
  const [profile, projects, skills, experience, education] = await Promise.all([
    safe<Profile | null>(getProfile, null),
    safe<Project[]>(getProjects, []),
    safe<Skill[]>(getSkills, []),
    safe<Experience[]>(getExperience, []),
    safe<Education[]>(getEducation, []),
  ]);

  return {
    profile,
    projects: bySortOrder(projects),
    skills: bySortOrder(skills),
    experience: bySortOrder(experience),
    education: bySortOrder(education),
  };
}
