// Genera todo el kit de marca de Al Toque. Uso (desde la raíz del repo): node branding/generar.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { C, simbolo, icono, horizontalVariante, vertical } from "./marca.mjs";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const dir = (...p) => path.join(AQUI, ...p);
for (const d of ["logo", "redes/destacadas", "publicaciones", "manual"]) fs.mkdirSync(dir(d), { recursive: true });

const NS = 'xmlns="http://www.w3.org/2000/svg"';
const FONT = "Segoe UI, Segoe UI Black, sans-serif";
const wr = (f, s) => fs.writeFileSync(dir(f), s);
const png = async (svg, f) => sharp(Buffer.from(svg)).png().toFile(dir(f));

// ---------- medición de texto (para ajustar líneas y botones con precisión) ----------
const cache = new Map();
async function medir(texto, size, weight = 400) {
  const k = `${texto}|${size}|${weight}`;
  if (cache.has(k)) return cache.get(k);
  const svg = `<svg ${NS} width="${size * texto.length + 200}" height="${size * 2}"><text x="50" y="${size * 1.4}" font-family="${FONT}" font-weight="${weight}" font-size="${size}">${esc(texto)}</text></svg>`;
  const { info } = await sharp(Buffer.from(svg)).trim().toBuffer({ resolveWithObject: true });
  cache.set(k, info.width);
  return info.width;
}
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
async function envolver(texto, size, weight, ancho) {
  const lineas = []; let actual = "";
  for (const p of texto.split(" ")) {
    const prueba = actual ? actual + " " + p : p;
    if (actual && (await medir(prueba, size, weight)) > ancho) { lineas.push(actual); actual = p; } else actual = prueba;
  }
  if (actual) lineas.push(actual);
  return lineas;
}

// ---------- logos ----------
function envuelto(v, pad, outW) {
  const W = v.w + pad * 2, H = v.h + pad * 2, outH = Math.round((outW * H) / W);
  return `<svg ${NS} width="${outW}" height="${outH}" viewBox="${-pad} ${-pad} ${W} ${H}">${v.svg}</svg>`;
}
const blancoSobreVerde = { texto: C.blanco, fondo: C.blanco, pin: C.verde, cara: C.blanco, aguja: C.verde };

// símbolo suelto: bbox aprox x 117..395, y 66..455
const VB_SIMBOLO = "97 46 318 429";
wr("logo/simbolo.svg", `<svg ${NS} width="636" height="858" viewBox="${VB_SIMBOLO}">${simbolo({ pin: C.verde, cara: C.blanco, aguja: C.verde })}</svg>`);
const huecoBlanco = `<mask id="h" maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512"><rect width="512" height="512" fill="#fff"/><circle cx="256" cy="246" r="80" fill="#000"/></mask>`;
wr("logo/simbolo-blanco.svg", `<svg ${NS} width="636" height="858" viewBox="${VB_SIMBOLO}"><defs>${huecoBlanco}</defs>
<g mask="url(#h)">${simbolo({ pin: C.blanco, cara: "none", aguja: "none" })}</g>
<g><path d="M256 246 L256 188" stroke="#fff" stroke-width="22" stroke-linecap="round" transform="rotate(50 256 246)"/><circle cx="256" cy="246" r="17" fill="#fff"/></g></svg>`);

wr("logo/icono-app.svg", icono({ size: 1024 }));
await png(icono({ size: 1024 }), "logo/icono-app-1024.png");

const variantes = [
  ["logo-horizontal", horizontalVariante(), 40],
  ["logo-horizontal-blanco", horizontalVariante(blancoSobreVerde), 40],
  ["logo-vertical", vertical(), 40],
];
for (const [n, v, pad] of variantes) {
  wr(`logo/${n}.svg`, envuelto(v, pad, v.w + pad * 2));
  await png(envuelto(v, pad, 2000), `logo/${n}.png`);
}

// ---------- redes: perfil ----------
{
  const s = 1.6; // alto del símbolo ~ 622px de 1080 (57%): el recorte circular no lo toca
  const svg = `<svg ${NS} width="1080" height="1080"><rect width="1080" height="1080" fill="${C.verde}"/>
  <g transform="translate(540 540) scale(${s}) translate(-256 -260)">${simbolo()}</g></svg>`;
  await png(svg, "redes/perfil-1080.png");
}

