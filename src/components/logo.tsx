import { appConfig } from "@/lib/config";

/**
 * Marca de Al Toque (fuente: branding/marca.mjs).
 * El símbolo es un pin de ubicación que también es un cronómetro:
 * "dónde" + "al toque". Las letras del logotipo están dibujadas a mano.
 */

/** Solo el símbolo, en coordenadas 0..512. `face` es el color del hueco. */
export function BrandSymbol({
  pin = "#fff",
  face = "var(--brand)",
}: {
  pin?: string;
  face?: string;
}) {
  return (
    <g>
      <rect x="226" y="66" width="60" height="34" rx="14" fill={pin} />
      <rect x="240" y="90" width="32" height="40" fill={pin} />
      <rect x="238" y="78" width="36" height="44" rx="12" fill={pin} transform="rotate(42 256 246)" />
      <path
        d="M256 442 L161 320 A126 126 0 1 1 351 320 Z"
        fill={pin}
        stroke={pin}
        strokeWidth="26"
        strokeLinejoin="round"
      />
      <circle cx="256" cy="246" r="80" fill={face} />
      <path
        d="M256 246 L256 188"
        stroke={pin}
        strokeWidth="22"
        strokeLinecap="round"
        transform="rotate(50 256 246)"
      />
      <circle cx="256" cy="246" r="17" fill={pin} />
    </g>
  );
}

/** Ícono: cuadrado verde redondeado con el símbolo en blanco. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden>
      <rect width="512" height="512" rx="112" fill="var(--brand)" />
      <g transform="translate(256 262) scale(0.82) translate(-256 -256)">
        <BrandSymbol />
      </g>
    </svg>
  );
}

/** Las letras "al toque", del color del texto que las rodea. */
export function Wordmark({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="-15 25 978 252" className={className} aria-hidden>
      <g
        stroke="currentColor"
        strokeWidth="30"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <circle cx="50" cy="150" r="50" />
        <path d="M100 100 V200" />
        <path d="M152 40 V200" />
        <g transform="translate(40 0)">
          <path d="M264 60 V172 A28 28 0 0 0 292 200 H300" />
          <path d="M234 100 H300" />
          <circle cx="402" cy="150" r="50" />
          <circle cx="554" cy="150" r="50" />
          <path d="M604 100 V262" />
          <path d="M656 100 V150 A50 50 0 0 0 756 150 V100 M756 100 V200" />
          <path d="M808 150 H908 A50 50 0 1 0 893.4 185.4" />
        </g>
      </g>
    </svg>
  );
}

/** Logo completo: ícono + letras + ciudad, para el encabezado. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <LogoMark />
      <span className="leading-none">
        <Wordmark className="block h-[19px] w-auto text-foreground" />
        <span className="mt-1 block text-[10.5px] font-medium uppercase tracking-wide text-muted">
          {appConfig.city}
        </span>
      </span>
      <span className="sr-only">{appConfig.name}</span>
    </span>
  );
}
