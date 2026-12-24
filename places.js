// Поиск по всем населённым пунктам мира. Данные geo/world-*.js: GeoNames.org, CC BY 4.0
const PLACES = (() => {
  const X = {ø:'o',ł:'l',đ:'d',ı:'i',æ:'ae',œ:'oe',ß:'ss',ə:'e',ә:'а',ө:'о',ү:'у',ұ:'у',қ:'к',ғ:'г',ң:'н',һ:'х',і:'и',ї:'и',є:'е',ґ:'г'};
  const TR = {а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ж:'zh',з:'z',и:'i',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'};
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[øłđıæœßəәөүұқғңһіїєґ]/g, c => X[c]).replace(/[-–'’.() ]+/g,' ');
  const translit = s => s.replace(/[а-я]/g, c => TR[c] ?? c);
  const parts = []; let job = null;
  const script = i => new Promise((ok, no) => { const s = document.createElement('script'); s.src = `geo/world-${i}.js`; s.onload = ok; s.onerror = () => { s.remove(); no(new Error('geo')); }; document.head.append(s); });
  const has = () => typeof GEO !== 'undefined';
  /* главный список стоит в самой странице и грузится сразу; если не пришёл, пробуем ещё раз */
  const base = () => new Promise(ok => { const s = document.getElementById('geo0'); if (has() || !s) return ok(); s.addEventListener('load', ok); s.addEventListener('error', ok); const t = setInterval(() => { if (has() || document.readyState === 'complete') { clearInterval(t); ok(); } }, 300); }).then(() => has() ? null : script(0));
  function index(i) { const raw = GEO.parts[i].split('\n'); GEO.parts[i] = null; const norm = raw.map(l => plain(l.split('|',5).join('|')).replace(/~/g,'|')+'|'), at = []; let n = 0; for (const l of norm) { at.push(n); n += l.length+1; } parts[i] = {raw, at, blob:norm.join('\n')}; }
  let one = null; const first = () => one = one || base().then(() => index(0)).catch(e => { one = null; throw e; });
  const load = onPart => job = job || (async () => { let bad = null; if (!parts[0]) { await first(); onPart(); } for (let i = 1; i < 5; i++) { if (parts[i]) continue; try { await script(i); index(i); onPart(); } catch (e) { bad = e; } await new Promise(r => setTimeout(r, 30)); } if (bad) throw bad; })().catch(e => { job = null; throw e; });
  const line = (p, pos) => { let a = 0, b = p.at.length-1; while (a < b) { const m = (a+b+1) >> 1; p.at[m] <= pos ? a = m : b = m-1; } return a; };
  const make = l => { const [,en,ru,ro,,r,z,lat,lon] = l.split('|'), [cc,ren,rru,rro] = GEO.reg[r].split('|'); return {names:{en, ru:ru||en, ro:ro||en}, region:{en:ren, ru:rru||ren, ro:rro||ren}, cc, tz:GEO.tz[z], lat:+lat, lon:+lon}; };
  const near = (a, b) => { // расстояние правки, не больше 2
    if (Math.abs(a.length-b.length) > 1) return 9; let p = Array.from({length:b.length+1}, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j]+1, c[j-1]+1, p[j-1]+(a[i-1] !== b[j-1])); p = c; } return p[b.length]; };
  function find(text, max = 8) {
    const q = plain(text).trim(); if (q.length < 2) return []; const seen = new Set(), exact = [], pre = [], qs = [...new Set([q, translit(q)])];
    parts.forEach((p, k) => qs.forEach(s => { for (const [needle, out] of [['|'+s+'|', exact], ['|'+s, pre]]) { let pos = -1, n = 0; while (n < max && (pos = p.blob.indexOf(needle, pos+1)) >= 0) { const i = line(p, pos), id = k+':'+i; if (!seen.has(id)) { seen.add(id); out.push([k, i]); n++; } } } }));
    const sort = a => a.sort((x, y) => x[0]-y[0] || x[1]-y[1]); let hits = [...sort(exact), ...sort(pre)];
    if (!exact.length && q.length > 3 && parts[0]) { // опечатки: «Актубе» находит Актобе
      const lim = q.length > 6 ? 2 : 1, f = [], rows = parts[0].blob.split('\n'); rows.forEach((l, i) => { if (seen.has('0:'+i)) return; let d = 9; for (const w of l.split('|')) if (w && w[0] === q[0]) d = Math.min(d, near(q, w)); if (d <= lim) f.push([d, i]); });
      f.sort((a, b) => a[0]-b[0] || a[1]-b[1]); hits = [...hits.slice(0, Math.max(0, max-4)), ...f.slice(0, 4).map(x => [0, x[1]])]; }
    return hits.slice(0, max).map(([k, i], n) => ({...make(parts[k].raw[i]), exact:n < exact.length}));
  }
  return {load, first, has:() => !!parts[0], all:() => [0,1,2,3,4].every(i => parts[i]), top:n => parts[0].raw.slice(0, n).map(make), find, plain, ready:() => parts.length};
})();