// ---------- redes: portada Facebook ----------
{
  const hz = horizontalVariante(blancoSobreVerde);
  const sc = 0.4, lw = hz.w * sc, lx = 820 - lw / 2, ly = 118;
  const pillTxt = "Delivery en Villaguay", pw = (await medir(pillTxt, 36, 700)) + 80;
  const svg = `<svg ${NS} width="1640" height="624"><rect width="1640" height="624" fill="${C.verde}"/>
  <g fill="${C.verdeOscuro}">
    <circle cx="70" cy="560" r="260" opacity=".45"/><circle cx="1600" cy="40" r="240" opacity=".45"/>
    <circle cx="1470" cy="600" r="110" opacity=".3"/><circle cx="190" cy="40" r="90" opacity=".3"/>
  </g>
  <g fill="none" stroke="${C.verdeOscuro}" stroke-width="3" opacity=".5"><circle cx="70" cy="560" r="340"/><circle cx="1600" cy="40" r="320"/></g>
  <g transform="translate(150 330) rotate(-14) scale(.9) translate(-256 -256)" opacity=".16">${simbolo({ pin: C.verdeOscuro, cara: C.verde, aguja: C.verdeOscuro })}</g>
  <g transform="translate(1500 310) rotate(14) scale(.9) translate(-256 -256)" opacity=".16">${simbolo({ pin: C.verdeOscuro, cara: C.verde, aguja: C.verdeOscuro })}</g>
  <g transform="translate(${lx} ${ly}) scale(${sc})">${hz.svg}</g>
  <text x="820" y="350" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="64" fill="#fff">Lo que querés, al toque.</text>
  <rect x="${820 - pw / 2}" y="402" width="${pw}" height="72" rx="36" fill="${C.amarillo}"/>
  <text x="820" y="451" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="36" fill="${C.tinta}">${pillTxt}</text></svg>`;
  await png(svg, "redes/portada-facebook-1640x624.png");
}

// ---------- redes: destacadas de Instagram ----------
{
  const trazo = `fill="none" stroke="#fff" stroke-width="6.667" stroke-linecap="round" stroke-linejoin="round"`;
  const iconos = {
    pedidos: `<g ${trazo}><path d="M22 34 H78 L84 86 Q85 91 80 91 H20 Q15 91 16 86 Z"/><path d="M36 46 V30 A14 14 0 0 1 64 30 V46"/></g>`,
    comercios: `<g ${trazo}><path d="M10 36 L18 12 H82 L90 36"/><path d="M10 36 a13.333 11 0 0 0 26.667 0 a13.333 11 0 0 0 26.667 0 a13.333 11 0 0 0 26.667 0"/><path d="M18 52 V90 H82 V52"/><path d="M42 90 V68 H58 V90"/></g>`,
    ayuda: `<g ${trazo}><path d="M18 14 H82 Q92 14 92 24 V60 Q92 70 82 70 H48 L28 88 V70 H18 Q8 70 8 60 V24 Q8 14 18 14 Z"/></g><g fill="#fff"><circle cx="30" cy="42" r="5.5"/><circle cx="50" cy="42" r="5.5"/><circle cx="70" cy="42" r="5.5"/></g>`,
  };
  const colocar = (g, cx, cy) => `<g transform="translate(${cx - 300} ${cy - 300}) scale(6)">${g}</g>`;
  const cubrir = (contenido) => `<svg ${NS} width="1080" height="1920"><rect width="1080" height="1920" fill="${C.verde}"/>${contenido}</svg>`;
  for (const [n, g] of Object.entries(iconos)) await png(cubrir(colocar(g, 540, 960)), `redes/destacadas/${n}.png`);
  const rep = `<g transform="translate(540 960) scale(1.5) translate(-256 -260)">${simbolo()}</g>`;
  await png(cubrir(rep), "redes/destacadas/repartidores.png");
}

