// What the kitchen printer prints. Black, and red for a late one, the way two-colour kitchen printers do.
import { W } from './slip.js';
const PX = 640, U = PX / 48;                      // 48 columns, like an 80 mm printer
export const ORDERS = [
  { no: 1453, how: 'TABLE 6', at: '6:31 PM', items: [['1', 'Steamed sea bass'], ['2', 'Jasmine rice'], ['1', 'Garlic greens']] },
  { no: 1454, how: 'PICKUP', at: '6:33 PM', items: [['2', 'Dan dan noodles', 'No peanuts'], ['1', 'Cucumber salad'], ['1', 'Iced tea']] },
  { no: 1455, how: 'DELIVERY', at: '6:34 PM', items: [['1', 'Kung pao chicken', 'Extra spicy'], ['1', 'Fried rice'], ['4', 'Spring rolls'], ['2', 'Iced tea']] },
  { no: 1456, how: 'DELIVERY', at: '6:12 PM', late: 18, items: [['2', 'Mapo tofu', 'Mild'], ['1', 'Beef noodle soup'], ['3', 'Jasmine rice']] },
  { no: 1457, how: 'TABLE 2', at: '6:36 PM', items: [['1', 'Hot and sour soup'], ['1', 'Pork dumplings'], ['2', 'Jasmine rice']] },
  { no: 1458, how: 'DELIVERY', at: '6:37 PM', items: [['1', 'Salt pepper shrimp'], ['1', 'Egg drop soup', 'No scallion'], ['2', 'Jasmine rice']] },
  { no: 1459, how: 'PICKUP', at: '6:39 PM', items: [['3', 'Scallion pancake'], ['1', 'Braised eggplant'], ['1', 'Jasmine rice']] },
  { no: 1460, how: 'TABLE 9', at: '6:40 PM', items: [['1', 'Dry pot chicken', 'Less oil'], ['2', 'Jasmine rice'], ['1', 'Lotus root'], ['2', 'Plum juice']] },
];
const INK = '#23262c', RED = '#d5332a';
function lay(c, o) {                                // draws if c, always returns the height in px
  let y = 120; const L = U * 3.4, R = PX - L;
  const f = (s, w = 500) => { if (c) c.font = `${w} ${s}px "Slip Mono", ui-monospace, monospace`; };
  const T = (s, x, yy, al = 'left', col = INK) => { if (c) { c.textAlign = al; c.fillStyle = col; c.fillText(s, x, yy); } };
  const rule = () => { if (c) { c.fillStyle = INK; for (let x = L; x < R - 6; x += U * 1.05) c.fillRect(x, y, U * 0.62, 4); } };
  y += 34; f(36, 600); T(o.how, L, y); f(36); T(o.at, R, y, 'right');
  y += 126; f(132, 600); T('#' + o.no, L - 6, y, 'left', o.late ? RED : INK);
  if (o.late) { y += 34; if (c) { c.fillStyle = RED; c.fillRect(L, y, R - L, 80); } f(50, 600); T('LATE', L + 20, y + 57, 'left', '#fffdf9'); T(o.late + ' MIN', R - 20, y + 57, 'right', '#fffdf9'); y += 80; }
  y += 46; rule(); y += 22;
  for (const [n, a, note] of o.items) { y += 72; f(45, 600); T(n, L, y); T(a, L + 60, y); if (note) { y += 56; f(39, 600); T(note, L + 60, y, 'left', RED); } }
  y += 46; rule(); y += 64; f(34); T('GUEST CHECK', L, y); T(String(o.items.reduce((n, i) => n + +i[0], 0)) + ' ITEMS', R, y, 'right'); return y + 170;
}
export const lengthOf = (o) => lay(null, o) / PX * W;
let fibre;
export function print(o) {
  const h = Math.round(lay(null, o)), c = document.createElement('canvas'); c.width = PX; c.height = h; const g = c.getContext('2d');
  lay(g, o);
  // the print head: rows of heated dots, a few of them tired
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.13)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, PX, 1);
  let s = o.no; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(0,0,0,${0.04 + r() * 0.05})`; g.fillRect(r() * PX, 0, 2, h); }
  g.globalCompositeOperation = 'destination-over';
  const b = g.createLinearGradient(0, 0, PX, 0); b.addColorStop(0, '#f4f2ed'); b.addColorStop(0.04, '#fdfcf9'); b.addColorStop(0.96, '#fdfcf9'); b.addColorStop(1, '#f4f2ed'); g.fillStyle = b; g.fillRect(0, 0, PX, h);
  // torn against the cutter: fine teeth
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; const N = 40, w = PX / N;
  g.beginPath(); g.moveTo(0, h); for (let i = 0; i < N; i++) { g.lineTo(i * w, h - 2); g.lineTo((i + 0.5) * w, h - 11 - r() * 2); } g.lineTo(PX, h - 2); g.lineTo(PX, h); g.fill();
  return c;
}
export function paperGrain() {
  if (fibre) return fibre; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 2600; i++) { const v = r() > 0.5 ? 150 : 106, x = r() * 256, y = r() * 256, a = r() * 6.3, l = 3 + r() * 9; g.strokeStyle = `rgba(${v},${v},${v},.35)`; g.lineWidth = 0.7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  return fibre = c;
}
