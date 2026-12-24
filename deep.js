/* расчёт подробного слоя. Признаки: планета@знак (0 — Овен), планета#дом, планета*планета (:h напряжённо, :s гармонично) */
const TRAIT_RULES = `sun@9 sun@5 moon@9 asc@9 saturn#6 saturn#10 saturn#1 sun*saturn:h mars*saturn mars@9 mars@5 sun#6 moon#6
moon@5 mercury@5 sun@5 mercury*saturn:h moon*saturn:h sun*saturn:h saturn#1 chiron#1 asc@5
moon@9 moon@10 venus@9 venus@5 venus@10 venus*saturn moon*saturn asc@9 saturn#7
sun@0 mars@0 asc@0 moon@0 mars@2 mars#1 sun*mars sun@8 mercury@0
sun@1 mars@1 mars@9 sun@7 mars@7 mars*saturn:s sun*saturn:s moon@1 asc@1
moon@2 sun@2 asc@2 mercury@2 mercury*uranus moon*mercury mars*mercury mercury#3 moon#3
sun@11 moon@11 asc@11 moon*neptune sun*neptune:h moon#12 sun#12 moon@3
venus@11 venus*neptune moon@3 moon@11 venus#12 neptune#7 chiron#7 sun*neptune
sun@7 moon@7 asc@7 sun*pluto:h moon*pluto:h pluto#1 pluto#8 saturn#8 mars*pluto:h
venus@7 venus*pluto venus#8 mars@7 moon@7 pluto#7 mars*pluto
sun@6 moon@6 venus@6 asc@6 mars@6 sun#7 moon#7 venus#7
sun@10 moon@10 asc@10 sun*uranus moon*uranus venus*uranus uranus#7 uranus#1 venus@8 sun@8
sun@4 moon@4 asc@4 venus@4 sun#1 sun#10 sun#5 sun*jupiter
mars@6 mars@11 mars@3 mars#12 mars*neptune:h mars*saturn:h mars@1 venus@6
mars@0 mars*uranus:h mars*pluto:h moon*mars:h moon@0 mars#1 sun*mars:h mars@4
sun@8 moon@8 asc@8 jupiter#1 sun*jupiter moon*jupiter mercury*jupiter mars*jupiter venus*jupiter:h
mercury@9 mercury@7 mercury*saturn:s mercury*pluto mars@9 saturn#3 pluto#3 mercury#8
mercury@0 mercury*mars mercury*uranus:h mars#3 mercury@7 mercury@8 mars@2
sun@3 moon@3 asc@3 sun#4 moon#4 venus@3 venus#4 moon@1
venus@1 venus@6 venus#2 sun@1 moon@1 asc@1 venus#1 venus@4
venus@8 venus@4 jupiter#2 venus*jupiter neptune#2 jupiter#8 mars#2
saturn#2 moon#2 moon@1 saturn#8 venus*saturn:h pluto#2 sun@1
sun#12 moon#12 mercury#12 sun#8 moon#8 asc@7 mercury@7 moon@9 venus#12
saturn*mc saturn*asc saturn#10 sun*saturn:h saturn#5 saturn#1 sun@9
mercury@8 jupiter#9 jupiter#3 mercury*jupiter sun#9 mercury#9 sun@8
sun@11 mercury@11 mercury*neptune venus*neptune neptune#5 neptune#3 moon#5 neptune*asc
sun@2 asc@2 sun#11 moon#11 venus#11 venus@2 mercury#11 venus@10 jupiter#11
moon@10 saturn#11 saturn#7 moon*uranus:h moon*saturn:h asc@10 uranus#11
sun@6 mercury@6 mercury@5 mercury*neptune:h mars@6 asc@6 mars@11 mercury*saturn:h
chiron#6 chiron#1 chiron*sun chiron*moon moon#6 pluto#8 sun#8 chiron*asc
sun@4 asc@4 mars@4 sun#10 mars#10 sun*mars:s mars*mc sun*mc pluto#10 sun*pluto
mars@8 mars#6 asc@0 mars@0 mars*uranus mars*jupiter uranus#6 moon@0
sun@5 mars@5 venus@5 mercury@5 asc@5 mercury#6 venus#6
moon@7 moon@3 moon@1 mercury@3 sun@3 moon*pluto mercury@7 moon#8
sun*pluto pluto#1 uranus#1 sun*uranus moon*pluto pluto*asc uranus*asc sun@7
venus#1 venus*asc asc@6 venus*sun venus*moon venus#10 venus@6 venus*mc`.split('\n').map(l => l.trim().split(/\s+/));
/* → [{i, ev:[{k} | {a}]}]: номер черты и чем она подтверждена; один признак считается один раз */
function deepTraits(c) {
  const hard = a => a.k === 'sq' || a.k === 'opp' || a.k === 'conj', W = {sun:3, moon:3, asc:3, mercury:2, venus:2, mars:2};
  return TRAIT_RULES.map((rs, i) => {
    const seen = new Set(), ev = [];
    for (const r of rs) {
      let m = r.match(/^(\w+)([@#])(\d+)$/), key, e;
      if (m) { const p = c.pts[m[1]]; if (!p || (m[2] === '@' ? p.sign : p.house) !== +m[3]) continue; key = m[1]; e = {k:m[1], w:W[m[1]] || 1}; }
      else { m = r.match(/^(\w+)\*(\w+)(?::([hs]))?$/); const a = c.asp.find(x => (x.a === m[1] && x.b === m[2]) || (x.a === m[2] && x.b === m[1])); if (!a || (m[3] === 'h' && !hard(a)) || (m[3] === 's' && hard(a))) continue; key = r.split(':')[0]; e = {a, w:1+a.w*2}; }
      if (!seen.has(key)) { seen.add(key); ev.push(e); }
    }
    return {i, ev, w:ev.reduce((s, x) => s+x.w, 0)};
  }).filter(t => t.ev.length).sort((a, b) => b.ev.length-a.ev.length || b.w-a.w);
}
const DIGN = {sun:[[4],0], moon:[[3],1], mercury:[[2,5],5], venus:[[1,6],11], mars:[[0,7],9], jupiter:[[8,11],3], saturn:[[9,10],6]};
function dignity(k, s) { const d = DIGN[k]; if (!d) return null; const o = (s+6)%12; return d[0].includes(s) ? 'dom' : d[0].includes(o) ? 'det' : d[1] === s ? 'exa' : d[1] === o ? 'fal' : null; }
/* мелкие детали: [[заголовок, текст, пояснение]] */
function fineDetails(c, D, h) {
  const out = [], P = c.pts, nm = k => NAMES[k], ph = Math.floor(((c.moonAge+22.5)%360)/45), list = ks => ks.map(nm).join(', ');
  out.push([D.moon[ph][0], D.moon[ph][1], D.moonH]);
  for (const k in DIGN) { const d = dignity(k, P[k].sign); if (d) out.push(D[d](nm(k), SIGN_IN[P[k].sign])); }
  for (const k in D.retro) if (P[k].retro) out.push([nm(k)+h.retro, D.retro[k]]);
  for (let s = 0; s < 12; s++) { const g = PL.filter(k => P[k].sign === s); if (g.length > 2 && g.some(k => PL.indexOf(k) < 5)) out.push(D.stS(SIGN_IN[s], list(g))); }
  if (c.known) for (let n = 1; n < 13; n++) { const g = PL.filter(k => P[k].house === n); if (g.length > 2) out.push(D.stH(`${h.hN(n)}, ${HOUSE[n-1]}`, list(g))); }
  const cnt = k => c.asp.filter(a => (a.a === k && PL.includes(a.b)) || (a.b === k && PL.includes(a.a))).length, top = [...PL].sort((a, b) => cnt(b)-cnt(a))[0];
  if (cnt(top) > 3) out.push(D.busy(nm(top), cnt(top)));
  PL.slice(0, 7).filter(k => !cnt(k)).forEach(k => out.push(D.lone(nm(k))));
  PL.slice(0, 7).filter(k => c.known || k !== 'moon').forEach(k => { if (P[k].deg < 1) out.push(D.d0(nm(k))); else if (P[k].deg >= 29) out.push(D.d29(nm(k))); });
  if (c.known) { const up = PL.filter(k => P[k].house > 6).length, e = PL.filter(k => P[k].house > 9 || P[k].house < 4).length; if (up > 6) out.push(D.up); if (up < 4) out.push(D.low); if (e > 6) out.push(D.east); if (e < 4) out.push(D.west); }
  return out;
}