// ---------- publicaciones ----------
const POSTS = {
  lanzamiento: {
    fondo: C.verde, texto: C.blanco, sub: "rgba(255,255,255,.92)", deco: C.verdeOscuro, logo: horizontalVariante(blancoSobreVerde),
    titulo: ["Llegó", "Al Toque"], tSize: 190, cuerpo: "El delivery de Villaguay. Pedís desde el celular y lo seguís en vivo.", cta: "Pedí ahora",
  },
  comercios: {
    fondo: C.menta, texto: C.tinta, sub: C.tinta, deco: "#c9ebcf", logo: horizontalVariante(),
    titulo: ["¿Tenés un", "comercio?"], tSize: 150, cuerpo: "Sumate a Al Toque y vendé a domicilio en todo Villaguay. Nosotros armamos tu menú con fotos.", cta: "Escribinos",
  },
  repartidores: {
    fondo: C.tinta, texto: C.blanco, sub: "rgba(255,255,255,.88)", deco: "#17402a", logo: horizontalVariante(blancoSobreVerde),
    titulo: ["Buscamos", "repartidores"], tSize: 126, bullets: ["Moto propia", "Celular con GPS", "Mayor de 18"], cuerpo: "Horarios flexibles. Elegís cuándo trabajar.", cta: "Postulate por WhatsApp",
  },
};

async function publicacion(nombre, p, story) {
  const W = 1080, H = story ? 1920 : 1350, M = 90, ancho = W - M * 2;
  const logoSc = 0.24, logoY = story ? 280 : 96;
  const topT = story ? 520 : 290, ctaH = 104, ctaY = story ? 1420 : H - 100 - ctaH;
  let y = topT, out = "";
  // gráfico: símbolo enorme recortado abajo a la derecha + disco amarillo
  const sSc = story ? 2.1 : 1.85, cx = story ? 800 : 800, cy = story ? 1290 : 1010;
  
  out += `<g transform="translate(${cx} ${cy}) rotate(8) scale(${sSc}) translate(-256 -260)">${simbolo({ pin: p.deco, cara: p.fondo, aguja: p.deco })}</g>`;
  out += `<circle cx="${cx + 190}" cy="${cy + 235}" r="${story ? 130 : 115}" fill="${C.amarillo}"/>`;
  // logo
  out += `<g transform="translate(${M} ${logoY}) scale(${logoSc})">${p.logo.svg}</g>`;
  // titular
  const tl = p.tSize * 1.02;
  for (const l of p.titulo) { y += p.tSize * 0.82; out += `<text x="${M}" y="${y}" font-family="${FONT}" font-weight="900" font-size="${p.tSize}" fill="${p.texto}" letter-spacing="-1.5">${esc(l)}</text>`; y += tl - p.tSize * 0.82; }
  y += 40;
  if (p.bullets) for (const b of p.bullets) {
    y += 62; out += `<circle cx="${M + 14}" cy="${y - 16}" r="13" fill="${C.amarillo}"/><text x="${M + 46}" y="${y}" font-family="${FONT}" font-weight="700" font-size="52" fill="${p.texto}">${esc(b)}</text>`; y += 14;
  }
  if (p.bullets) y += 20;
  const fs = story ? 50 : 46;
  for (const l of await envolver(p.cuerpo, fs, 400, p.bullets ? ancho : 640)) { y += fs * 1.38; out += `<text x="${M}" y="${y}" font-family="${FONT}" font-weight="400" font-size="${fs}" fill="${p.sub}">${esc(l)}</text>`; }
  // CTA
  const cfs = 50, cw = (await medir(p.cta, cfs, 800)) + 120;
  out += `<rect x="${M}" y="${ctaY}" width="${cw}" height="${ctaH}" rx="${ctaH / 2}" fill="${C.amarillo}"/>
  <text x="${M + cw / 2}" y="${ctaY + ctaH / 2 + cfs * 0.35}" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="${cfs}" fill="${C.tinta}">${esc(p.cta)}</text>`;
  const svg = `<svg ${NS} width="${W}" height="${H}"><defs><clipPath id="c"><rect width="${W}" height="${H}"/></clipPath></defs><rect width="${W}" height="${H}" fill="${p.fondo}"/><g clip-path="url(#c)">${out}</g></svg>`;
  await png(svg, `publicaciones/${nombre}-${story ? "story-1080x1920" : "feed-1080x1350"}.png`);
  return y;
}
for (const [n, p] of Object.entries(POSTS)) { await publicacion(n, p, false); await publicacion(n, p, true); }

console.log("Kit de marca generado en", AQUI);
