import { cn } from "@/lib/cn";

type Props = {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionTitle({ id, eyebrow, title, subtitle, className }: Props) {
  return (
    <header id={id} className={cn("space-y-3", className)}>
      {eyebrow ? (
        <p className="text-xs uppercase tracking-[0.24em] text-sky">{eyebrow}</p>
      ) : null}
      <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        {title}
        <span className="text-violet-2">.</span>
      </h2>
      {subtitle ? (
        <p className="max-w-2xl text-sm text-muted sm:text-base">{subtitle}</p>
      ) : null}
    </header>
  );
}
