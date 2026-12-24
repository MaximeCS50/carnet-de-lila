// Boîte à outils de pixel art : une toile, des formes, des ombres, un contour, un export PNG.
// Aucun script de ce dossier n'a le droit de lire une image : tout est dessiné par calcul.
import { deflateSync } from 'node:zlib';

export const hex = (c) => {
  if (Array.isArray(c)) return c;
  if (c.length === 4) c = '#' + [...c.slice(1)].map((x) => x + x).join('');
  const n = parseInt(c.slice(1, 7), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, c.length === 9 ? parseInt(c.slice(7, 9), 16) : 255];
};

// Hasard reproductible : la même graine donne toujours la même image.
export const hasard = (graine) => () => {
  graine = (graine + 0x6d2b79f5) | 0;
  let t = Math.imul(graine ^ (graine >>> 15), 1 | graine);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Une forme est un ensemble de pixels (masque) qu'on peut combiner puis ombrer.
export class Forme {
  constructor(l, h) { this.l = l; this.h = h; this.m = new Uint8Array(l * h); }
  a(x, y) { return x >= 0 && y >= 0 && x < this.l && y < this.h && this.m[y * this.l + x] === 1; }
  met(x, y, v = 1) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.l && y < this.h) this.m[y * this.l + x] = v; return this; }
  si(test, v = 1, z = [0, 0, this.l, this.h]) {
    const x0 = Math.max(0, Math.floor(z[0])), y0 = Math.max(0, Math.floor(z[1])), x1 = Math.min(this.l, Math.ceil(z[2])), y1 = Math.min(this.h, Math.ceil(z[3]));
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (test(x, y)) this.m[y * this.l + x] = v;
    return this;
  }
  zone() { let x0 = this.l, y0 = this.h, x1 = 0, y1 = 0; for (let y = 0; y < this.h; y++) for (let x = 0; x < this.l; x++) if (this.m[y * this.l + x]) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x >= x1) x1 = x + 1; if (y >= y1) y1 = y + 1; } return [x0, y0, x1, y1]; }
  // p = 2 : ellipse ; p plus grand : coins plus carrés
  ovale(cx, cy, rx, ry, p = 2) { return this.si((x, y) => Math.abs((x + 0.5 - cx) / rx) ** p + Math.abs((y + 0.5 - cy) / ry) ** p <= 1, 1, [cx - rx - 1, cy - ry - 1, cx + rx + 1, cy + ry + 1]); }
  rect(x0, y0, l, h) { return this.si((x, y) => x >= x0 && x < x0 + l && y >= y0 && y < y0 + h, 1, [x0, y0, x0 + l + 1, y0 + h + 1]); }
  poly(pts) {
    return this.si((px, py) => {
      const x = px + 0.5, y = py + 0.5; let d = false;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [xi, yi] = pts[i], [xj, yj] = pts[j];
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) d = !d;
      }
      return d;
    }, 1, [Math.min(...pts.map((p) => p[0])) - 1, Math.min(...pts.map((p) => p[1])) - 1, Math.max(...pts.map((p) => p[0])) + 1, Math.max(...pts.map((p) => p[1])) + 1]);
  }
  trait(x0, y0, x1, y1, e = 1) {
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2));
    for (let i = 0; i <= n; i++) {
      const cx = x0 + ((x1 - x0) * i) / n, cy = y0 + ((y1 - y0) * i) / n;
      for (let dy = 0; dy < e; dy++) for (let dx = 0; dx < e; dx++) this.met(Math.floor(cx + dx - (e - 1) / 2 + 0.01), Math.floor(cy + dy - (e - 1) / 2 + 0.01));
    }
    return this;
  }
  sauf(f) { return this.si((x, y) => f.a(x, y), 0); }
  dans(f) { return this.si((x, y) => !f.a(x, y), 0); }
  plus(f) { return this.si((x, y) => f.a(x, y)); }
  copie() { const f = new Forme(this.l, this.h); f.m.set(this.m); return f; }
}

