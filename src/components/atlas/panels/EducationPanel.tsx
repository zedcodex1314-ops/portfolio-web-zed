"use client";

import { GlowCard } from "@/components/ui";
import { formatDateRange } from "@/lib/date";
import type { Education } from "@/types/portfolio";

export function EducationPanel({ education }: { education: Education[] }) {
  if (!education.length) {
    return <p className="text-sm text-muted">Aún no hay formación publicada.</p>;
  }

  return (
    <div className="grid gap-4">
      {education.map((item) => (
        <GlowCard key={item.id} innerClassName="p-5">
          <h3 className="text-sm font-semibold text-ink">
            {item.degree}
            {item.field ? ` · ${item.field}` : ""}
          </h3>
          <p className="mt-1 text-sm text-ink/80">{item.institution}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.18em] text-sky">
            {formatDateRange(item.startDate, item.endDate)}
          </p>
          <p className="mt-3 text-sm text-muted">{item.description}</p>
        </GlowCard>
      ))}
    </div>
  );
}
