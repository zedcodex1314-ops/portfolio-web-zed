import { cn } from "@/lib/cn";

type Props = {
  size?: number;
  className?: string;
  alt?: string;
};

/** Marca del sitio (logo original en /public). */
export function Logo({ size = 36, className, alt = "" }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt={alt}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={cn("block select-none rounded-lg object-contain", className)}
    />
  );
}
