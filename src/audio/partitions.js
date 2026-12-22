// Les musiques, écrites note par note. « - » prolonge la note, « . » est un silence. Une mesure = 16 pas.
const R = (s, n) => Array(n).fill(s);
const basse = (a, b = a) => `${a} . ${a} . . ${a} . ${a} ${b} . ${a} . . ${a} ${b} .`;
const arp = (...n) => Array.from({ length: 16 }, (_, i) => (i % 2 ? '.' : n[(i / 2) % n.length])).join(' ');
const galop = (a, b) => `${a} . ${a} ${a} ${a} . ${a} ${a} ${b} . ${b} ${b} ${a} . ${a} ${a}`;
const tenu = (n) => `${n} ${R('-', 15).join(' ')}`;

export const PARTITIONS = {
  // Étage 1 : cave de collège, sombre et entraînante (la mineur)
  livry: { tempo: 108, balance: 0.1, pistes: [
    { son: 'basse', mesures: [basse('A2', 'E3'), basse('F2', 'C3'), basse('D2', 'A2'), basse('E2', 'B2'), basse('A2', 'E3'), basse('F2', 'C3'), basse('E2', 'G#2'), basse('A2', 'E3'), basse('A2', 'C3'), basse('G2', 'D3'), basse('F2', 'C3'), basse('E2', 'B2'), basse('D2', 'F2'), basse('A2', 'E3'), basse('B2', 'F3'), basse('E2', 'G#2')] },
    { son: 'arpege', mesures: [arp('A3', 'C4', 'E4', 'C4'), arp('A3', 'C4', 'F4', 'C4'), arp('A3', 'D4', 'F4', 'D4'), arp('G#3', 'B3', 'E4', 'B3'), arp('A3', 'C4', 'E4', 'C4'), arp('A3', 'C4', 'F4', 'C4'), arp('G#3', 'B3', 'E4', 'D4'), arp('A3', 'C4', 'E4', 'A4'), arp('A3', 'C4', 'E4', 'C4'), arp('G3', 'B3', 'D4', 'B3'), arp('A3', 'C4', 'F4', 'C4'), arp('G#3', 'B3', 'E4', 'B3'), arp('A3', 'D4', 'F4', 'D4'), arp('A3', 'C4', 'E4', 'C4'), arp('B3', 'D4', 'F4', 'D4'), arp('G#3', 'B3', 'D4', 'E4')] },
    { son: 'chant', mesures: ['A4 - - C5 - - B4 - A4 - E4 - - - . .', 'F4 - - A4 - - C5 - B4 - A4 - - - . .', 'D4 - - F4 - - A4 - G#4 - A4 - B4 - - -', 'G#4 - - - E4 - - - B4 - G#4 - E4 - - -', 'A4 - - C5 - - E5 - D5 - C5 - - - B4 -', 'C5 - - A4 - - F4 - A4 - C5 - - - . .', 'B4 - C5 - B4 - G#4 - E4 - F4 - G#4 - B4 -', 'A4 - - - - - . . . . . . E4 - G#4 -', ...R(R('.', 16).join(' '), 8)] },
    { son: 'clochette', mesures: [...R(R('.', 16).join(' '), 8), 'E5 . . . C5 . . . A5 . . . E5 . . .', 'D5 . . . B4 . . . G5 . . . D5 . . .', 'C5 . . . A4 . . . F5 . . . E5 . D5 .', 'B4 . . . G#4 . . . E5 . . . . . . .', 'F5 . . . D5 . . . A5 . . . F5 . . .', 'E5 . . . C5 . . . A5 . G5 . E5 . . .', 'D5 . . . F5 . . . B5 . . . A5 . . .', 'G#5 . . . E5 . . . B4 . . . G#4 . . .'] },
    { son: 'tambour', mesures: [...R('g . . h c . h . g . g h c . h h', 7), 'g . . h c . h . g . c h c . c c', ...R('g . h . . . h . g . h . . . h h', 8)] } ] },
  // JC : gymnase, gros bras (mi mineur, rapide)
  boss: { tempo: 146, balance: 0, pistes: [
    { son: 'basse', mesures: [galop('E2', 'G2'), galop('E2', 'A#2'), galop('C2', 'E2'), galop('B1', 'D#2'), galop('E2', 'G2'), galop('G2', 'B2'), galop('A2', 'C3'), galop('B1', 'D#2')] },
    { son: 'arpege', mesures: [arp('E3', 'G3', 'B3', 'G3'), arp('E3', 'G3', 'A#3', 'G3'), arp('E3', 'G3', 'C4', 'G3'), arp('D#3', 'F#3', 'B3', 'A3'), arp('E3', 'G3', 'B3', 'E4'), arp('G3', 'B3', 'D4', 'B3'), arp('A3', 'C4', 'E4', 'C4'), arp('B3', 'D#4', 'F#4', 'A4')] },
    { son: 'chant', mesures: ['E4 - . E4 - . G4 - . . B4 - A#4 - B4 -', '. . E4 - . . G4 - A#4 - - - A4 - G4 -', 'C5 - - B4 - - G4 - E4 - - - . . E4 -', 'F#4 - - A4 - - B4 - D#5 - - - B4 - - -', 'E5 - . E5 - . D5 - B4 - - - G4 - B4 -', 'D5 - - B4 - - G4 - B4 - - - D5 - - -', 'C5 - - E5 - - C5 - A4 - - - C5 - B4 -', 'A4 - F#4 - D#4 - F#4 - B4 - - - . . . .'] },
    { son: 'tambour', mesures: [...R('g . h g c . h g g g h . c . h h', 7), 'g . h g c . h g c . c . c c c c'] } ] },
  // Moments tendres (do majeur, boîte à musique)
  tendre: { tempo: 74, balance: 0, pistes: [
    { son: 'nappe', mesures: [tenu('C4'), tenu('B3'), tenu('A3'), tenu('A3'), tenu('G3'), tenu('A3'), tenu('A3'), tenu('B3')] }, { son: 'nappe', mesures: [tenu('E4'), tenu('D4'), tenu('C4'), tenu('C4'), tenu('E4'), tenu('C4'), tenu('D4'), tenu('F4')] },
    { son: 'bassedouce', mesures: [tenu('C3'), tenu('G2'), tenu('A2'), tenu('F2'), tenu('C3'), tenu('F2'), tenu('D2'), tenu('G2')] },
    { son: 'clochette', mesures: ['G4 . C5 . E5 . . . D5 . C5 . . . . .', 'B4 . D5 . G5 . . . F5 . E5 . D5 . . .', 'C5 . E5 . A5 . . . G5 . E5 . . . . .', 'F5 . E5 . C5 . . . A4 . . . C5 . D5 .', 'E5 . . . G5 . C6 . . . B5 . G5 . . .', 'A5 . G5 . F5 . . . C5 . F5 . A5 . . .', 'G5 . F5 . D5 . . . A4 . D5 . F5 . . .', 'E5 . D5 . B4 . . . G4 . . . . . . .'] } ] },
};
