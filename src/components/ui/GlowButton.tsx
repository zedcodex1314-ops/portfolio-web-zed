import Link from "next/link";
import type { PropsWithChildren } from "react";

import { cn } from "@/lib/cn";

type Props = PropsWithChildren<{
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "ghost";
  disabled?: boolean;
  className?: string;
  title?: string;
  "aria-label"?: string;
}>;

/** Botón / enlace con marco degradado (primary) o contorno simple (ghost). */
export function GlowButton({
  href,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  className,
  title,
  children,
  ...rest
}: Props) {
  const innerBase =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300";

  const content =
    variant === "primary" ? (
      <span
        className={cn(
          innerBase,
          "bg-surface text-white",
          disabled && "text-muted"
        )}
      >
        {children}
      </span>
    ) : (
      <span
        className={cn(
          innerBase,
          "border border-line bg-white/[0.04] text-ink hover:border-sky/50 hover:text-white"
        )}
      >
        {children}
      </span>
    );

  const frame =
    variant === "primary"
      ? cn(
          "inline-flex rounded-full p-px bg-gradient-to-r from-sky/60 via-violet/45 to-sky/60",
          !disabled && "hover:from-sky/90 hover:via-violet/70 hover:to-sky/90",
          disabled && "opacity-60"
        )
      : "inline-flex rounded-full";

  if (href && !disabled) {
    const external = /^https?:\/\//.test(href);
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className={cn(frame, className)}
          title={title}
          {...rest}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cn(frame, className)} title={title} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-disabled={disabled || undefined}
      className={cn(frame, disabled && "cursor-not-allowed", className)}
      {...rest}
    >
      {content}
    </button>
  );
}