export class Toile {
  constructor(l, h) { this.l = l; this.h = h; this.d = new Uint8Array(l * h * 4); }
  forme() { return new Forme(this.l, this.h); }
  px(x, y, c) {
    x = Math.round(x); y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.l || y >= this.h) return this;
    const [r, g, b, a] = hex(c), i = (y * this.l + x) * 4, d = this.d;
    if (a === 255 || d[i + 3] === 0) { d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = a; return this; }
    const k = a / 255;
    d[i] = d[i] * (1 - k) + r * k; d[i + 1] = d[i + 1] * (1 - k) + g * k; d[i + 2] = d[i + 2] * (1 - k) + b * k;
    d[i + 3] = Math.max(d[i + 3], a);
    return this;
  }
  lit(x, y) { if (x < 0 || y < 0 || x >= this.l || y >= this.h) return [0, 0, 0, 0]; const i = (y * this.l + x) * 4; return [...this.d.slice(i, i + 4)]; }
  rect(x, y, l, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < l; i++) this.px(x + i, y + j, c); return this; }
  peint(f, c) { const [x0, y0, x1, y1] = f.zone(); for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (f.a(x, y)) this.px(x, y, typeof c === 'function' ? c(x, y) : c); return this; }
  // Ombre une forme avec une gamme [ombre, base, lumière] ; la lumière vient d'en haut à gauche.
  ombre(f, [sombre, base, clair], o = {}) {
    const { bas = 2, droite = 2, haut = 1, gauche = 1 } = o;
    return this.peint(f, (x, y) => {
      if (!f.a(x, y + bas) || !f.a(x + droite, y)) return sombre;
      if ((haut && !f.a(x, y - haut)) || (gauche && !f.a(x - gauche, y))) return clair;
      return base;
    });
  }
  // Dessin en texte : chaque lettre correspond à une couleur, « . » est vide.
  texte(x0, y0, lignes, couleurs) {
    lignes.forEach((l, y) => [...l].forEach((c, x) => { if (couleurs[c]) this.px(x0 + x, y0 + y, couleurs[c]); }));
    return this;
  }
  // Contour d'un pixel autour de tout ce qui est dessiné.
  contour(c) {
    const plein = (x, y) => this.lit(x, y)[3] > 200, bord = [];
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.l; x++) if (!plein(x, y) && (plein(x - 1, y) || plein(x + 1, y) || plein(x, y - 1) || plein(x, y + 1))) bord.push([x, y]);
    bord.forEach(([x, y]) => this.px(x, y, c));
    return this;
  }
  colle(t, x0, y0, k = 1, miroir = false) {
    for (let y = 0; y < t.h; y++) for (let x = 0; x < t.l; x++) {
      const c = t.lit(miroir ? t.l - 1 - x : x, y);
      if (c[3]) for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) this.px(x0 + x * k + i, y0 + y * k + j, c);
    }
    return this;
  }
  // Les pixels ligne par ligne, prêts à être compressés.
  brut() { const r = Buffer.alloc((this.l * 4 + 1) * this.h); for (let y = 0; y < this.h; y++) Buffer.from(this.d.buffer, this.d.byteOffset + y * this.l * 4, this.l * 4).copy(r, y * (this.l * 4 + 1) + 1); return r; }
  png(serre = deflateSync(this.brut(), { level: 9 })) {
    const bloc = (type, donnees) => {
      const t = Buffer.concat([Buffer.from(type), donnees]), s = Buffer.alloc(4), c = Buffer.alloc(4);
      s.writeUInt32BE(donnees.length); c.writeUInt32BE(crc(t)); return Buffer.concat([s, t, c]);
    };
    const e = Buffer.alloc(13); e.writeUInt32BE(this.l, 0); e.writeUInt32BE(this.h, 4); e.set([8, 6, 0, 0, 0], 8);
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), bloc('IHDR', e), bloc('IDAT', serre), bloc('IEND', Buffer.alloc(0))]);
  }
}

const table = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = (b) => { let c = 0xffffffff; for (const o of b) c = table[(c ^ o) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
