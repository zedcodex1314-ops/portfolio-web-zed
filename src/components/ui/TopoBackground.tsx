/**
 * Fondo cartográfico: curvas de nivel en azul y violeta.
 * Decorativo (aria-hidden). Fijo tras el contenido.
 */
export function TopoBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Retícula tenue */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(circle at 50% 15%, #000 0%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 15%, #000 0%, transparent 72%)",
        }}
      />
      {/* Curvas de nivel */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.55]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <g fill="none" strokeWidth="1">
          <path d="M-40 140 C220 80 420 200 700 140 S1180 70 1480 150" stroke="var(--sky)" opacity="0.28" />
          <path d="M-40 210 C240 160 440 280 760 215 S1200 150 1480 230" stroke="var(--violet)" opacity="0.22" />
          <path d="M-40 285 C260 240 460 360 780 290 S1210 230 1480 315" stroke="var(--blue)" opacity="0.24" />
          <path d="M-40 360 C240 320 480 440 800 365 S1220 310 1480 395" stroke="var(--violet-2)" opacity="0.18" />
          <path d="M-40 440 C270 400 470 520 800 445 S1230 390 1480 470" stroke="var(--sky)" opacity="0.24" />
          <path d="M-40 520 C250 485 490 600 800 525 S1230 470 1480 550" stroke="var(--violet)" opacity="0.2" />
          <path d="M-40 600 C270 560 470 685 800 605 S1230 555 1480 635" stroke="var(--blue)" opacity="0.22" />
          <path d="M-40 680 C250 645 490 765 800 685 S1230 640 1480 720" stroke="var(--sky)" opacity="0.2" />
          <path d="M-40 760 C270 725 470 840 800 765 S1230 720 1480 800" stroke="var(--violet-2)" opacity="0.16" />
        </g>
      </svg>
      {/* Viñeta para dar profundidad */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,transparent_35%,var(--bg)_100%)]" />
    </div>
  );
}
