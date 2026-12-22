import { cn } from "@/lib/cn";

type Props = {
  children: string;
  className?: string;
};

export function Badge({ children, className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-white/[0.04] px-2.5 py-1 text-xs text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
