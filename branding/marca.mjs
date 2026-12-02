// Fuente única de la marca Al Toque: símbolo y logotipo como SVG puro
// (sin tipografías externas: las letras están dibujadas a mano).
export const C = {
  verde: "#24a840",
  verdeOscuro: "#15803d",
  menta: "#e8f8ea",
  tinta: "#0e2416",
  amarillo: "#ffc93c",
  blanco: "#ffffff",
};

/** Símbolo: un pin de ubicación que es a la vez un cronómetro. viewBox 0 0 512 512, centrado. */
export function simbolo({ pin = C.blanco, cara = C.verde, aguja = C.blanco } = {}) {
  return `
  <g>
    <rect x="226" y="66" width="60" height="34" rx="14" fill="${pin}"/>
    <rect x="240" y="90" width="32" height="40" fill="${pin}"/>
    <g transform="rotate(42 256 246)"><rect x="238" y="78" width="36" height="44" rx="12" fill="${pin}"/></g>
    <path d="M256 442 L161 320 A126 126 0 1 1 351 320 Z" fill="${pin}" stroke="${pin}" stroke-width="26" stroke-linejoin="round"/>
    <circle cx="256" cy="246" r="80" fill="${cara}"/>
    <path d="M256 246 L256 188" stroke="${aguja}" stroke-width="22" stroke-linecap="round" transform="rotate(50 256 246)"/>
    <circle cx="256" cy="246" r="17" fill="${aguja}"/>
  </g>`;
}

/** Logotipo "al toque" monolínea redondeado. Caja: x -15..923, y 25..275 (línea base y=200). */
export function logotipo(color = C.tinta) {
  const s = `stroke="${color}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
  return `
  <g ${s}>
    <circle cx="50" cy="150" r="50"/><path d="M100 100 V200"/>
    <path d="M152 40 V200"/>
    <g transform="translate(40 0)"><path d="M264 60 V172 A28 28 0 0 0 292 200 H300"/><path d="M234 100 H300"/>
    <circle cx="402" cy="150" r="50"/>
    <circle cx="554" cy="150" r="50"/><path d="M604 100 V262"/>
    <path d="M656 100 V150 A50 50 0 0 0 756 150 V100 M756 100 V200"/>
    <path d="M808 150 H908 A50 50 0 1 0 893.4 185.4"/></g>
  </g>`;
}
export const LOGO_W = 980, LOGO_H = 250, LOGO_X0 = -15, LOGO_Y0 = 25;

/** Ícono de app: cuadrado redondeado verde con el símbolo blanco. */
export function icono({ size = 512, radio = 112, fondo = C.verde } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="${radio}" fill="${fondo}"/>
  <g transform="translate(256 262) scale(0.82) translate(-256 -256)">${simbolo({ cara: fondo })}</g></svg>`;
}

/** Logo horizontal: símbolo en baldosa + logotipo. Devuelve {svg, w, h} en unidades. */
export function horizontal({ texto = C.tinta, baldosa = C.verde } = {}) {
  const h = 300, w = 300 + 60 + LOGO_W;
  const svg = `
  <g><rect width="300" height="300" rx="68" fill="${baldosa}"/>
    <g transform="translate(150 158) scale(0.5) translate(-256 -256)">${simbolo({ cara: baldosa })}</g></g>
  <g transform="translate(${360 - LOGO_X0} ${(h - LOGO_H) / 2 - LOGO_Y0 + 20})">${logotipo(texto)}</g>`;
  return { svg, w, h };
}

/** Baldosa cuadrada redondeada con el símbolo adentro (variantes de color). */
export function baldosa({ size = 300, fondo = C.verde, pin = C.blanco, cara = fondo, aguja = C.blanco } = {}) {
  return `<g><rect width="${size}" height="${size}" rx="${(size * 68) / 300}" fill="${fondo}"/>
    <g transform="translate(${size / 2} ${(size * 158) / 300}) scale(${size / 600}) translate(-256 -256)">${simbolo({ pin, cara, aguja })}</g></g>`;
}

/** Logo horizontal con colores configurables (para fondos verdes: fondo blanco, pin verde). */
export function horizontalVariante({ texto = C.tinta, fondo = C.verde, pin = C.blanco, cara = fondo, aguja = C.blanco } = {}) {
  const h = 300, w = 300 + 60 + LOGO_W;
  const svg = `${baldosa({ size: 300, fondo, pin, cara, aguja })}
  <g transform="translate(375 20)">${logotipo(texto)}</g>`;
  return { svg, w, h };
}

/** Logo vertical: baldosa centrada arriba y logotipo abajo. */
export function vertical({ texto = C.tinta, fondo = C.verde, pin = C.blanco, cara = fondo, aguja = C.blanco } = {}) {
  const w = 980, h = 690;
  const svg = `<g transform="translate(310 0)">${baldosa({ size: 360, fondo, pin, cara, aguja })}</g>
  <g transform="translate(15 405)">${logotipo(texto)}</g>`;
  return { svg, w, h };
}
