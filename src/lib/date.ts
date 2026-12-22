const MONTHS_ES = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sept",
  "oct",
  "nov",
  "dic",
] as const;

/** Formatea una fecha ISO a "mar. 2021" (mes abreviado en español). */
export function formatMonthYear(value: string | null | undefined): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return `${MONTHS_ES[date.getMonth()]}. ${date.getFullYear()}`;
}

/** Rango "mar. 2021 — actual" respetando el estado de vigencia. */
export function formatDateRange(
  start: string | null | undefined,
  end: string | null | undefined,
  isCurrent?: boolean
): string {
  const from = formatMonthYear(start);
  const to = isCurrent ? "actual" : formatMonthYear(end);
  if (!from && !to) return "";
  if (!to) return from;
  return `${from} — ${to}`;
}
