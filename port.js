/* расчёт: восточный год, час, признаки «иностранца» */
function eastYear(date) {
  const [y, m, d] = date.split('-').map(Number); let r = y;
  try { const p = new Intl.DateTimeFormat('en-u-ca-chinese', {timeZone:'UTC', year:'numeric', month:'numeric', day:'numeric'}).formatToParts(Date.UTC(y, m-1, d, 12)).find(x => x.type === 'relatedYear'); if (!p) throw 0; r = +p.value; } catch { if (m === 1 || (m === 2 && d < 5)) r--; }
  return {year:r, early:r < y, an:((r-4)%12+12)%12, el:((r-4)%10+10)%10 >> 1};
}
const eastHour = time => Math.floor((+time.split(':')[0]+1)%24/2);
/* признаки: [код, вес] */
function foreignSigns(c) {
  const P = c.pts, out = [], link = (a, b) => a !== b && c.asp.some(x => (x.a === a && x.b === b) || (x.a === b && x.b === a)), add = (k, w, ok) => { if (ok) out.push([k, w]); };
  if (c.known) {
    const s7 = Math.floor(c.cusps[6]/30), r7 = RULER[s7], r9 = RULER[Math.floor(c.cusps[8]/30)];
    add('r79', 3, P[r7].house === 9); add('r97', 3, P[r9].house === 7 && r9 !== r7); add('rr', 2, link(r7, r9)); add('r712', 1, P[r7].house === 12);
    add('v9', 2, P.venus.house === 9); add('j7', 2, P.jupiter.house === 7); add('u7', 1, P.uranus.house === 7); add('n7', 1, P.node.house === 7);
    add('ds', 2, s7 === 8); add('da', 1, s7 === 10); add('dp', 1, s7 === 11);
  }
  add('vs', 2, P.venus.sign === 8); add('va', 1, P.venus.sign === 10); add('vj', 1, link('venus', 'jupiter')); add('vu', 1, link('venus', 'uranus'));
  return out;
}
const foreignLevel = f => { const s = f.reduce((a, x) => a+x[1], 0); return s >= 5 ? 3 : s >= 3 ? 2 : s ? 1 : 0; };
