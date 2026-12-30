// Les musiques, écrites note par note. « - » prolonge la note, « . » est un silence. Une mesure = 16 pas.
const R = (s, n) => Array(n).fill(s);
const basse = (a, b = a) => `${a} . ${a} . . ${a} . ${a} ${b} . ${a} . . ${a} ${b} .`;
const arp = (...n) => Array.from({ length: 16 }, (_, i) => (i % 2 ? '.' : n[(i / 2) % n.length])).join(' ');
const galop = (a, b) => `${a} . ${a} ${a} ${a} . ${a} ${a} ${b} . ${b} ${b} ${a} . ${a} ${a}`;
const pompe = (a, b) => `${a} . . . . . . . ${b} . . . . . . .`;
const contre = (x, y, z) => `. . . . ${x} . ${z} . . . . . ${y} . ${z} .`;
const tenu = (n) => `${n} ${R('-', 15).join(' ')}`;

export const PARTITIONS = {
  // Étage 1 : cave de collège, sombre et entraînante (la mineur)
  livry: { tempo: 108, balance: 0.1, pistes: [
    { son: 'basse', mesures: [basse('A2', 'E3'), basse('F2', 'C3'), basse('D2', 'A2'), basse('E2', 'B2'), basse('A2', 'E3'), basse('F2', 'C3'), basse('E2', 'G#2'), basse('A2', 'E3'), basse('A2', 'C3'), basse('G2', 'D3'), basse('F2', 'C3'), basse('E2', 'B2'), basse('D2', 'F2'), basse('A2', 'E3'), basse('B2', 'F3'), basse('E2', 'G#2')] },
    { son: 'arpege', mesures: [arp('A3', 'C4', 'E4', 'C4'), arp('A3', 'C4', 'F4', 'C4'), arp('A3', 'D4', 'F4', 'D4'), arp('G#3', 'B3', 'E4', 'B3'), arp('A3', 'C4', 'E4', 'C4'), arp('A3', 'C4', 'F4', 'C4'), arp('G#3', 'B3', 'E4', 'D4'), arp('A3', 'C4', 'E4', 'A4'), arp('A3', 'C4', 'E4', 'C4'), arp('G3', 'B3', 'D4', 'B3'), arp('A3', 'C4', 'F4', 'C4'), arp('G#3', 'B3', 'E4', 'B3'), arp('A3', 'D4', 'F4', 'D4'), arp('A3', 'C4', 'E4', 'C4'), arp('B3', 'D4', 'F4', 'D4'), arp('G#3', 'B3', 'D4', 'E4')] },
    { son: 'chant', mesures: ['A4 - - C5 - - B4 - A4 - E4 - - - . .', 'F4 - - A4 - - C5 - B4 - A4 - - - . .', 'D4 - - F4 - - A4 - G#4 - A4 - B4 - - -', 'G#4 - - - E4 - - - B4 - G#4 - E4 - - -', 'A4 - - C5 - - E5 - D5 - C5 - - - B4 -', 'C5 - - A4 - - F4 - A4 - C5 - - - . .', 'B4 - C5 - B4 - G#4 - E4 - F4 - G#4 - B4 -', 'A4 - - - - - . . . . . . E4 - G#4 -', ...R(R('.', 16).join(' '), 8)] },
    { son: 'clochette', mesures: [...R(R('.', 16).join(' '), 8), 'E5 . . . C5 . . . A5 . . . E5 . . .', 'D5 . . . B4 . . . G5 . . . D5 . . .', 'C5 . . . A4 . . . F5 . . . E5 . D5 .', 'B4 . . . G#4 . . . E5 . . . . . . .', 'F5 . . . D5 . . . A5 . . . F5 . . .', 'E5 . . . C5 . . . A5 . G5 . E5 . . .', 'D5 . . . F5 . . . B5 . . . A5 . . .', 'G#5 . . . E5 . . . B4 . . . G#4 . . .'] },
    { son: 'tambour', mesures: [...R('g . . h c . h . g . g h c . h h', 7), 'g . . h c . h . g . c h c . c c', ...R('g . h . . . h . g . h . . . h h', 8)] } ] },
  // JC : gros bras (mi mineur, rapide)
  boss: { tempo: 146, balance: 0, pistes: [
    { son: 'basse', mesures: [galop('E2', 'G2'), galop('E2', 'A#2'), galop('C2', 'E2'), galop('B1', 'D#2'), galop('E2', 'G2'), galop('G2', 'B2'), galop('A2', 'C3'), galop('B1', 'D#2')] },
    { son: 'arpege', mesures: [arp('E3', 'G3', 'B3', 'G3'), arp('E3', 'G3', 'A#3', 'G3'), arp('E3', 'G3', 'C4', 'G3'), arp('D#3', 'F#3', 'B3', 'A3'), arp('E3', 'G3', 'B3', 'E4'), arp('G3', 'B3', 'D4', 'B3'), arp('A3', 'C4', 'E4', 'C4'), arp('B3', 'D#4', 'F#4', 'A4')] },
    { son: 'chant', mesures: ['E4 - . E4 - . G4 - . . B4 - A#4 - B4 -', '. . E4 - . . G4 - A#4 - - - A4 - G4 -', 'C5 - - B4 - - G4 - E4 - - - . . E4 -', 'F#4 - - A4 - - B4 - D#5 - - - B4 - - -', 'E5 - . E5 - . D5 - B4 - - - G4 - B4 -', 'D5 - - B4 - - G4 - B4 - - - D5 - - -', 'C5 - - E5 - - C5 - A4 - - - C5 - B4 -', 'A4 - F#4 - D#4 - F#4 - B4 - - - . . . .'] },
    { son: 'tambour', mesures: [...R('g . h g c . h g g g h . c . h h', 7), 'g . h g c . h g c . c . c c c c'] } ] },
  // Étage 2 : Paris, un air de guinguette un peu mélancolique (ré mineur)
  paris: { tempo: 112, balance: 0.16, pistes: [
    { son: 'basse', mesures: [pompe('D2', 'A2'), pompe('D2', 'F2'), pompe('G2', 'D3'), pompe('A2', 'E2'), pompe('D2', 'A2'), pompe('A#2', 'F2'), pompe('E2', 'A2'), pompe('D2', 'A2'), pompe('G2', 'D3'), pompe('C3', 'G2'), pompe('F2', 'C3'), pompe('A#2', 'F2'), pompe('E2', 'A#2'), pompe('A2', 'E2'), pompe('D2', 'F2'), pompe('A2', 'C#3')] },
    { son: 'arpege', mesures: [contre('F3', 'A3', 'D4'), contre('F3', 'A3', 'D4'), contre('G3', 'A#3', 'D4'), contre('G3', 'A3', 'C#4'), contre('F3', 'A3', 'D4'), contre('F3', 'A#3', 'D4'), contre('G3', 'A#3', 'C#4'), contre('F3', 'A3', 'D4'), contre('G3', 'A#3', 'D4'), contre('G3', 'C4', 'E4'), contre('A3', 'C4', 'F4'), contre('A#3', 'D4', 'F4'), contre('G3', 'A#3', 'E4'), contre('G3', 'C#4', 'E4'), contre('F3', 'A3', 'D4'), contre('G3', 'A3', 'C#4')] },
    { son: 'chant', mesures: ['A4 - - F4 - - E4 - D4 - - - . . E4 -', 'F4 - - A4 - - D5 - C5 - A4 - - - . .', 'A#4 - - G4 - - A#4 - D5 - - - C5 - A#4 -', 'A4 - - C#5 - - E5 - A4 - - - - - . .', 'A4 - - F4 - - E4 - D4 - - - F4 - A4 -', 'D5 - - F5 - - E5 - D5 - A#4 - - - . .', 'C#5 - D5 - E5 - - - G4 - - - A4 - A#4 -', 'A4 - - - F4 - E4 - D4 - - - - - . .', ...R(R('.', 16).join(' '), 8)] },
    { son: 'clochette', mesures: [...R(R('.', 16).join(' '), 8), 'D5 . . . A#4 . . . G5 . . . F5 . . .', 'E5 . . . C5 . . . G5 . . . . . . .', 'F5 . . . C5 . . . A5 . . . G5 . . .', 'F5 . . . D5 . . . A#4 . . . . . . .', 'E5 . . . G5 . . . A#5 . . . G5 . . .', 'E5 . . . C#5 . . . A4 . . . . . . .', 'D5 . . . F5 . . . A5 . . . F5 . . .', 'E5 . . . C#5 . . . G4 . . . . . . .'] },
    { son: 'tambour', mesures: [...R('g . . . c . h . g . . . c . . h', 7), 'g . . . c . h . g . c . c . c .', ...R('. . . . h . . . . . . . h . . h', 8)] } ] },
  // Le jury : l'horloge tourne (la mineur)
  jury: { tempo: 132, balance: 0, pistes: [
    { son: 'basse', mesures: [galop('A1', 'E2'), galop('A1', 'C2'), galop('F2', 'C2'), galop('E2', 'G#2'), galop('D2', 'F2'), galop('A1', 'E2'), galop('B1', 'F2'), galop('E2', 'G#2')] },
    { son: 'arpege', mesures: [arp('A3', 'E4', 'C4', 'E4'), arp('A3', 'E4', 'C4', 'A4'), arp('A3', 'F4', 'C4', 'F4'), arp('G#3', 'E4', 'B3', 'E4'), arp('A3', 'F4', 'D4', 'F4'), arp('A3', 'E4', 'C4', 'E4'), arp('B3', 'F4', 'D4', 'G#4'), arp('G#3', 'E4', 'B3', 'D4')] },
    { son: 'chant', mesures: ['A4 . A4 . C5 . A4 . E5 - - - D5 - C5 -', 'A4 . A4 . C5 . E5 . A5 - - - G5 - E5 -', 'F5 - - E5 - - C5 - A4 - - - C5 - F5 -', 'E5 - - - B4 - - - G#4 - B4 - E5 - - -', 'D5 . D5 . F5 . D5 . A5 - - - F5 - D5 -', 'C5 . C5 . E5 . C5 . A5 - - - E5 - C5 -', 'B4 - - D5 - - F5 - G#5 - - - F5 - D5 -', 'E5 - - - G#4 - B4 - E5 - - - . . . .'] },
    { son: 'tambour', mesures: [...R('g . h . c . h . g . h g c . h .', 7), 'g . h . c . h . c . c . c c c c'] } ] },
  // Étage 3 : un dimanche au soleil (fa majeur)
  soleil: { tempo: 118, balance: 0.2, pistes: [
    { son: 'basse', mesures: [pompe('F2', 'C3'), pompe('D2', 'A2'), pompe('A#2', 'F2'), pompe('C3', 'G2'), pompe('F2', 'C3'), pompe('D2', 'A2'), pompe('G2', 'D3'), pompe('C3', 'G2'), pompe('A#2', 'F2'), pompe('C3', 'G2'), pompe('A2', 'E2'), pompe('D2', 'A2'), pompe('G2', 'D3'), pompe('C3', 'G2'), pompe('F2', 'C3'), pompe('C3', 'E2')] },
    { son: 'arpege', mesures: [contre('A3', 'C4', 'F4'), contre('A3', 'D4', 'F4'), contre('A#3', 'D4', 'F4'), contre('G3', 'C4', 'E4'), contre('A3', 'C4', 'F4'), contre('A3', 'D4', 'F4'), contre('A#3', 'D4', 'G4'), contre('A#3', 'C4', 'E4'), contre('A#3', 'D4', 'F4'), contre('G3', 'C4', 'E4'), contre('A3', 'C4', 'E4'), contre('A3', 'D4', 'F4'), contre('A#3', 'D4', 'G4'), contre('A#3', 'C4', 'E4'), contre('A3', 'C4', 'F4'), contre('A#3', 'C4', 'E4')] },
    { son: 'chant', mesures: ['C5 - - A4 - - F4 - A4 - C5 - - - . .', 'D5 - - A4 - - F4 - A4 - - - G4 - F4 -', 'A#4 - - D5 - - F5 - D5 - A#4 - - - . .', 'G4 - C5 - E5 - - - D5 - C5 - - - . .', 'C5 - - A4 - - F4 - A4 - C5 - F5 - - -', 'D5 - - F5 - - A5 - F5 - D5 - - - C5 -', 'A#4 - D5 - G5 - - - F5 - D5 - A#4 - - -', 'C5 - - - E5 - D5 - C5 - - - - - . .', ...R(R('.', 16).join(' '), 8)] },
    { son: 'clochette', mesures: [...R(R('.', 16).join(' '), 8), 'D5 . . . F5 . . . A#5 . . . A5 . G5 .', 'E5 . . . G5 . . . C6 . . . . . . .', 'C5 . . . E5 . . . A5 . . . G5 . E5 .', 'F5 . . . A5 . . . D5 . . . . . . .', 'A#4 . . . D5 . . . G5 . . . F5 . D5 .', 'E5 . . . G5 . . . A#5 . . . G5 . . .', 'A5 . . . F5 . . . C5 . . . F5 . . .', 'G5 . . . E5 . . . C5 . . . . . . .'] },
    { son: 'tambour', mesures: [...R('g . . h c . . h g . g . c . . h', 7), 'g . . h c . . h g . c . c . c .', ...R('. . h . c . . h . . h . c . . h', 8)] } ] },
  // Le RER B : la locomotive s'emballe (do mineur)
  rer: { tempo: 150, balance: 0, pistes: [
    { son: 'basse', mesures: [galop('C2', 'G2'), galop('C2', 'D#2'), galop('G#2', 'D#2'), galop('G2', 'B2'), galop('C2', 'G2'), galop('F2', 'C3'), galop('G2', 'D3'), galop('G2', 'B2')] },
    { son: 'arpege', mesures: [arp('G3', 'C4', 'D#4', 'C4'), arp('G3', 'C4', 'D#4', 'G4'), arp('G#3', 'C4', 'D#4', 'C4'), arp('G3', 'B3', 'D4', 'F4'), arp('G3', 'C4', 'D#4', 'G4'), arp('G#3', 'C4', 'F4', 'C4'), arp('B3', 'D4', 'F4', 'D4'), arp('B3', 'D4', 'G4', 'F4')] },
    { son: 'chant', mesures: ['C5 . C5 . D#5 . C5 . G4 - - - . . G4 -', 'C5 . C5 . D#5 . F5 . G5 - - - F5 - D#5 -', 'G#4 - - C5 - - D#5 - G#5 - - - G5 - D#5 -', 'D5 - - B4 - - G4 - F4 - G4 - B4 - D5 -', 'G5 . G5 . F5 . D#5 . C5 - - - D#5 - C5 -', 'F5 . F5 . G#5 . F5 . C5 - - - G#4 - C5 -', 'B4 - D5 - F5 - - - G#5 - - - G5 - F5 -', 'G5 - - - D5 - - - B4 - - - G4 - - -'] },
    { son: 'tambour', mesures: [...R('g h . h c h . h g h . h c h . h', 7), 'g h . h c h . h c . c h c c c c'] } ] },
  // Étage 4 : Bangkok. Des lames de bois qui trottinent sur cinq notes, comme un xylophone thaï (sol majeur).
  siam: { tempo: 116, balance: 0.12, pistes: [
    { son: 'basse', mesures: [basse('G2', 'D3'), basse('E2', 'B2'), basse('C2', 'G2'), basse('D2', 'A2'), basse('G2', 'D3'), basse('E2', 'B2'), basse('A2', 'E3'), basse('D2', 'A2'), basse('C2', 'G2'), basse('D2', 'A2'), basse('G2', 'D3'), basse('E2', 'B2'), basse('C2', 'E2'), basse('A2', 'E3'), basse('D2', 'F#2'), basse('G2', 'D3')] },
    { son: 'arpege', mesures: [arp('G3', 'B3', 'D4', 'B3'), arp('G3', 'B3', 'E4', 'B3'), arp('G3', 'C4', 'E4', 'C4'), arp('A3', 'D4', 'F#4', 'D4'), arp('G3', 'B3', 'D4', 'G4'), arp('G3', 'B3', 'E4', 'G4'), arp('A3', 'C4', 'E4', 'C4'), arp('F#3', 'A3', 'D4', 'A3'), arp('G3', 'C4', 'E4', 'C4'), arp('A3', 'D4', 'F#4', 'D4'), arp('G3', 'B3', 'D4', 'B3'), arp('G3', 'B3', 'E4', 'B3'), arp('G3', 'C4', 'E4', 'G4'), arp('A3', 'C4', 'E4', 'A4'), arp('A3', 'D4', 'F#4', 'A4'), arp('G3', 'B3', 'D4', 'B3')] },
    { son: 'chant', mesures: ['D5 - B4 - A4 - G4 - A4 - B4 - D5 - - -', 'E5 - D5 - B4 - A4 - B4 - - - G4 - A4 -', 'G4 - A4 - B4 - D5 - E5 - D5 - B4 - A4 -', 'A4 - - - D5 - B4 - A4 - - - . . . .', 'D5 - B4 - D5 - E5 - G5 - E5 - D5 - - -', 'E5 - G5 - E5 - D5 - B4 - - - D5 - B4 -', 'A4 - B4 - A4 - G4 - E4 - G4 - A4 - B4 -', 'D5 - - - A4 - B4 - A4 - - - - - . .', ...R(R('.', 16).join(' '), 8)] },
    { son: 'clochette', mesures: [...R(R('.', 16).join(' '), 8), 'E5 . E5 . G5 . E5 . D5 . D5 . E5 . D5 .', 'D5 . D5 . E5 . D5 . B4 . B4 . A4 . . .', 'G5 . G5 . A5 . G5 . E5 . E5 . D5 . E5 .', 'B4 . D5 . E5 . G5 . E5 . . . D5 . B4 .', 'E5 . G5 . A5 . G5 . E5 . D5 . E5 . G5 .', 'A5 . A5 . G5 . A5 . B5 . A5 . G5 . E5 .', 'D5 . E5 . D5 . B4 . A4 . B4 . D5 . E5 .', 'G5 . . . D5 . . . G4 . . . . . . .'] },
    { son: 'tambour', mesures: [...R('g . h . c . h h g . h h c . h .', 7), 'g . h . c . h h c . c h c . c c', ...R('g . . h c . h . g . h . c . h h', 8)] } ] },
  // Le fleuve et le grand bouddha : des cloches, de l'air, presque rien (ré majeur)
  temple: { tempo: 76, balance: 0, pistes: [
    { son: 'nappe', mesures: [tenu('D4'), tenu('D4'), tenu('B3'), tenu('A3'), tenu('D4'), tenu('F#4'), tenu('E4'), tenu('A3')] }, { son: 'nappe', mesures: [tenu('F#4'), tenu('A4'), tenu('F#4'), tenu('E4'), tenu('A4'), tenu('B4'), tenu('A4'), tenu('E4')] },
    { son: 'bassedouce', mesures: [tenu('D2'), tenu('D2'), tenu('B1'), tenu('A1'), tenu('D2'), tenu('B1'), tenu('E2'), tenu('A1')] },
    { son: 'clochette', mesures: ['D5 . . . F#5 . A5 . . . . . F#5 . . .', 'E5 . . . D5 . . . B4 . . . . . . .', 'D5 . E5 . F#5 . . . B5 . . . A5 . . .', 'E5 . . . . . A4 . . . . . . . . .', 'A5 . . . F#5 . E5 . D5 . . . F#5 . . .', 'B5 . . . A5 . F#5 . D5 . . . . . . .', 'E5 . F#5 . A5 . . . F#5 . E5 . D5 . . .', 'E5 . . . . . . . . . . . . . . .'] } ] },
  // Chinatown et la street food : ça grésille, ça avance (la mineur)
  yaowarat: { tempo: 124, balance: 0.1, pistes: [
    { son: 'basse', mesures: [basse('A2', 'E3'), basse('A2', 'C3'), basse('G2', 'D3'), basse('E2', 'B2'), basse('A2', 'E3'), basse('F2', 'C3'), basse('G2', 'D3'), basse('A2', 'E2')] },
    { son: 'arpege', mesures: [arp('A3', 'C4', 'E4', 'A4'), arp('A3', 'E4', 'C4', 'E4'), arp('G3', 'B3', 'D4', 'G4'), arp('G3', 'B3', 'E4', 'B3'), arp('A3', 'C4', 'E4', 'A4'), arp('A3', 'C4', 'F4', 'C4'), arp('G3', 'B3', 'D4', 'F4'), arp('A3', 'C4', 'E4', 'C4')] },
    { son: 'chant', mesures: ['E5 - . E5 - . D5 - C5 - A4 - - - C5 -', 'D5 - - E5 - - G5 - E5 - - - . . . .', 'D5 - . D5 - . C5 - A4 - G4 - - - A4 -', 'B4 - - - G4 - B4 - E4 - - - . . . .', 'E5 - . E5 - . G5 - A5 - G5 - E5 - D5 -', 'C5 - - A4 - - C5 - F5 - - - E5 - C5 -', 'D5 - E5 - D5 - C5 - A4 - G4 - A4 - B4 -', 'A4 - - - - - E4 - A4 - - - . . . .', ...R(R('.', 16).join(' '), 8)] },
    { son: 'clochette', mesures: [...R(R('.', 16).join(' '), 8), 'A5 . . A5 . . G5 . E5 . . . D5 . E5 .', 'C5 . . E5 . . A5 . . . . . G5 . . .', 'D5 . . D5 . . G5 . E5 . . . D5 . C5 .', 'B4 . . E5 . . G5 . . . . . . . . .', 'A5 . . A5 . . C6 . A5 . . . G5 . E5 .', 'F5 . . A5 . . G5 . F5 . . . E5 . C5 .', 'D5 . E5 . G5 . A5 . G5 . E5 . D5 . B4 .', 'A4 . . . E5 . . . A5 . . . . . . .'] },
    { son: 'tambour', mesures: [...R('g . h h c . h g . g h . c . h h', 7), 'g . h h c . h g c . c h c c . c', ...R('g . h . c . g . g . h g c . h .', 8)] } ] },
  // Le ring : la musique des combats tourne en rond et ne s'arrête jamais (ré)
  sarama: { tempo: 138, balance: 0.06, pistes: [
    { son: 'basse', mesures: [galop('D2', 'D2'), galop('D2', 'A2'), galop('D2', 'D2'), galop('C2', 'A1'), galop('D2', 'D2'), galop('F2', 'D2'), galop('G2', 'A2'), galop('A1', 'D2')] },
    { son: 'chant', mesures: ['D5 - E5 D5 C5 - D5 - A4 - C5 - D5 - - -', 'F5 - E5 D5 E5 - D5 - C5 - A4 - - - C5 -', 'D5 - E5 D5 C5 - D5 - F5 - G5 - F5 - E5 -', 'C5 - D5 C5 A4 - G4 - A4 - - - - - . .', 'A5 - G5 F5 G5 - A5 - F5 - D5 - F5 - G5 -', 'F5 - E5 D5 C5 - D5 - F5 - E5 - D5 - C5 -', 'D5 - F5 D5 G5 - F5 - E5 - D5 - C5 - E5 -', 'D5 - - - A4 - C5 - D5 - - - - - . .'] },
    { son: 'arpege', mesures: R(arp('D3', 'A3', 'D4', 'A3'), 8) },
    { son: 'tambour', mesures: [...R('g h . g c h g . g h g . c h . h', 3), 'g h . g c h g . c h c . c c h h', ...R('g h g g c h g h g h g g c h g h', 3), 'g h c h g h c h c . c . c c c c'] } ] },
  // Le Durian royal : une marche pompeuse qui dérape (do mineur)
  durian: { tempo: 150, balance: 0, pistes: [
    { son: 'basse', mesures: [galop('C2', 'G2'), galop('C2', 'D#2'), galop('G#2', 'D#2'), galop('G2', 'B2'), galop('C2', 'G2'), galop('F2', 'C3'), galop('F#2', 'C3'), galop('G2', 'B1')] },
    { son: 'arpege', mesures: [arp('C4', 'D#4', 'G4', 'D#4'), arp('C4', 'G4', 'D#4', 'G4'), arp('C4', 'D#4', 'G#4', 'D#4'), arp('B3', 'D4', 'G4', 'D4'), arp('C4', 'D#4', 'G4', 'C5'), arp('C4', 'F4', 'G#4', 'F4'), arp('C4', 'F#4', 'A4', 'F#4'), arp('B3', 'D4', 'F4', 'G4')] },
    { son: 'chant', mesures: ['C5 - . C5 C5 - D#5 - G5 - - - F5 - D#5 -', 'D5 - C5 - D5 - D#5 - C5 - - - G4 - - -', 'G#4 - . G#4 G#4 - C5 - D#5 - - - D5 - C5 -', 'B4 - D5 - G5 - F5 - D5 - - - B4 - G4 -', 'G5 - . G5 G5 - G#5 - G5 - F5 - D#5 - F5 -', 'G#5 - . G#5 G5 - F5 - C5 - - - F5 - G#5 -', 'A5 - F#5 - D#5 - C5 - F#5 - - - A5 - - -', 'G5 - - - D5 - F5 - B4 - - - G4 - B4 -'] },
    { son: 'tambour', mesures: [...R('g . h g c . h g g g h . c . h h', 7), 'g . c . g . c . c . c c c c c c'] } ] },
  // Étage 5 : les airs du voyage tournent sur cinq notes, comme les mélodies chinoises.
  // Dans l'avion et pendant les haltes : on est bien, on se promène (do majeur)
  voyage: { tempo: 100, balance: 0.14, pistes: [
    { son: 'basse', mesures: [pompe('C2', 'G2'), pompe('A1', 'E2'), pompe('F2', 'C3'), pompe('G2', 'D3'), pompe('C2', 'G2'), pompe('A1', 'E2'), pompe('F2', 'G2'), pompe('C2', 'G2')] },
    { son: 'arpege', mesures: [contre('G3', 'C4', 'E4'), contre('G3', 'C4', 'E4'), contre('A3', 'C4', 'F4'), contre('G3', 'B3', 'D4'), contre('G3', 'C4', 'E4'), contre('A3', 'C4', 'E4'), contre('A3', 'D4', 'F4'), contre('G3', 'C4', 'E4')] },
    { son: 'clochette', mesures: ['G4 . C5 . D5 . E5 . . . G5 . E5 . . .', 'D5 . C5 . A4 . . . C5 . . . . . . .', 'A4 . C5 . D5 . E5 . . . D5 . C5 . . .', 'D5 . . . G4 . . . D5 . . . E5 . D5 .', 'E5 . G5 . A5 . . . G5 . E5 . D5 . . .', 'C5 . D5 . E5 . . . A4 . . . . . . .', 'A5 . G5 . E5 . D5 . C5 . D5 . E5 . . .', 'C5 . . . . . G4 . C5 . . . . . . .'] },
    { son: 'tambour', mesures: R('g . . h . . h . c . . h . . h .', 8) } ] },
  // Hong Kong et Shenzhen, la nuit : les néons se reflètent par terre (la mineur)
  neon: { tempo: 116, balance: 0.12, pistes: [
    { son: 'basse', mesures: [basse('F2', 'C3'), basse('G2', 'D3'), basse('A2', 'E3'), basse('A2', 'G2'), basse('F2', 'C3'), basse('G2', 'D3'), basse('C3', 'G2'), basse('G2', 'E2')] },
    { son: 'arpege', mesures: [arp('A3', 'C4', 'E4', 'C4'), arp('G3', 'B3', 'D4', 'B3'), arp('A3', 'C4', 'E4', 'G4'), arp('A3', 'C4', 'E4', 'C4'), arp('A3', 'C4', 'F4', 'C4'), arp('B3', 'D4', 'G4', 'D4'), arp('G3', 'C4', 'E4', 'C4'), arp('G3', 'B3', 'D4', 'E4')] },
    { son: 'chant', mesures: ['A4 - - C5 - - D5 - E5 - D5 - C5 - A4 -', 'G4 - - A4 - - C5 - D5 - - - . . E5 -', 'E5 - - D5 - - C5 - A4 - - - C5 - D5 -', 'C5 - A4 - G4 - - - A4 - - - - - . .', 'A4 - - C5 - - D5 - E5 - G5 - E5 - D5 -', 'D5 - - E5 - - D5 - C5 - A4 - - - G4 -', 'G4 - A4 - C5 - - - E5 - D5 - C5 - - -', 'D5 - - - B4 - - - G4 - - - . . . .', ...R(R('.', 16).join(' '), 8)] },
    { son: 'clochette', mesures: [...R(R('.', 16).join(' '), 8), 'C6 . . . A5 . . . E5 . . . G5 . A5 .', 'D5 . . . G5 . . . A5 . . . . . . .', 'E5 . G5 . A5 . . . C6 . . . A5 . G5 .', 'E5 . . . D5 . . . E5 . . . . . . .', 'A5 . . . G5 . . . E5 . . . D5 . C5 .', 'D5 . . . E5 . . . G5 . . . . . . .', 'E5 . G5 . A5 . . . G5 . E5 . D5 . . .', 'D5 . . . B4 . . . G4 . . . . . . .'] },
    { son: 'tambour', mesures: [...R('g . h h c . h . g g . h c . h .', 7), 'g . h h c . h g . g c . c . c c', ...R('g . . h c . h . . g . h c . h h', 8)] } ] },
  // Guilin : la rivière et la brume (sol majeur)
  guilin: { tempo: 88, balance: 0.08, pistes: [
    { son: 'nappe', mesures: [tenu('B3'), tenu('B3'), tenu('C4'), tenu('A3'), tenu('B3'), tenu('G3'), tenu('C4'), tenu('B3')] }, { son: 'nappe', mesures: [tenu('D4'), tenu('E4'), tenu('E4'), tenu('D4'), tenu('D4'), tenu('E4'), tenu('E4'), tenu('D4')] },
    { son: 'bassedouce', mesures: [tenu('G2'), tenu('E2'), tenu('C3'), tenu('D3'), tenu('G2'), tenu('E2'), tenu('C3'), tenu('G2')] },
    { son: 'arpege', mesures: [arp('G3', 'B3', 'D4', 'G4'), arp('G3', 'B3', 'E4', 'B3'), arp('G3', 'C4', 'E4', 'G4'), arp('F#3', 'A3', 'D4', 'A3'), arp('G3', 'B3', 'D4', 'G4'), arp('G3', 'B3', 'E4', 'G4'), arp('A3', 'C4', 'E4', 'C4'), arp('G3', 'B3', 'D4', 'B3')] },
    { son: 'clochette', mesures: ['D5 . E5 . G5 . . . E5 . D5 . B4 . . .', 'G4 . B4 . D5 . E5 . . . . . D5 . B4 .', 'E5 . D5 . B4 . A4 . G4 . . . A4 . B4 .', 'A4 . . . D5 . . . A4 . . . . . . .', 'D5 . E5 . G5 . A5 . B5 . . . A5 . G5 .', 'E5 . . . G5 . E5 . D5 . B4 . . . . .', 'G4 . A4 . B4 . D5 . E5 . D5 . B4 . A4 .', 'G4 . . . D4 . . . G4 . . . . . . .'] },
    { son: 'tambour', mesures: R('g . . h . . h . c . . h . g h .', 8) } ] },
  // Chongqing : des escaliers, de la vapeur, du piment (ré mineur)
  chongqing: { tempo: 126, balance: 0.06, pistes: [
    { son: 'basse', mesures: [basse('D2', 'A2'), basse('D2', 'F2'), basse('C2', 'G2'), basse('A1', 'E2'), basse('D2', 'A2'), basse('F2', 'C3'), basse('G2', 'D3'), basse('A2', 'C#3')] },
    { son: 'arpege', mesures: [arp('A3', 'D4', 'F4', 'D4'), arp('A3', 'D4', 'F4', 'A4'), arp('G3', 'C4', 'E4', 'C4'), arp('G3', 'A3', 'C4', 'E4'), arp('A3', 'D4', 'F4', 'D4'), arp('A3', 'C4', 'F4', 'C4'), arp('A#3', 'D4', 'G4', 'D4'), arp('A3', 'C#4', 'E4', 'G4')] },
    { son: 'chant', mesures: ['D5 - . D5 - . F5 - D5 - C5 - A4 - - -', 'C5 - - D5 - - A4 - G4 - A4 - - - . .', 'G4 - - A4 - - C5 - D5 - C5 - A4 - G4 -', 'A4 - - - - - C5 - A4 - - - . . . .', 'D5 - . D5 - . F5 - G5 - F5 - D5 - - -', 'C5 - - F5 - - A5 - G5 - F5 - - - D5 -', 'G5 - F5 - D5 - F5 - D5 - C5 - A4 - C5 -', 'C#5 - - - E5 - - - A4 - - - - - . .', ...R(R('.', 16).join(' '), 8)] },
    { son: 'clochette', mesures: [...R(R('.', 16).join(' '), 8), 'D5 . F5 . A5 . . . G5 . F5 . D5 . . .', 'F5 . . . D5 . C5 . A4 . . . . . . .', 'C5 . D5 . G5 . . . F5 . D5 . C5 . . .', 'A4 . . . C5 . . . E5 . . . . . . .', 'D5 . F5 . A5 . . . C6 . A5 . G5 . . .', 'F5 . . . A5 . G5 . F5 . . . D5 . . .', 'G5 . A5 . G5 . F5 . D5 . F5 . D5 . C5 .', 'E5 . . . C#5 . . . A4 . . . . . . .'] },
    { son: 'tambour', mesures: [...R('g . h g c . h . g . g h c . h h', 7), 'g . h g c . h g c . c . c c c c', ...R('g . . h c . g . g . . h c . h .', 8)] } ] },
  // Le Poulet : la crête en feu (mi mineur, très rapide)
  poulet: { tempo: 156, balance: 0, pistes: [
    { son: 'basse', mesures: [galop('E2', 'G2'), galop('E2', 'A2'), galop('G2', 'D2'), galop('B1', 'D#2'), galop('E2', 'G2'), galop('A2', 'E2'), galop('G2', 'A#2'), galop('B1', 'D#2')] },
    { son: 'arpege', mesures: [arp('E3', 'G3', 'B3', 'E4'), arp('E3', 'A3', 'C4', 'E4'), arp('G3', 'B3', 'D4', 'G4'), arp('F#3', 'B3', 'D#4', 'B3'), arp('E3', 'G3', 'B3', 'G4'), arp('A3', 'C4', 'E4', 'A4'), arp('G3', 'A#3', 'C#4', 'E4'), arp('F#3', 'B3', 'D#4', 'F#4')] },
    { son: 'chant', mesures: ['E5 . E5 . G5 . E5 . D5 - B4 - - - D5 -', 'E5 . E5 . G5 . A5 . A#5 - A5 - G5 - E5 -', 'D5 - - G5 - - B5 - A5 - G5 - E5 - D5 -', 'B4 - - D#5 - - F#5 - B5 - - - . . . .', 'G5 . G5 . B5 . G5 . A5 - E5 - - - G5 -', 'A5 . A5 . B5 . A5 . G5 - E5 - D5 - E5 -', 'B5 - A#5 - A5 - G5 - E5 - G5 - A5 - A#5 -', 'B5 - - - F#5 - - - D#5 - - - B4 - D#5 -'] },
    { son: 'tambour', mesures: [...R('g h g h c h . g g h g h c h c h', 7), 'g h c h g h c h c . c . c c c c'] } ] },
  // Étage 6 : le village dans la boule à neige, au son des grelots (ré majeur)
  noel: { tempo: 124, balance: 0.14, pistes: [
    { son: 'basse', mesures: [pompe('D2', 'A2'), pompe('B1', 'F#2'), pompe('G2', 'D3'), pompe('A2', 'E2'), pompe('D2', 'A2'), pompe('G2', 'D3'), pompe('A2', 'C#3'), pompe('D2', 'A2')] },
    { son: 'arpege', mesures: [contre('F#3', 'A3', 'D4'), contre('F#3', 'B3', 'D4'), contre('G3', 'B3', 'D4'), contre('G3', 'A3', 'C#4'), contre('F#3', 'A3', 'D4'), contre('G3', 'B3', 'E4'), contre('G3', 'C#4', 'E4'), contre('F#3', 'A3', 'D4')] },
    { son: 'clochette', mesures: ['F#5 . F#5 G5 A5 . . . D5 . E5 . F#5 . . .', 'D5 . D5 E5 F#5 . . . B4 . . . . . . .', 'G5 . G5 A5 B5 . . . G5 . F#5 . E5 . . .', 'E5 . F#5 . E5 . C#5 . A4 . . . . . . .', 'F#5 . F#5 G5 A5 . . . D6 . . . A5 . . .', 'B5 . A5 . G5 . F#5 . E5 . G5 . B5 . . .', 'A5 . G5 . E5 . C#5 . E5 . F#5 . G5 . . .', 'F#5 . E5 . D5 . . . D5 . . . . . . .'] },
    { son: 'tambour', mesures: [...R('g . s . c . s . g . s . c . s s', 7), 'g . s . c . s . c . s . c c s s'] } ] },
  // La forêt, le lac et le château des sorciers : une boîte à musique sous les étoiles (la mineur)
  feerie: { tempo: 94, balance: 0.08, pistes: [
    { son: 'nappe', mesures: [tenu('A3'), tenu('A3'), tenu('G3'), tenu('G3'), tenu('A3'), tenu('A3'), tenu('G#3'), tenu('A3')] },
    { son: 'bassedouce', mesures: [tenu('A2'), tenu('F2'), tenu('C3'), tenu('G2'), tenu('A2'), tenu('D2'), tenu('E2'), tenu('A2')] },
    { son: 'arpege', mesures: [arp('A3', 'E4', 'C4', 'E4'), arp('A3', 'F4', 'C4', 'F4'), arp('G3', 'E4', 'C4', 'E4'), arp('G3', 'D4', 'B3', 'D4'), arp('A3', 'E4', 'C4', 'A4'), arp('A3', 'F4', 'D4', 'F4'), arp('G#3', 'E4', 'B3', 'E4'), arp('A3', 'E4', 'C4', 'E4')] },
    { son: 'clochette', mesures: ['E5 . . . A5 . . . G5 . E5 . C5 . . .', 'F5 . . . A5 . . . C6 . . . A5 . . .', 'G5 . . . E5 . . . C5 . D5 . E5 . . .', 'D5 . . . B4 . . . . . . . . . . .', 'C5 . . . E5 . . . A5 . . . B5 . C6 .', 'A5 . . . F5 . . . D5 . E5 . F5 . . .', 'E5 . . . G#5 . . . B5 . . . G#5 . . .', 'A5 . . . . . . . . . . . . . . .'] },
    { son: 'tambour', mesures: R('g . . . s . . . c . . . s . . .', 8) } ] },
  // Le Grand Paquet : le traîneau s'emballe (ré mineur)
  paquet: { tempo: 150, balance: 0, pistes: [
    { son: 'basse', mesures: [galop('D2', 'A2'), galop('D2', 'F2'), galop('A#1', 'F2'), galop('A1', 'E2'), galop('G2', 'D3'), galop('F2', 'C3'), galop('A1', 'C#2'), galop('A1', 'E2')] },
    { son: 'arpege', mesures: [arp('A3', 'D4', 'F4', 'D4'), arp('A3', 'D4', 'F4', 'A4'), arp('A#3', 'D4', 'F4', 'D4'), arp('A3', 'C#4', 'E4', 'C#4'), arp('A#3', 'D4', 'G4', 'D4'), arp('A3', 'C4', 'F4', 'C4'), arp('A3', 'C#4', 'E4', 'G4'), arp('A3', 'C#4', 'E4', 'C#4')] },
    { son: 'chant', mesures: ['D5 . D5 . F5 . D5 . A5 - - - G5 - F5 -', 'D5 . D5 . F5 . A5 . D6 - - - C6 - A5 -', 'A#5 - - A5 - - F5 - D5 - - - F5 - A5 -', 'C#5 - - - E5 - - - G5 - E5 - C#5 - - -', 'G5 . G5 . A#5 . G5 . D5 - - - A#4 - D5 -', 'A5 . A5 . C6 . A5 . F5 - - - C5 - F5 -', 'E5 - G5 - A5 - - - C#6 - - - A5 - G5 -', 'A5 - - - E5 - C#5 - A4 - - - . . . .'] },
    { son: 'tambour', mesures: [...R('g s h s c s h s g s g s c s h s', 7), 'g s h s c s h s c . c s c c c c'] } ] },
  // Moments tendres (do majeur, boîte à musique)
  tendre: { tempo: 74, balance: 0, pistes: [
    { son: 'nappe', mesures: [tenu('C4'), tenu('B3'), tenu('A3'), tenu('A3'), tenu('G3'), tenu('A3'), tenu('A3'), tenu('B3')] }, { son: 'nappe', mesures: [tenu('E4'), tenu('D4'), tenu('C4'), tenu('C4'), tenu('E4'), tenu('C4'), tenu('D4'), tenu('F4')] },
    { son: 'bassedouce', mesures: [tenu('C3'), tenu('G2'), tenu('A2'), tenu('F2'), tenu('C3'), tenu('F2'), tenu('D2'), tenu('G2')] },
    { son: 'clochette', mesures: ['G4 . C5 . E5 . . . D5 . C5 . . . . .', 'B4 . D5 . G5 . . . F5 . E5 . D5 . . .', 'C5 . E5 . A5 . . . G5 . E5 . . . . .', 'F5 . E5 . C5 . . . A4 . . . C5 . D5 .', 'E5 . . . G5 . C6 . . . B5 . G5 . . .', 'A5 . G5 . F5 . . . C5 . F5 . A5 . . .', 'G5 . F5 . D5 . . . A4 . D5 . F5 . . .', 'E5 . D5 . B4 . . . G4 . . . . . . .'] } ] },
};
