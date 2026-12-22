"use client";

import { formatDateRange } from "@/lib/date";
import type { Experience } from "@/types/portfolio";

export function ExperiencePanel({ experience }: { experience: Experience[] }) {
  if (!experience.length) {
    return (
      <p className="text-sm text-muted">Aún no hay experiencia publicada.</p>
    );
  }

  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className="absolute bottom-2 left-[5px] top-2 w-px bg-line"
      />
      <ol className="space-y-6">
        {experience.map((item) => (
          <li key={item.id} className="relative pl-8">
            <span
              aria-hidden="true"
              className="absolute left-0 top-1 h-3 w-3 rounded-full border-2 border-bg bg-violet-2"
            />
            <time className="text-xs uppercase tracking-[0.18em] text-sky">
              {formatDateRange(item.startDate, item.endDate, item.isCurrent)}
            </time>
            <h3 className="mt-1 text-sm font-semibold text-ink">{item.role}</h3>
            <p className="text-sm text-ink/80">{item.company}</p>
            <p className="mt-1.5 text-sm text-muted">{item.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
