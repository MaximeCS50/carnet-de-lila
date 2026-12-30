// Pour les essais : quelle part d'un objet du grand rangement voit-on vraiment (0 à 1), pixel par pixel ?
const pixels = new Map();
const plein = (im, x, y) => { const f = im.frame; let c = pixels.get(f.source); if (!c) { const s = f.source.source, t = document.createElement('canvas'); t.width = s.width; t.height = s.height; const g = t.getContext('2d', { willReadFrequently: true }); g.drawImage(s, 0, 0); c = { d: g.getImageData(0, 0, s.width, s.height).data, l: s.width }; pixels.set(f.source, c); } const u = Math.floor(x) - f.x, v = Math.floor(y) - f.y; if (u < 0 || v < 0 || u >= f.cutWidth || v >= f.cutHeight) return false; return c.d[((f.cutY + v) * c.l + f.cutX + u) * 4 + 3] > 60; };
const touche = (o, m, x, y) => { const p = m.applyInverse(x, y); return plein(o, p.x + o.displayOriginX, p.y + o.displayOriginY); };
const images = (o, z) => (!o.visible || o.alpha < 0.5 ? [] : o.type === 'Container' ? o.list.flatMap((e) => images(e, z)) : o.type === 'Image' && o.blendMode !== 1 && !/ombre|lueur|particules/.test(o.texture.key) ? [{ o, z, m: o.getWorldTransformMatrix() }] : []);
window.visible = (truc) => {
  const j = window.J(), liste = j.children.list, tout = liste.flatMap((o, i) => images(o, o.depth + i * 1e-5)), miens = tout.filter((q) => q.o === truc.im || q.o.parentContainer === truc.im), devant = tout.filter((q) => !miens.includes(q) && q.z > miens[0].z && q.z < 2000); let total = 0, vus = 0;
  for (const q of miens) for (let y = 0; y < q.o.height; y += 2) for (let x = 0; x < q.o.width; x += 2) { if (!plein(q.o, x, y)) continue; const w = q.m.transformPoint(x - q.o.displayOriginX + 0.5, y - q.o.displayOriginY + 0.5); total++; if (!devant.some((d) => touche(d.o, d.m, w.x, w.y))) vus++; }
  return vus / total;
};
