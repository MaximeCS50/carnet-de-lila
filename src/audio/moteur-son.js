// Le contexte audio, réveillé au premier toucher (obligatoire sur iPhone).
import { partie } from '../moteur/sauvegarde.js';
export const au = { c: null, sortie: null, musique: null, bruits: null };
export function reveille() {
  if (!au.c) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* anciens iPhone */ }
    const c = au.c = new C(), comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; au.sortie = c.createGain(); au.sortie.gain.value = partie.muet ? 0 : 0.85; au.sortie.connect(comp); comp.connect(c.destination);
    au.musique = c.createGain(); au.musique.gain.value = 0.5; au.musique.connect(au.sortie); au.bruits = c.createGain(); au.bruits.gain.value = 0.75; au.bruits.connect(au.sortie);
    const n = c.sampleRate, b = au.blanc = c.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const onde = (r) => { const k = 24, re = new Float32Array(k), im = new Float32Array(k); for (let i = 1; i < k; i++) im[i] = (2 / (i * Math.PI)) * Math.sin(Math.PI * i * r); return c.createPeriodicWave(re, im); }; au.quart = onde(0.25); au.huit = onde(0.125);
  }
  if (au.c.state !== 'running') au.c.resume();
}
document.addEventListener('visibilitychange', () => { if (!au.c) return; if (document.hidden) au.c.suspend(); else au.c.resume(); });
export function muet(oui) { partie.muet = oui; if (au.c) au.sortie.gain.setTargetAtTime(oui ? 0 : 0.85, au.c.currentTime, 0.03); }
// Une note simple. o : { f, f2 (glissement), t (début), d (durée), v (volume), onde, sortie, attaque, filtre }
export function note(o) {
  const { c } = au, t = c.currentTime + (o.t || 0), s = c.createOscillator(), g = c.createGain(); if (o.onde === 'quart' || o.onde === 'huit') s.setPeriodicWave(au[o.onde]); else s.type = o.onde || 'square';
  s.frequency.setValueAtTime(o.f, t); if (o.f2) s.frequency.exponentialRampToValueAtTime(o.f2, t + o.d); const v = o.v ?? 0.2, a = o.attaque ?? 0.004; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); if (o.tenu) g.gain.setValueAtTime(v * 0.8, t + Math.max(a, o.d - 0.06)); g.gain.exponentialRampToValueAtTime(0.0001, t + o.d);
  if (o.vibre) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5.5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(o.f * 0.008, t + Math.min(0.3, o.d)); l.connect(lg); lg.connect(s.frequency); l.start(t); l.stop(t + o.d); }
  let n = s; if (o.filtre) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(o.filtre, t); if (o.filtre2) f.frequency.exponentialRampToValueAtTime(o.filtre2, t + o.d); f.Q.value = o.q || 1; s.connect(f); n = f; } n.connect(g); g.connect(o.sortie || au.bruits); s.start(t); s.stop(t + o.d + 0.02);
}
export function souffle(o) { const { c } = au, t = c.currentTime + (o.t || 0), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = au.blanc; s.loop = true; f.type = o.type || 'bandpass'; f.frequency.setValueAtTime(o.f, t); if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + o.d); f.Q.value = o.q ?? 1; g.gain.setValueAtTime(o.v ?? 0.2, t); g.gain.exponentialRampToValueAtTime(0.0001, t + o.d); s.connect(f); f.connect(g); g.connect(o.sortie || au.bruits); s.start(t, Math.random() * 0.5); s.stop(t + o.d + 0.02); }
