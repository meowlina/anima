{
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('rouge:'+k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem('rouge:'+k, JSON.stringify(v)); } catch {} };
const isoDay = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const fmt = (d, o={day:'numeric',month:'long',year:'numeric'}) => d.toLocaleDateString(U.loc, o), DM = {day:'numeric',month:'long'};
const up1 = s => s[0].toUpperCase()+s.slice(1), low1 = s => s[0].toLowerCase()+s.slice(1);

const SG = ['M12 21V9C12 3 4 2 4 7c0 2 1.5 3 3 3M12 9c0-6 8-7 8-2 0 2-1.5 3-3 3','M5 3c1 5 4 6.5 7 6.5S18 8 19 3M12 9.5a5.7 5.7 0 1 0 .01 0','M5 3c4 3 10 3 14 0M5 21c4-3 10-3 14 0M9 5v14M15 5v14','M7 6.5a2.6 2.6 0 1 0 .01 0M17 12.300a2.600 2.600 0 1 0 .01 0M4.400 9C6 4 15 4 20 7M19.600 15C18 20 9 20 4 17','M7 11.500a3 3 0 1 0 .01 0M9.500 13C8 9 7 3.500 12 3.500s6 5 4 9-2 8 1 8 3-1 3-2','M3 5c2 0 2 1 2 3v10M5 8c0-4 5-4 5 0v10M10 8c0-4 5-4 5 0v9c0 2 1 4 4 4M15 10c4-4 7 0 4 5-1 2-4 4-6 5','M3 20h18M3 16h6c-4-4-2-10 3-10s7 6 3 10h6','M3 5c2 0 2 1 2 3v10M5 8c0-4 5-4 5 0v10M10 8c0-4 5-4 5 0v8c0 3 2 3 6 3M18 16l3 3-3 3','M4 20L20 4M12 4h8v8M6 11l7 7','M3 5c3 0 3 3 3 6v6M6 10c0-6 6-6 6 0v6c0 4-2 5-4 5M12 15c1-4 8-4 8 1s-7 4-8-1','M3 10l4-4 3 4 4-4 3 4 4-4M3 18l4-4 3 4 4-4 3 4 4-4','M5 3c4 5 4 13 0 18M19 3c-4 5-4 13 0 18M4 12h16'];
const PG = {sun:'M12 4a8 8 0 1 0 .01 0M12 11.500a.5.5 0 1 0 .01 0',moon:'M16 3a9.500 9.500 0 1 0 0 18 12 12 0 0 1 0-18z',mercury:'M12 5.500a4.500 4.500 0 1 0 .01 0M12 14.500V22M8.500 18.500h7M7 2c0 5 10 5 10 0',venus:'M12 2.500a5.500 5.500 0 1 0 .01 0M12 13.500V22M8 18h8',mars:'M10 8a6 6 0 1 0 .01 0M14.500 9.500L21 3M15 3h6v6',jupiter:'M5 6c2-4 8-3 8 2 0 4-4 7-8 8h15M16 3v18',saturn:'M9 2v13M5 6h9M9 11c2-4 9-3 8 2-1 4-4 4-3 7 0 2 3 2 4 0',uranus:'M12 16a2.500 2.500 0 1 0 .01 0M12 3v13M6 3v10M18 3v10M6 8h12',neptune:'M12 3v18M5 4c0 12 14 12 14 0M8 17h8',pluto:'M12 3.500a3.500 3.500 0 1 0 .01 0M5 6c0 10 14 10 14 0M12 14v8M8 18h8',node:'M7 17C2 8 7 3 12 3s10 5 5 14M5.500 17a2.300 2.300 0 1 0 .01 0M18.500 17a2.300 2.300 0 1 0 .01 0',chiron:'M12 14a4 4 0 1 0 .01 0M12 2v12M18 3l-6 4 6 4',lilith:'M14 2a6 6 0 1 0 0 12 8 8 0 0 1 0-12zM12 14v8M8 18h8',asc:'M3 19L7 5l4 14M4.500 14h5M20 7c-1-3-6-2-6 1s6 3 6 7-5 5-6 2',mc:'M3 19V5l4 8 4-8v14M21 8c-1-4-7-3-7 4s6 8 7 4'};
const glyph = d => `<svg class="g" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const posT = p => `${SIGNS[p.sign]} ${Math.floor(p.deg)}°${String(Math.floor(p.deg%1*60)).padStart(2,'0')}′`;

let people = load('people', []), cur = load('cur', 0), system = load('system', 'placidus'), C = null, editing = null, sel = 'sun', sample = null;
const person = () => people[cur];
/* имя места на языке приложения: у новых языков своего столбца в базе нет, берём из словаря или английское */
const nameL = c => c.names[lang] || LOCAL[lang]?.cities[c.names.en] || c.names.en;
const cityName = p => p.names ? nameL(p) : lang === 'ru' ? p.city : CITIES[p.city]?.lat_name || p.city;
const nowChart = () => { const u = new Date().toISOString(); return natal({date:u.slice(0,10), time:u.slice(11,16), tz:'UTC', hide:true}); };
const recalc = () => { C = person() ? natal(person(), system) : nowChart(); };

/* колесо: рубиновое солнце с лучами */
/* экспорт */
let saver = null, saverKnown = false, expBusy = false;
const EXP_SEC = {me:['core','live','birth','sect','might','char','both','heart'], mate:['mate'], more:['purse','kin','tend','cusp','love','money','body','shadow','path','fine','whole']};
function expCollect(on) {
  const X = EXP[lang], out = [], p = person(), add = l => { if (out.length && l.length) l[0].br = true; out.push(...l); }, clean = s => s.replace(/^<svg [^>]*>/, '<svg viewBox="0 0 700 700" width="700" height="700" xmlns="http://www.w3.org/2000/svg">').replace(rays(350,350,288,345,36,CR), rays(350,350,288,345,36,'#c4123a')).replace(/url\(#gDisc\)/g, '#a80d33').replace(/url\(#[^)]*\)/g, '#8d0a2c');
  if (on.chart) { out.push({t:'svg', s:clean(solarWheel(C)), w:270}, {t:'h2', s:X.planets}, ...Object.keys(C.pts).map(k => ({t:'li', s:`${NAMES[k]}: ${posT(C.pts[k])}${C.pts[k].house ? ', '+U.hN(C.pts[k].house) : ''}${C.pts[k].retro ? ', R' : ''}`})), {t:'h2', s:X.asp}, ...C.asp.slice(0, 14).map(a => ({t:'li', s:aspName(a)}))); }
  if (on.me || on.mate || on.more) { if (here() !== 'reading') readingView(); for (const g of ['me','mate','more']) if (on[g]) { const l = EXP_SEC[g].flatMap(id => expBlocks($('s-'+id))); add(l); } }
  if (on.solar) { if (here() !== 'solar') solarView(); const l = expBlocks($('solar')), Y = solNow(); if (Y) l.splice(1, 0, {t:'svg', s:clean(solarWheel(Y.chart)), w:300}); add(l); }
  return {title:p.name || 'Anima', sub:[fmt(new Date(p.date+'T12:00')), p.time, cityName(p)].filter(Boolean).join(', '), blocks:out};
}
function expOpen(which) {
  const X = EXP[lang], box = $('xp'); if (!person()) return;
  box.innerHTML = `<h2 id="xph">${X.h}</h2><p>${X.p}</p>${Object.keys(X.parts).map(k => `<label class="check"><input type="checkbox" id="xp-${k}" ${which === 'all' || which === k ? 'checked' : ''}> <span>${X.parts[k]}</span></label>`).join('')}<div class="row"><button id="xpdf" class="main" type="button">${X.pdf}</button><button id="xcopy" type="button" class="quiet">${X.copy}</button><button id="xclose" type="button" class="quiet">${X.close}</button></div><p id="xmsg" role="status"></p><textarea id="xta" rows="6" readonly hidden></textarea><p class="why">${X.priv}</p>`;
  const say = t => { $('xmsg').textContent = t; }, picked = () => { const on = {}; for (const k in X.parts) on[k] = $('xp-'+k).checked; if (Object.values(on).some(Boolean)) return on; say(X.none); return null; };
  $('xclose').onclick = () => box.close();
  $('xcopy').onclick = async () => { const on = picked(); if (!on) return; const d = expCollect(on), t = expText(d.title, d.sub, d.blocks); try { await navigator.clipboard.writeText(t); $('xta').hidden = true; say(X.copied); } catch { const a = $('xta'); a.value = t; a.hidden = false; a.focus(); a.select(); say(X.manual); } };
  $('xpdf').onclick = async () => {
    const on = picked(); if (!on || expBusy) return; expBusy = true; $('xpdf').disabled = true; say(X.work); await new Promise(r => setTimeout(r, 30));
    try { const d = expCollect(on), blob = await expPdf(d.title, d.sub, d.blocks), name = `Anima ${d.title}`.replace(/[\\/:*?"<>|\n]+/g, ' ').trim().slice(0, 80)+'.pdf';
      if (saver) await saver.save({filename:name, data:blob}); else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); }
      say(X.done);
    } catch (e) { const c = e?.code || 'error'; say(c === 'declined' ? X.declined : c === 'rate_limited' ? X.busy : c === 'lib' ? X.lib : ['unavailable','host_unavailable','not_granted','capability_disabled','capability_removed','extension_not_enabled'].includes(c) ? X.nopdf : X.bad(c)); }
    expBusy = false; if ($('xpdf')) expReady(); };
  expReady(); if (!box.open) box.showModal();
}
/* PDF можно сохранить в Claude, если дано разрешение, и на обычном сайте */
function expReady() { const b = $('xpdf'); if (!b || expBusy) return; const X = EXP[lang], ok = saver || !window.claude?.use; b.disabled = !ok; if (!ok) $('xmsg').textContent = saverKnown ? X.nopdf : X.wait; else if ($('xmsg').textContent === X.wait) $('xmsg').textContent = ''; }
if (window.claude?.use) claude.use('downloads').then(s => { saver = s || null; saverKnown = true; expReady(); }).catch(() => { saverKnown = true; expReady(); });

/* соляр */
let solHits = [];
/* город относится к одному году: после следующего дня рождения вопрос задаётся снова */
const solSaved = () => { const p = person(), s = load('solar:'+p.id, null), y = s && s.born === p.date+p.lat && solarYear(C, p, system); if (!y) return null; if (!s.at) { s.at = +y.start; save('solar:'+p.id, s); } return Math.abs(s.at-y.start) < 30*864e5 ? s : null; };
const solPlace = () => { const s = solSaved(); return s && s.lat != null ? s : null; };
const solSave = x => { const p = person(); save('solar:'+p.id, {...x, born:p.date+p.lat, at:+solarYear(C, p, system).start}); solEdit = false; solarView(); };
let solEdit = false;
const solAsk = (cp, pl) => { const Z = MD_Z[lang], ok = solSaved() && !solEdit, c = `<b>${esc(cityName(pl) || '')}</b>`; return ok ? `<div class="solq"><p>${Z.now(c)}</p><button type="button" class="quiet" data-solar="edit">${Z.edit}</button></div>`
  : `<div class="solq"><h2>${Z.q}</h2><p>${Z.p}</p><div class="combo solcity"><input id="scity" autocomplete="off" aria-label="${Z.q}" placeholder="${U.f_city_ph}"><div id="slist" aria-live="polite"></div></div><button type="button" class="quiet" data-solar="home">${Z.home}</button><p class="why">${(cp ? Z.now : Z.def)(c)}</p></div>`; };
const solNow = () => solarYear(C, solPlace() || person(), system);
function solarWheel(c, on) {
  const base = c.known ? c.pts.asc.lon : 0, xy = (lon, r) => { const a = (180+lon-base)*D2R; return [350+r*Math.cos(a), 350-r*Math.sin(a)]; }, P = (lon, r) => xy(lon, r).map(v => v.toFixed(1)).join(' ');
  let s = rays(350,350,288,345,36,CR)+rays(350,350,288,318,72,PK)+ci(350,350,296,CR)+ci(350,350,238,'url(#gDisc)')+ci(350,350,142,'#3a0414',CR,3);
  for (let i = 0; i < 12; i++) { const [x,y] = xy(i*30+15, 264), l = i%2; s += `<path d="M${P(i*30,289)}A289 289 0 0 0 ${P(i*30+30,289)}L${P(i*30+30,240)}A240 240 0 0 1 ${P(i*30,240)}Z" fill="${l?'#ffb3bd':'#c4123a'}"${on && !on.pts.some(k => c.pts[k].sign === i) ? ' opacity=".28"' : ''}/><path d="${SG[i]}" transform="translate(${(x-16).toFixed(1)} ${(y-16).toFixed(1)}) scale(1.35)" fill="none" stroke="${l?'#6b0820':'#fff0e6'}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`; }
  if (c.known) c.cusps.forEach((l, i) => { const nx = c.cusps[(i+1)%12], bg = norm(nx-l) > 180 ? 1 : 0, [x,y] = xy(l+norm(nx-l)/2, 157); s += `${on?.hs.includes(i+1) ? `<path d="M${P(l,238)}A238 238 0 ${bg} 0 ${P(nx,238)}L${P(nx,143)}A143 143 0 ${bg} 1 ${P(l,143)}Z" fill="#ff7d92" opacity=".75"/>` : ''}<path d="M${P(l,236)}L${P(l,142)}" stroke="#fff0e6" stroke-width="${i%3 ? 1 : 3}" stroke-opacity="${i%3 ? .5 : 1}"/><text x="${x.toFixed(1)}" y="${(y+5).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="600" fill="#ffdcd6">${i+1}</text>`; });
  c.asp.forEach(a => { if (a.k !== 'conj' && PL.includes(a.a) && PL.includes(a.b)) s += `<path d="M${P(c.pts[a.a].lon,140)}L${P(c.pts[a.b].lon,140)}" stroke="${a.k==='tri'||a.k==='sext'?'#ffdcd6':'#ff4d6d'}" stroke-width="${on && on.pts.includes(a.a) && on.pts.includes(a.b) ? 6 : (1+a.w*2.5).toFixed(1)}"${on && !(on.pts.includes(a.a) && on.pts.includes(a.b)) ? ' opacity=".15"' : ''}/>`; });
  const ks = [...PL,'asc','mc',...(on ? ['node','chiron','lilith'].filter(k => on.pts.includes(k)) : [])].filter(k => c.pts[k]).sort((a,b) => c.pts[a].lon-c.pts[b].lon), pos = ks.map(k => c.pts[k].lon);
  for (let n = 0; n < 90; n++) for (let i = 0; i < ks.length; i++) { const j = (i+1)%ks.length, g = norm(pos[j]-pos[i]); if (g < 11 || g > 350) { const mv = (11-(g > 350 ? g-360 : g))/2; pos[i] -= mv; pos[j] += mv; } }
  ks.forEach((k, i) => { const [x,y] = xy(pos[i], 197), hit = on?.pts.includes(k); s += (on ? `<g opacity="${hit ? 1 : .25}">` : '')+(hit ? ci(x.toFixed(1), y.toFixed(1), 29, '#ff4d6d') : '')+ci(x.toFixed(1), y.toFixed(1), k === 'sun' ? 22 : 18, '#fff0e6')+`<path d="${PG[k]}" transform="translate(${(x-11.4).toFixed(1)} ${(y-11.4).toFixed(1)}) scale(.95)" fill="none" stroke="#8d0a2c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>${on ? '</g>' : ''}`; });
  return `<svg viewBox="0 0 700 700" role="img" aria-label="${on ? SIMP[lang].wp : SOLAR[lang].h}" style="width:100%;display:block">${s}</svg>`;
}
function solarView() {
  const box = $('solar'), S = SOLAR[lang]; if (!person()) { box.innerHTML = need(); return; }
  const Y = solNow(); if (!Y) { box.innerHTML = `<div class="band velvet"><div class="panel wide"><h1>${S.h}</h1><p>${S.future}</p></div></div>`; return; }
  const c = Y.chart, P = c.pts, cp = solPlace(), pl = cp || person(), now = new Date(), done = Math.max(0, Math.min(100, (now-Y.start)/(Y.end-Y.start)*100)), H = h => S.hs[h-1], th = h => HOUSE[h-1], inS = k => `${NAMES[k]} ${SIGN_IN[P[k].sign]}${P[k].house ? ', '+U.hN(P[k].house) : ''}`;
  const when = Y.start.toLocaleString(U.loc, {timeZone:pl.tz, day:'numeric', month:'long', year:'numeric', ...(c.known ? {hour:'2-digit', minute:'2-digit'} : {})}), day = d => fmt(d, {timeZone:pl.tz, ...DM}), full = d => fmt(d, {timeZone:pl.tz, day:'numeric', month:'long', year:'numeric'});
  const it = (h, y, t) => `<div class="chap"><h3>${h}</h3><div>${t.map(x => `<p>${x}</p>`).join('')}<p class="why">${y}</p></div></div>`;
  const askTop = c.known && (!solSaved() || solEdit);
  let out = `${askTop ? `<div class="band blush" data-x="1">${solAsk(cp, pl)}</div>` : ''}<div class="band velvet hero"><div class="wheelbox">${solarWheel(c)}</div><div class="panel"><h1>${S.h}</h1><p><b>${full(Y.start)} – ${full(Y.end)}</b></p><div class="bar" role="img" aria-label="${Math.round(done)}%"><i style="width:${done}%"></i></div><p class="why">${S.left(Math.max(0, Math.ceil((Y.end-now)/864e5)))}</p><p>${S.p}</p><button class="quiet" data-exp="solar" style="margin-bottom:16px">${EXP[lang].open}</button><p class="why">${S.at(when, esc(cityName(pl) || ''))}${c.known ? '' : `<br>${S.about}`}</p>${c.known && !askTop ? solAsk(cp, pl) : ''}</div></div>`;
  if (c.known) {
    const s7 = Math.floor(c.cusps[6]/30), ar = houseOf(P.asc.lon, C.cusps), r = RULER[P.asc.sign], n = Array.from({length:12}, (_, i) => PL.filter(k => P[k].house === i+1)), top = n.map((l, i) => ({l, h:i+1})).filter(x => x.l.length > 1).sort((a, b) => b.l.length-a.l.length).slice(0, 3), turn = ['uranus','neptune','pluto'].filter(k => [1,4,7,10].includes(P[k].house));
    out += `<div class="band ruby"><h2>${S.main}</h2>${it(S.theme, inS('sun'), [H(P.sun.house)[0]+'.'])}${it(S.mood, `${NAMES.asc} ${SIGN_IN[P.asc.sign]}`, [S.asc[P.asc.sign], S.arena(ar, th(ar)), S.rul(NAMES[r], P[r].house, th(P[r].house))])}${it(S.heart, inS('moon'), [S.moon[P.moon.sign], H(P.moon.house)[1]+'.'])}</div>
    <div class="band"><h2>${S.where}</h2>${it(S.luck, inS('jupiter'), [H(P.jupiter.house)[2]+'.'])}${it(S.love, inS('venus'), [H(P.venus.house)[2]+'.'])}${it(S.rel, `${U.hN(7)} ${SIGN_IN[s7]}, ${inS(RULER[s7])}`, [S.relp(th(P[RULER[s7]].house), n[6].map(k => NAMES[k]).join(', '))])}${it(S.drive, inS('mars'), [H(P.mars.house)[4]+'.'])}${it(S.effort, inS('saturn'), [H(P.saturn.house)[3]+'.'])}${turn.length ? it(S.turn, turn.map(inS).join('; '), turn.map(k => S.turnp[k])) : ''}${top.length ? it(S.busy, '', top.map(x => `<b>${up1(th(x.h))}</b><br><span class="why">${S.busyp(x.l.length, x.l.map(k => NAMES[k]).join(', '))}</span>`)) : ''}</div>
    <div class="band blush"><h2>${S.months}</h2><p>${S.monthsp}</p><ul class="list months12">${solarMonths(Y).map(m => { const on = now >= m.from && now < m.to; return `<li${on ? ' class="on" aria-current="true"' : ''}><b>${day(m.from)} – ${day(m.to)}</b><span>${up1(th(m.h))}${on ? ` <em>${S.now}</em>` : ''}<br>${H(m.h)[5]}</span></li>`; }).join('')}</ul></div>
    <div class="band" data-x="1"><p class="why">${S.note}</p>${aiBox('data-solar="ai"', S.ai)}</div>`;
  } else out += `<div class="band blush"><h2>${S.main}</h2>${it(S.heart, inS('moon'), [S.moon[P.moon.sign]])}<p>${S.notime}</p><button data-go="#chart" data-fix="1">${U.edit}</button><p class="why" style="margin-top:22px">${S.note}</p>${aiBox('data-solar="ai"', S.ai)}</div>`;
  box.innerHTML = out;
  const q = $('scity'); if (!q) return;
  const list = () => { const v = q.value.trim(), l = $('slist'); if (!l || !q.isConnected) return; solHits = v.length < 2 ? [] : lookup(v, 6); l.textContent = ''; solHits.forEach(h => { const b = document.createElement('button'), s = document.createElement('small'); b.type = 'button'; b.className = 'quiet'; b.textContent = nameL(h); s.textContent = where(h); b.append(s); b.onclick = () => { const p = person(); solSave({...h, city:h.names.ru, tz:goodTz(h.tz) || p.tz}); document.querySelector('[data-solar="edit"]')?.focus({preventScroll:true}); }; l.append(b); }); if (v.length > 1 && !solHits.length) l.textContent = PLACES.all() ? S.none : S.wait; };
  q.onfocus = () => PLACES.load(list).catch(list); q.oninput = list;
}
/* соляр словами для Claude */
function solarText() {
  const Y = solNow(); if (!Y) return ''; const c = Y.chart, P = c.pts, link = [];
  for (const a of [...PL, 'asc', 'mc']) for (const b of ['sun','moon','mercury','venus','mars','asc','mc']) { if (!P[a] || !C.pts[b] || (a === 'sun' && b === 'sun')) continue; const d = angDist(P[a].lon, C.pts[b].lon); for (const s of ASPECTS) if (Math.abs(d-s.a) <= 2) link.push(`${NAMES[a]} соляра, ${U.asp[s.k]}, ${NAMES[b]} натала`); }
  return [`Соляр (личный год ${isoDay(Y.start)}..${isoDay(Y.end)}). ${c.known ? 'Город: '+cityName(solPlace() || person()) : 'Время рождения неизвестно: дома соляра и точный момент не использовать.'}`, Object.keys(P).map(k => `${NAMES[k]}: ${posT(P[k])}${P[k].house ? ', '+U.hN(P[k].house) : ''}`).join('; '), 'Аспекты соляра: '+c.asp.slice(0, 16).map(aspName).join('; '), 'Связи с натальной картой: '+link.slice(0, 20).join('; '), ...(c.known ? ['Солнце по домам соляра: '+solarMonths(Y).map(m => `${isoDay(m.from)}..${isoDay(m.to)}: ${m.h} дом`).join('; ')] : [])].join('\n');
}
/* сегодня */
let dayPick = null, calM = null;
const day0 = d => new Date(d.getFullYear(), d.getMonth(), d.getDate()), plusD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate()+n), tm = d => d.toLocaleTimeString(U.loc, {hour:'2-digit', minute:'2-digit'});
const dayInfo = () => { const now = new Date(), d0 = dayPick || day0(now), d1 = plusD(d0, 1), today = +d0 === +day0(now), at = today ? now : new Date(+d0+12*HOUR), lon = moonLon(at), sign = Math.floor(lon/30), next = moonReach(norm((sign+1)*30), at); return {d0, d1, today, at, lon, sign, next, soon:next < d1, ph:phaseOf(d0, d1), ang:moonAngle(at), lit:Math.min(phaseOf(d0, d1) === 4 ? 100 : 99, Math.round((1-Math.cos(moonAngle(at)*D2R))*50))}; };
/* Луна дня: 16 сцен по кругу, свои для полнолуния и новолуния */
let mdNow = null, mdRun = 0;
const mdIdx = d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())/864e5), mdKey = () => 'moon:'+(person()?.id ?? 'guest');
const MD_POSE = [[215,190,-6,.5,18,-6,1.1],[280,218,0,1,6,-14,1],[280,150,0,.7,12,-4,1.05],[190,190,-8,1,20,-6,1.1],[190,180,10,1,22,-8,1.05],[280,185,-12,.16,24,-8,1.15],[280,140,-6,1,20,-6,1],[200,190,0,.4,14,-4,1.1],[180,185,8,1.05,24,-8,1.05],[210,185,-8,1,14,8,1.05],[190,215,-14,1.1,18,-10,.95],[280,155,0,.16,22,-6,1.05],[280,222,0,1.15,24,-12,.72],[190,190,-6,1.05,24,-10,1.1],[195,185,6,1,16,-6,1.1],[280,120,0,1,20,-6,1],[280,185,0,1.05,30,-10,1.3],[265,200,-14,.12,8,0,1.2]];
const mdDay = I => { const n = mdIdx(I.d0), k = I.ph === 4 ? 16 : I.ph === 0 ? 17 : n%16, x = MOOND[lang].s.split('\n')[k].split('|'); return {n, k, h:x[0], p:x[1], say:x[2], task:x[3+Math.floor(n/16)%3]}; };
function mdDraw(v) { mdNow = v; if ($('mdm')) moonPose('mdm', v); }
const mdSvg = k => {
  const star = (x, y, z, f = '#fff0e6') => `<path transform="translate(${x} ${y}) scale(${z})" fill="${f}" d="M0-14 3.5-3.5 14 0 3.5 3.5 0 14-3.5 3.5-14 0-3.5-3.5Z"/>`, heart = (x, y, z) => `<path transform="translate(${x} ${y}) scale(${z})" d="M0 9C-16-3-10-16 0-8 10-16 16-3 0 9Z" fill="#ff4d6d"/>`;
  const L = 'fill="none" stroke="#fff0e6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"', B = 'stroke="#fff0e6" stroke-width="4" stroke-linejoin="round"', line = (d, x = '') => `<path d="${d}" ${L} ${x}/>`;
  const back = {1:[90,150,220,340,410,470].map((x, i) => line(`M${x} ${[60,120,40,46,130,70][i]}l-8 26`)).join(''), 6:star(90, 60, 1)+star(470, 80, 1.2), 10:star(440, 50, 3, '#ffd0a8')+star(80, 70, .9), 12:`<path d="M204 120C204 10 356 10 356 120 356 168 320 190 308 214H252C240 190 204 168 204 120Z" fill="#ff4d6d" ${B}/><path d="M252 214C224 120 246 42 280 38 314 42 336 120 308 214" fill="#ffd0a8" ${B}/>`, 16:line('M20 40Q150 110 280 50Q410 110 540 40')+[60,130,200,360,430,500].map((x, i) => `<circle cx="${x}" cy="${[62,80,79,79,80,62][i]}" r="10" fill="${['#ff4d6d','#ffd0a8','#ffb3bd'][i%3]}"/>`).join(''), 17:star(80, 80, 1)+star(470, 70, 1.3)+star(420, 170, .7)+star(110, 230, .7)}[k] || star(70, 80, .9)+star(500, 70, 1.1);
  const front = [
    `<path d="M340 210H450V262Q450 306 395 306 340 306 340 262Z" fill="#ff4d6d" ${B}/>${line('M450 226q42 0 32 32-8 22-36 18')}${line('M372 186q-14-18 0-34t0-34M414 186q-14-18 0-34t0-34', 'class="stm"')}`,
    `<path d="M120 138Q140 30 280 30T440 138Q400 112 360 138 320 112 280 138 240 112 200 138 160 112 120 138Z" fill="#ff4d6d" ${B}/>${line('M394 130V286q0 22 20 22t20-18')}`,
    `<path d="M280 232Q210 196 120 214V312Q210 294 280 326 350 294 440 312V214Q350 196 280 232Z" fill="#fff0e6" stroke="#c4123a" stroke-width="5" stroke-linejoin="round"/><path d="M280 232V326M150 238q55-8 102 12M150 266q55-8 102 12M410 238q-55-8-102 12M410 266q-55-8-102 12" fill="none" stroke="#c4123a" stroke-width="4" stroke-linecap="round"/>`,
    `<g transform="rotate(8 410 210)"><path d="M320 152H500V270H320Z" fill="#fff0e6"/><path d="M320 152 410 222 500 152M320 270l64-66M500 270l-64-66" fill="none" stroke="#c4123a" stroke-width="5" stroke-linejoin="round"/>${heart(410, 218, 2.2)}</g>`,
    `<path d="M346 250H454L440 316H360Z" fill="#ff4d6d" ${B}/><path d="M400 250V170" stroke="#ffd0a8" stroke-width="7" stroke-linecap="round"/><path d="M400 200Q350 196 344 150 394 150 400 200ZM400 178Q444 176 456 128 402 130 400 178Z" fill="#ffd0a8" ${B}/>`,
    `${line('M186 176Q186 76 280 76T374 176', 'style="stroke-width:12"')}<rect x="168" y="162" width="36" height="66" rx="17" fill="#ff4d6d" ${B}/><rect x="356" y="162" width="36" height="66" rx="17" fill="#ff4d6d" ${B}/><g class="stm" fill="#ffd0a8"><path d="M448 150V84l40-10v64" fill="none" stroke="#ffd0a8" stroke-width="6"/><circle cx="438" cy="152" r="13"/><circle cx="478" cy="140" r="13"/><path d="M98 220v-62" stroke="#ffd0a8" stroke-width="6"/><circle cx="88" cy="222" r="13"/></g>`,
    `<path d="M150 210H410Q392 284 340 284H220Q168 284 150 210Z" fill="#ff4d6d" ${B}/>${line('M60 292q28-22 55 0t55 0 55 0 55 0 55 0 55 0 55 0 55 0', 'class="stm"')}${line('M110 322q28-20 55 0t55 0 55 0 55 0 55 0 55 0')}`,
    `<path d="M364 196H436V306H364Z" fill="#ffb3bd" ${B}/><path d="M400 196V174" stroke="#fff0e6" stroke-width="5"/><circle cx="400" cy="142" r="62" fill="#ffd0a8" opacity=".22"/><path class="stm" d="M400 176Q368 146 400 100 432 146 400 176Z" fill="#ffd0a8"/><path d="M340 306H460" stroke="#fff0e6" stroke-width="8" stroke-linecap="round"/>`,
    `<ellipse cx="410" cy="160" rx="74" ry="98" fill="#ffdcd6" stroke="#ffd0a8" stroke-width="12"/>${line('M410 264V314M364 316H456')}${heart(410, 158, 3)}${line('M372 116l22-26M368 142l44-54', 'opacity=".7"')}`,
    `<path d="M446 40 366 222" stroke="#ffd0a8" stroke-width="10" stroke-linecap="round"/><path d="M342 208 394 232 384 312 300 276Z" fill="#ff4d6d" ${B}/>${line('M356 236 332 284M374 244 358 298')}${star(464, 260, 1)}${star(486, 300, .7)}`,
    `${line('M330 320 410 96M390 334 466 116M347 272l62 14M362 230l60 14M377 188l60 14M392 146l58 14')}`,
    `<path d="M110 216H450Q444 306 390 306H170Q116 306 110 216Z" fill="#fff0e6"/><path d="M90 210H470" stroke="#ffb3bd" stroke-width="14" stroke-linecap="round"/><path d="M180 306v18M380 306v18" stroke="#ffb3bd" stroke-width="12" stroke-linecap="round"/><g fill="#ffdcd6" stroke="#fff" stroke-width="3">${[[150,192,24],[194,180,20],[366,180,22],[410,192,24],[334,196,16],[228,198,15]].map(([x, y, z]) => `<circle cx="${x}" cy="${y}" r="${z}"/>`).join('')}</g><g class="stm" fill="none" stroke="#fff" stroke-width="3"><circle cx="440" cy="120" r="14"/><circle cx="120" cy="110" r="10"/><circle cx="470" cy="80" r="8"/></g>`,
    `<path d="M212 262H348L334 326H226Z" fill="#ffb3bd" ${B}/>${line('M252 214 222 262M308 214 338 262M218 284H342')}`,
    `<path d="M336 190H484V306H336Z" fill="#ff4d6d" ${B}/><path d="M326 160H494V194H326Z" fill="#c4123a" ${B}/><path d="M398 160H422V306H398Z" fill="#ffd0a8"/><path d="M410 158C350 140 356 92 410 158 464 92 470 140 410 158Z" fill="#ffd0a8" ${B}/>`,
    `<path d="M330 172H372L386 148H440L454 172H496V282H330Z" fill="#ff4d6d" ${B}/><circle cx="413" cy="226" r="38" fill="#4d0519" stroke="#fff0e6" stroke-width="6"/><circle cx="402" cy="214" r="9" fill="#fff0e6"/><circle cx="476" cy="192" r="6" fill="#ffd0a8"/>${star(320, 130, 1.4, '#ffd0a8')}`,
    `<path d="M170 224H390V272Q390 312 350 312H210Q170 312 170 272Z" fill="#ff4d6d" ${B}/><path d="M154 222H406" stroke="#fff0e6" stroke-width="12" stroke-linecap="round"/>${line('M170 246H136M390 246H424')}${line('M438 200q-14-18 0-34t0-34M122 200q-14-18 0-34t0-34', 'class="stm"')}${heart(280, 270, 2)}`,
    `<path d="M222 100 280 8 338 100Q280 78 222 100Z" fill="#ff4d6d" ${B}/><circle cx="280" cy="10" r="12" fill="#ffd0a8"/><g class="stm">${star(100, 170, 1.8, '#ffd0a8')}${star(462, 180, 1.8, '#ffd0a8')}${star(130, 280, 1.1)}${star(440, 286, 1.1)}</g>`,
    `<path d="M178 168Q212 60 330 90 420 110 430 190 372 138 338 146 250 112 178 168Z" fill="#ff4d6d" ${B}/><circle cx="430" cy="196" r="17" fill="#fff0e6"/><path d="M130 262Q270 222 410 262V334H130Z" fill="#ffb3bd" ${B}/><g class="stm" fill="#ffd0a8" font-family="Yeseva One,serif"><text x="400" y="96" font-size="38">z</text><text x="436" y="64" font-size="52">Z</text></g>`][k];
  return `<svg id="mdsvg" viewBox="0 0 560 340" aria-hidden="true"><defs>${moonGrad('mg0', '#fffaf5', '#ffdcd6', '#e2788c')}</defs>${back}<g class="mdb">${faceMoon('mdm', 'mg0')}</g>${front}</svg>`; };
function moonDayHtml(I) {
  const M = MOOND[lang], X = mdDay(I), p = person(), got = load(mdKey(), []), now = mdIdx(new Date()), ok = got.includes(X.n), nat = p && C.pts.moon.sign;
  const week = Array.from({length:7}, (_, i) => { const d = plusD(new Date(), i-6), on = got.includes(mdIdx(d)); return `<li${on ? ' class="on"' : ''}>${moonSvg(moonAngle(new Date(+d)), 14)}<span>${d.toLocaleDateString(U.loc, {weekday:'short'})}</span>${on ? `<b aria-hidden="true">✓</b><i class="sr">${M.was}</i>` : ''}</li>`; }).join('');
  return `<h2>${M.h}</h2><div class="cols livg"><div class="mdpic"><button type="button" class="mdtap" data-mday="tap" aria-label="${M.tap}">${mdSvg(X.k)}</button><p class="mdsay" id="mdsay" aria-live="polite">${M.tap}</p></div>
  <div class="panel"><h3>${X.h}</h3><p>${X.p}</p>${p ? `<h3>${M.you}</h3><p>${M.y.split('\n')[(I.sign-nat+12)%12]}</p><p class="why">${M.why(SIGN_IN[I.sign], SIGN_IN[nat])}</p>` : `<p class="why">${M.need}</p>`}
  <h3>${M.task}</h3>${X.n > now ? `<p>${M.later}</p>` : `<p class="big">${X.task}</p>${X.n === now ? `<button type="button" class="${ok ? 'quiet' : 'main'}" data-mday="done" aria-pressed="${ok}">${ok ? M.undo : M.done}</button>` : ''}${ok ? `<p class="mdok" role="status">${X.n === now ? M.ok : up1(M.was)+'.'}</p>` : ''}`}</div></div>
  <ul class="mdweek">${week}</ul><p>${M.week(Array.from({length:7}, (_, i) => now-i).filter(n => got.includes(n)).length)}. ${M.weekp}</p>`;
}
function mdSmile(k, back) { const run = ++mdRun, a = MD_POSE[k], v = [a[0], a[1]-12, -a[2], .16, 34, -14, a[6]*1.06], alive = () => run === mdRun; poseTo(mdNow || a, v, 260, mdDraw, alive); if (back) setTimeout(() => alive() && poseTo(mdNow, a, 420, mdDraw, alive), 900); }
function moonDay(k) {
  const I = dayInfo(), X = mdDay(I);
  if (k === 'tap') { $('mdsay').textContent = X.say; $('mdsay').classList.add('on'); return mdSmile(X.k, true); }
  const n = mdIdx(new Date()), got = load(mdKey(), []), on = !got.includes(n); if (X.n !== n) return; save(mdKey(), on ? [...got, n].slice(-400) : got.filter(x => x !== n));
  $('mday').innerHTML = moonDayHtml(I); mdDraw(MD_POSE[X.k]); document.querySelector('[data-mday="done"]')?.focus({preventScroll:true}); if (on) mdSmile(X.k, true);
}
function todayView() {
  const X = TODAY[lang], p = person(), I = dayInfo(), [pn, pt] = X.ph[I.ph], [mood, good, later] = X.sg[I.sign], h = p && C.known ? houseOf(I.lon, C.cusps) : 0, L = p ? moonTouches(C, I.d0, I.d1) : [], nx = (I.sign+1)%12; calM = calM || new Date(I.d0.getFullYear(), I.d0.getMonth(), 1);
  const long = {weekday:'long', day:'numeric', month:'long'}, m0 = calM, m1 = new Date(m0.getFullYear(), m0.getMonth()+1, 1), ev = moonEvents(m0, m1), pad = (m0.getDay()+6)%7, n = Math.round((m1-m0)/864e5);
  const wd = Array.from({length:7}, (_, i) => new Date(2024, 0, 1+i).toLocaleDateString(U.loc, {weekday:'short'}));
  const cell = i => { const d = plusD(m0, i), e = ev.find(x => isoDay(x.at) === isoDay(d)), a = moonAngle(new Date(+d+12*HOUR)); return `<button type="button" data-day="${isoDay(d)}" class="${+d === +day0(new Date()) ? 'now' : ''}" aria-pressed="${+d === +I.d0}" aria-label="${fmt(d, DM)}${e ? ', '+(e.q ? X.fl : X.nw) : ''}">${moonSvg(e ? e.q : a, 12, e ? 'ev' : '')}<span>${i+1}</span></button>`; };
  const evs = ev.map(e => { const s = Math.floor(e.lon/30), eh = p && C.known ? HOUSE[houseOf(e.lon, C.cusps)-1] : ''; return `<li><b>${e.q ? X.fl : X.nw}, ${fmt(e.at, DM)}, ${tm(e.at)}</b> ${up1(SIGN_IN[s])}. ${eh ? (e.q ? X.flp : X.nwp)(eh) : X.ph[e.q ? 4 : 0][1]}</li>`; }).join('');
  const mr = mercuryRetro(new Date()), dd = d => fmt(d, d.getFullYear() === new Date().getFullYear() ? DM : undefined).replace(/\s?г\.$/, '');
  $('today').innerHTML = `<div class="band velvet hero"><div class="bigmoon">${moonSvg(I.ang, 100, 'glow')}</div><div class="panel"><p class="lab">${up1(fmt(I.d0, long))}</p><h1>${I.today ? X.h : up1(fmt(I.d0, DM))}</h1><p class="big">${pn}</p><p>${pt}</p><p><b>${X.moonIn(SIGN_IN[I.sign], I.soon ? tm(I.next) : '')}.</b> ${mood}</p>${I.soon ? `<p>${X.then(SIGN_IN[nx], tm(I.next))}. ${X.sg[nx][0]}</p>` : ''}<p class="why">${X.lit(I.lit)}</p><div class="row"><button type="button" class="quiet" data-shift="-1">${X.prev}</button><button type="button" class="quiet" data-shift="1">${X.next}</button>${I.today ? '' : `<button type="button" data-shift="0">${X.back}</button>`}</div></div></div>
  <div class="band ruby" id="mday">${moonDayHtml(I)}</div>
  <div class="band blush"><h2>${X.me}</h2><div class="cols"><div>${!p ? `<p>${X.need}</p><button class="main" data-go="#chart">${U.need_b}</button>` : h ? `<h3>${X.area}</h3><p class="big">${up1(HOUSE[h-1])}</p><p>${X.areap(HOUSE[h-1])}</p><h3>${MORE[lang].lab.exp}</h3><p>${MORE[lang].hs[h-1][0]}</p>` : `<p>${X.nohour}</p>`}<h3 class="gap">${X.good}</h3><p>${up1(good)}.</p><h3>${X.later}</h3><p>${up1(later)}.</p></div>${p ? `<div><h3>${X.acts}</h3><p>${X.actsp}</p>${L.length ? `<ul class="list hours">${L.map(t => `<li class="${t.hard ? 'hard' : 'soft'}"><b>${tm(t.at)}</b><div>${X.a[t.k][t.hard ? 1 : 0]}<span class="why tech">${NAMES.moon}, ${U.asp[t.asp]}, ${NAMES[t.k]}</span></div></li>`).join('')}</ul>` : `<p><b>${X.none}</b></p>`}</div>` : ''}</div>${rich([['love', MORE[lang].sg[I.sign][0]], ['work', MORE[lang].sg[I.sign][1]], ['body', MORE[lang].sg[I.sign][2]], ...(h ? [['step', MORE[lang].hs[h-1][1]], ['ask', MORE[lang].hs[h-1][2]]] : [])])}${p ? aiBox('data-today="ai"', X.ai) : ''}<div class="row"><button class="quiet" data-go="#tarot">${X.card}</button><button class="quiet" data-go="#time">${X.more}</button></div></div>
  <div class="band ruby"><h2>${X.cal}</h2><p>${X.calp}</p><div class="cols"><div><div class="calh"><button type="button" class="quiet" data-cal="-1" aria-label="${X.pm}">‹</button><b>${up1(m0.toLocaleDateString(U.loc, {month:'long', year:'numeric'}))}</b><button type="button" class="quiet" data-cal="1" aria-label="${X.nm}">›</button></div><div class="cal">${wd.map(x => `<span>${x}</span>`).join('')}${'<i></i>'.repeat(pad)}${Array.from({length:n}, (_, i) => cell(i)).join('')}</div></div><ul class="list">${evs}</ul></div></div>
  <div class="band"><h2>${X.merc}</h2><p><b>${(mr.on ? X.on : X.off)(dd(mr.from), dd(mr.to))}</b></p><p>${X.mercp}</p><p class="why">${X.honest}</p></div>`;
  mdRun++; mdDraw(MD_POSE[mdDay(I).k]);
}
/* день словами для Claude */
function todayText() {
  const I = dayInfo(), X = TODAY[lang], h = C.known ? houseOf(I.lon, C.cusps) : 0;
  return `День, который открыт на экране: ${isoDay(I.d0)}${I.today ? ' (сегодня)' : ''}. Луна: ${X.ph[I.ph][0]}, ${posT({sign:I.sign, deg:I.lon%30})}${h ? `, идёт по натальному дому ${h}` : ''}${I.soon ? `, в ${tm(I.next)} переходит в знак ${SIGNS[(I.sign+1)%12]}` : ''}. Касания Луны к натальным точкам: ${moonTouches(C, I.d0, I.d1).map(t => `${tm(t.at)} ${U.asp[t.asp]} ${NAMES[t.k]}`).join('; ') || 'нет'}.`;
}

function wheel() {
  halt();
  const c = C, base = c.known ? c.pts.asc.lon : 0, xy = (lon, r) => { const a = (180+lon-base)*D2R; return [350+r*Math.cos(a), 350-r*Math.sin(a)]; };
  const P = (lon, r) => xy(lon, r).map(v => v.toFixed(1)).join(' '), line = (l, a, b, s) => `<path d="M${P(l,a)}L${P(l,b)}" ${s}/>`;
  let s = '<g class="w-spin"><g class="w-rays">'+rays(350,350,288,345,36,CR)+rays(350,350,288,318,72,PK)+'</g><g class="w-disc">'+ci(350,350,296,CR)+ci(350,350,238,'url(#gDisc)')+ci(350,350,142,'#3a0414',CR,3);
  for (let i = 0; i < 12; i++) {
    const [x,y] = xy(i*30+15, 264), light = i%2;
    s += `<path class="hit" data-pk="s:${i}" d="M${P(i*30,289)}A289 289 0 0 0 ${P(i*30+30,289)}L${P(i*30+30,240)}A240 240 0 0 1 ${P(i*30,240)}Z" fill="${light?'#ffb3bd':'#c4123a'}"/><path class="deco" d="${SG[i]}" transform="translate(${(x-16.200).toFixed(1)} ${(y-16.200).toFixed(1)}) scale(1.350)" fill="none" stroke="${light?'#6b0820':'#fff0e6'}" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  if (c.known) c.cusps.forEach((l, i) => { const e = c.cusps[(i+1)%12], big = norm(e-l) > 180 ? 1 : 0; s += `<path class="hit hs" data-pk="h:${i}" d="M${P(l,238)}A238 238 0 ${big} 0 ${P(e,238)}L${P(e,143)}A143 143 0 ${big} 1 ${P(l,143)}Z"/>`; });
  for (let d = 0; d < 360; d += 5) s += line(d, 236, d%10 ? 231 : 226, 'stroke="#fff0e6" stroke-opacity=".7"');
  if (c.known) c.cusps.forEach((l, i) => { const ax = i%3 === 0 && c.system === 'placidus'; s += line(l, 236, 142, `stroke="#fff0e6" stroke-width="${ax?3:1}" stroke-opacity="${ax?1:.5}"`); const m = l+norm(c.cusps[(i+1)%12]-l)/2, [x,y] = xy(m, 157); s += `<text x="${x.toFixed(1)}" y="${(y+5).toFixed(1)}" class="deco" text-anchor="middle" font-size="15" font-weight="600" fill="#ffdcd6">${i+1}</text>`; });
  s += '<g class="w-asp">';
  c.asp.forEach((a, i) => { if (a.k === 'conj') return; const extra = ['asc','mc','node','lilith','chiron'].some(k => k===a.a||k===a.b), soft = a.k==='tri'||a.k==='sext', d = `M${P(c.pts[a.a].lon,140)}L${P(c.pts[a.b].lon,140)}`; s += `<path class="ln${extra?' extra':''}" data-a="${a.a}" data-b="${a.b}" d="${d}" stroke="${soft?'#ffdcd6':'#ff4d6d'}" stroke-width="${(1+a.w*2.5).toFixed(1)}" stroke-opacity="${(.4+a.w*.6).toFixed(2)}"/>${extra?'':`<path class="hit wide" data-pk="a:${i}" d="${d}"/>`}`; });
  s += `</g><g class="core" tabindex="0" role="button" aria-label="${WX[lang].spin}">${rays(350,350,34,58,16,PK)}${ci(350,350,36,CR)}${face(350,350,1.4)}</g>`;
  s += '</g>';
  const ks = Object.keys(c.pts).sort((a,b) => c.pts[a].lon-c.pts[b].lon), pos = ks.map(k => c.pts[k].lon);
  for (let n = 0; n < 90; n++) for (let i = 0; i < ks.length; i++) { const j = (i+1)%ks.length, g = norm(pos[j]-pos[i]); if (g < 11 || g > 350) { const m = g > 350 ? g-360 : g, mv = (11-m)/2; pos[i] -= mv; pos[j] += mv; } }
  s += `<g class="w-sh">${ks.map((k,i) => { const [x,y] = xy(pos[i], 197); return `<circle class="sh" cx="${x.toFixed(1)}" cy="${(y+3).toFixed(1)}" r="19" fill="#1a0209" opacity=".45"/>`; }).join('')}</g>`;
  ks.forEach((k,i) => { const [x,y] = xy(pos[i], 197); s += `<g class="w-pt" style="--i:${i};transform-origin:${x.toFixed(1)}px ${y.toFixed(1)}px">` + line(c.pts[k].lon, 236, 220, 'stroke="#fff" stroke-width="3"') + `<g class="pt${k===sel?' on':''}" data-k="${k}" tabindex="0" role="button" aria-label="${NAMES[k]}, ${posT(c.pts[k])}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="18" fill="#fff0e6"/><path d="${PG[k]}" transform="translate(${(x-11.400).toFixed(1)} ${(y-11.400).toFixed(1)}) scale(.95)" fill="none" stroke="#8d0a2c" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></g></g>`; });
  $('wheel').innerHTML = s+'</g>'; ang = 0;
}
/* живое колесо: раскрытие, рулетка, вращение рукой, карточки */
const WX = {
ru:{del:'Удалить',del2:'Точно удалить?',open:'Нажми на солнце',hint:'Нажми на планету, знак, дом или линию. Колесо можно крутить рукой, а солнце в центре запускает рулетку.',spin:'Запустить рулетку',won:'Рулетка выбрала для тебя',close:'Закрыть',prev:'Назад',next:'Дальше',here:'Здесь у тебя: ',none:'Здесь у тебя нет планет.',cusp:(s,r)=>`Дом начинается ${s}, за него отвечает ${r}.`,links:'Связи',soft:'Гармоничная связь',hard:'Напряжённая связь',nolinks:'Точных связей с другой картой нет.'},
ro:{del:'Șterge',del2:'Sigur ștergi?',open:'Apasă pe soare',hint:'Apasă pe o planetă, un semn, o casă sau o linie. Roata se poate învârti cu mâna, iar soarele din centru pornește ruleta.',spin:'Pornește ruleta',won:'Ruleta a ales pentru tine',close:'Închide',prev:'Înapoi',next:'Înainte',here:'La tine aici: ',none:'Aici nu ai planete.',cusp:(s,r)=>`Casa începe ${s}, de ea răspunde ${r}.`,links:'Legături',soft:'Legătură armonioasă',hard:'Legătură tensionată',nolinks:'Nu există legături exacte cu cealaltă hartă.'},
en:{del:'Delete',del2:'Really delete?',open:'Tap the sun',hint:'Tap a planet, a sign, a house or a line. You can spin the wheel by hand, and the sun in the centre starts the roulette.',spin:'Start the roulette',won:'The roulette chose for you',close:'Close',prev:'Back',next:'Next',here:'Yours here: ',none:'You have no planets here.',cusp:(s,r)=>`The house begins ${s}; its ruler is ${r}.`,links:'Links',soft:'Harmonious link',hard:'Tense link',nolinks:'There are no exact links to the other chart.'}};
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches, W = $('wheel');
let sunT = 0, raf = 0, ang = 0, popFrom = null, popKey = null;
const turn = a => { ang = a; W.querySelector('.w-spin')?.setAttribute('transform', `rotate(${a.toFixed(2)} 350 350)`); $('edges').style.transform = `rotateZ(${a.toFixed(2)}deg)`; };
/* объём: толщина колеса, наклон за указателем, на телефоне медленное покачивание */
$('edges').innerHTML = Array.from({length:7}, (_, i) => `<svg viewBox="0 0 700 700" style="transform:translateZ(${-3.500*(i+1)}px)">${rays(350,350,288,345,36,i === 6 ? '#3a0414' : '#7a0a29')}${ci(350,350,296,'#5a0620')}</svg>`).join('');
const tilt = {x:0, y:0, gx:-.32, gy:.38, raf:0, seen:true, touch:matchMedia('(hover:none)').matches};
function tiltStep(t) {
  tilt.raf = 0; if (calm()) return; const sway = tilt.touch && !drag;
  if (sway) { tilt.gx = Math.sin(t/2300)*.6; tilt.gy = Math.cos(t/3100)*.5; }
  tilt.x += (tilt.gx-tilt.x)*.09; tilt.y += (tilt.gy-tilt.y)*.09;
  $('w3').style.transform = `rotateX(${(-tilt.y*17).toFixed(2)}deg) rotateY(${(tilt.x*17).toFixed(2)}deg)`; W.style.setProperty('--tx', tilt.x.toFixed(3)); W.style.setProperty('--ty', tilt.y.toFixed(3));
  if (sway || Math.abs(tilt.gx-tilt.x)+Math.abs(tilt.gy-tilt.y) > .004) tiltGo();
}
const tiltGo = () => { if (!tilt.raf && tilt.seen && !document.hidden) tilt.raf = requestAnimationFrame(tiltStep); };
const tiltTo = e => { const r = document.querySelector('.wheelbox').getBoundingClientRect(), lim = v => Math.max(-1, Math.min(1, v)); tilt.gx = lim((e.clientX-r.left-r.width/2)/(r.width/2)); tilt.gy = lim((e.clientY-r.top-r.height/2)/(r.height/2)); tiltGo(); };
{ const h = document.querySelector('#v-chart .hero'); h.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || drag) tiltTo(e); }); h.addEventListener('pointerleave', () => { tilt.gx = -.32; tilt.gy = .38; tiltGo(); }); new IntersectionObserver(x => { tilt.seen = x[0].isIntersecting; tiltGo(); }).observe(document.querySelector('.wheelbox')); document.addEventListener('visibilitychange', () => tiltGo()); }
let glideT = 0; const halt = () => { cancelAnimationFrame(raf); clearTimeout(glideT); };
function glide(from, to, ms, ease, step, done) { halt(); const t0 = performance.now(), fin = () => { halt(); step?.(1); turn(0); done?.(); }; const f = () => { const p = Math.min(1, (performance.now()-t0)/ms); if (p >= 1) return fin(); turn(from+(to-from)*ease(p)); step?.(p); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); glideT = setTimeout(fin, ms+250); }
const settle = () => { const to = Math.round(ang/360)*360; if (calm()) turn(0); else glide(ang, to, 900, p => 1-Math.pow(1-p, 4)); };
function sunrise() { clearTimeout(sunT); halt(); turn(0); W.classList.remove('sunrise'); if (calm()) return; void W.getBoundingClientRect(); W.classList.add('sunrise'); sunT = setTimeout(() => W.classList.remove('sunrise'), 6200); }
function light(k) { W.classList.toggle('lit', !!k); W.querySelectorAll('.pt').forEach(g => g.classList.toggle('on', g.dataset.k === k)); W.querySelectorAll('.w-asp [data-a]').forEach(l => l.classList.toggle('own', l.dataset.a === k || l.dataset.b === k)); }
function roulette() {
  shutPop(); W.classList.remove('sunrise'); const ks = [...W.querySelectorAll('.pt')].map(g => g.dataset.k), n = Math.floor(Math.random()*ks.length), end = () => { sel = ks[n]; detail(); showPop('k:'+sel, W.querySelector(`[data-k=${sel}]`), WX[lang].won); };
  if (calm()) return end(); const total = ks.length*4+n; let last = -1;
  glide(0, 1440, 4200, p => 1-Math.pow(1-p, 3), p => { const i = Math.round(total*(1-Math.pow(1-p, 3))); if (i !== last) { last = i; light(ks[i%ks.length]); } }, () => setTimeout(end, 350));
}
/* что показать в карточке */
const mine = f => { const l = Object.keys(C.pts).filter(f).map(k => NAMES[k]).join(', '); return person() ? `<p class="why">${l ? WX[lang].here+l : WX[lang].none}</p>` : ''; };
const linksOf = k => C.asp.filter(a => a.a === k || a.b === k).map(a => [a, aspText(a)]).filter(x => x[1]).slice(0, 4);
function popBody(key) {
  const X = WX[lang], [t, v] = key.split(':');
  if (t === 't') return tourBody(+v); if (t === 'w') return whyBody(+v);
  if (!person() && 'ksha'.includes(t)) { const go = `<p><b>${U.start_p}</b></p>`, a = C.asp[v]; return t === 'k' ? [PG[v], NAMES[v], `<p>${BASICS.planet[v]}</p>${go}`] : t === 's' ? [SG[v], SIGNS[v], `<p>${BASICS.sign[v]} ${ELS[v%4]}.</p>${go}`] : t === 'h' ? [null, `${up1(U.hN(+v+1))}: ${HOUSE[v]}`, `<p>${BASICS.house[v]}</p>${go}`, +v+1] : [PG[a.a], up1(U.asp[a.k]), `<p>${BASICS.aspect[a.k][1]}</p>${go}`]; }
  if (t === 'k') { const p = C.pts[v], L = linksOf(v); return [PG[v], `${NAMES[v]} ${SIGN_IN[p.sign]}`, `<p class="why tech">${posT(p)}${p.retro ? U.retro : ''}${p.house ? ', '+U.hN(p.house) : ''}</p><p>${BASICS.planet[v]}</p><p><b>${signLine(v)}</b></p>${p.house && IN_HOUSE[v] ? `<p>${IN_HOUSE[v][p.house-1]}</p>` : ''}${L.length ? `<h4>${X.links}</h4><ul class="list">${L.map(([a, x]) => li(x.t, aspName(a))).join('')}</ul>` : ''}${person() ? aiBox(`data-deep="${NAMES[v]} ${SIGN_IN[p.sign]}"`, U.deep) : ''}`]; }
  if (t === 's') return [SG[v], SIGNS[v], `<p>${BASICS.sign[v]} ${ELS[v%4]}.</p>${mine(k => C.pts[k].sign === +v)}${Object.keys(C.pts).filter(k => C.pts[k].sign === +v && IN_SIGN[k]).map(k => `<p><b>${NAMES[k]}.</b> ${IN_SIGN[k][v].text}</p>`).join('')}`];
  if (t === 'h') { const s = Math.floor(C.cusps[v]/30); return [null, `${up1(U.hN(+v+1))}: ${HOUSE[v]}`, `<p>${BASICS.house[v]}</p><p>${X.cusp(SIGN_IN[s], NAMES[RULER[s]])} ${person() ? DEEP[lang].cusps[v][s] : ''}</p>${mine(k => C.pts[k].house === +v+1)}${Object.keys(C.pts).filter(k => C.pts[k].house === +v+1 && IN_HOUSE[k]).map(k => `<p><b>${NAMES[k]}.</b> ${IN_HOUSE[k][v]}</p>`).join('')}`, +v+1]; }
  if (t === 'a') { const a = C.asp[v], x = aspText(a); return [PG[a.a], `${NAMES[a.a]} + ${NAMES[a.b]}`, `<p class="why">${up1(U.asp[a.k])}, ${a.orb.toFixed(1)}°. ${x?.tense ? X.hard : X.soft}</p>${x ? `<p><b>${x.t}</b></p>` : ''}<p>${BASICS.aspect[a.k][1]}</p><p>${NAMES[a.a]}: ${T[a.a]}. ${NAMES[a.b]}: ${T[a.b]}.</p>`]; }
  if (t === 'l') { const g = key.split(':')[2], near = HUBS.map(c => ({c, n:acgNear(geoNow().B, c.lat, c.lon, 350).find(n => n.k === v && n.ang === g)})).filter(x => x.n).sort((x, y) => x.n.km-y.n.km).slice(0, 8); return [PG[v], lineName(v, g), `<p><b>${GEOTXT[lang].txt[v][g]}</b></p><p>${BASICS.planet[v]}</p>${near.length ? `<p class="why">${near.map(x => nmC(x.c)).join(', ')}</p>` : ''}`]; }
  if (t === 'g') { const x = geoNow().dots[v]; return [null, `${nmC(x.c)}, ${esc(country(x.c.cc))}`, cityBody(x.c), '★']; }
  if (t === 'gb') { const p = person(), n = cityName(p); return [null, GEOTXT[lang].born+(n ? ': '+esc(n) : ''), cityBody(p), '●']; }
  if (t === 'gh') { const c = HUBS[v]; return [null, `${nmC(c)}, ${esc(country(c.cc))}`, cityBody(c), '●']; }
  if (t === 'gc' || t === 'gp') { const c = t === 'gp' ? geoPick : (geoBig || HUBS)[v]; return [null, `${nmC(c)}, ${esc(country(c.cc))}`, cityBody(c), '●']; }
  const side = v, k = key.split(':')[2], D = pairNow, c = D[side], who = esc(side === 'a' ? D.na : D.nb), L = D.list.filter(x => x[side] === k).slice(0, 5);
  return [PG[k], `${who}: ${NAMES[k]} ${SIGN_IN[c.pts[k].sign]}`, `<p>${BASICS.planet[k]}</p>${L.length ? `<ul class="list">${L.map(x => li(up1(D.say(x)), D.src(x))).join('')}</ul>` : `<p>${X.nolinks}</p>`}`];
}
function shutPop(back) { const p = $('pop'); if (!p || p.hidden) return; if (p.contains(busyOut)) busy?.abort(); p.hidden = true; popKey = null; light(null); tourSpot(-1); W.querySelectorAll('.hit.on').forEach(x => x.classList.remove('on')); if (back) popFrom?.focus?.({preventScroll:true}); }
let busyOut = null;
function showPop(key, el, top) {
  const X = WX[lang], [ic, h, body, num] = popBody(key), p = $('pop'), kind = key[0], v = key.split(':')[1]; popFrom = el || popFrom; popKey = key; const step = 'ksh'.includes(kind);
  p.innerHTML = `<button class="x" data-pop="x" aria-label="${X.close}">×</button>${top ? `<span class="lab">${top}</span>` : ''}<div class="ph"><span class="ic">${ic ? glyph(ic) : num}</span><h3 id="poph">${h}</h3></div>${body}${step ? `<div class="row"><button class="quiet" data-pop="-1">${X.prev}</button><button class="quiet" data-pop="1">${X.next}</button></div>` : ''}${sample && kind !== 't' && kind !== 'w' ? `<div class="row"><button class="quiet" data-about="${h.replace(/"/g, '&quot;')}">${CHAT[lang].about}</button></div>` : ''}`;
  p.hidden = false; p.scrollTop = 0; p.classList.remove('in'); void p.offsetWidth; p.classList.add('in');
  if (kind === 'k') light(v); else light(null); p.classList.toggle('tourpop', kind === 't'); p.classList.toggle('whypop', kind === 'w'); tourSpot(kind === 't' ? +v : -1);
  W.querySelectorAll('.hit').forEach(x => x.classList.toggle('on', x.dataset.pk === key));
  if (innerWidth <= 820) p.style.left = p.style.top = p.style.width = ''; else if ('kshat'.includes(kind) && W.getClientRects().length && !popFrom?.closest('#plain') && innerWidth > 820) { const r = document.querySelector('#v-chart .panel').getBoundingClientRect(); p.style.width = r.width-16+'px'; p.style.left = r.left+8+scrollX+'px'; p.style.top = Math.max(document.querySelector('header').offsetHeight+12, r.top+8)+scrollY+'px'; }
  else if (popFrom?.isConnected) { p.style.width = ''; const r = popFrom.getBoundingClientRect(), w = p.offsetWidth, ph = p.offsetHeight, right = r.right+18+w < document.documentElement.clientWidth; p.style.left = Math.max(12, right ? r.right+18 : r.left-w-18)+scrollX+'px'; p.style.top = Math.max(document.querySelector('header').offsetHeight+12, Math.min(innerHeight-ph-14, r.top+r.height/2-ph/2))+scrollY+'px'; }
  p.focus({preventScroll:true});
}
function popStep(d) { if (popKey[0] === 't') return showPop('t:'+Math.max(0, Math.min(tourSteps().length-1, +popKey.slice(2)+d)), W); const [t, v] = popKey.split(':'), l = t === 'k' ? [...W.querySelectorAll('.pt')].map(g => g.dataset.k) : Array.from({length:12}, (_, i) => String(i)), n = l[(l.indexOf(v)+d+l.length)%l.length], key = t+':'+n; if (t === 'k') { sel = n; detail(); } showPop(key, W.querySelector(t === 'k' ? `[data-k=${n}]` : `[data-pk="${key}"]`)); }
/* нажатие и вращение */
let drag = null, dragged = false;
const deg = e => { const r = W.getBoundingClientRect(); return Math.atan2(e.clientY-r.top-r.height/2, e.clientX-r.left-r.width/2)*180/Math.PI; };
W.onpointerdown = e => { dragged = false; if (e.button) return; drag = {x:e.clientX, y:e.clientY, last:deg(e), v:0, t:performance.now(), id:e.pointerId}; };
W.onpointermove = e => { if (!drag) return; if (!dragged) { if (Math.hypot(e.clientX-drag.x, e.clientY-drag.y) < 9) return; dragged = true; W.setPointerCapture(drag.id); halt(); W.classList.remove('sunrise'); W.classList.add('grab'); shutPop(); drag.last = deg(e); }
  const a = deg(e); let d = a-drag.last; if (d > 180) d -= 360; if (d < -180) d += 360; const n = performance.now(); drag.v = d/Math.max(8, n-drag.t); drag.t = n; drag.last = a; turn(ang+d); };
W.onpointerup = W.onpointercancel = () => { const d = drag; drag = null; W.classList.remove('grab'); if (!dragged || !d) return; if (calm() || Math.abs(d.v) < .15) return settle(); const to = Math.round((ang+d.v*900)/360)*360; glide(ang, to, 2600, p => 1-Math.pow(1-p, 4)); };
W.onclick = e => { if (dragged) { dragged = false; return; } const g = e.target.closest('.pt'), h = e.target.closest('[data-pk]'); if (e.target.closest('.core')) return roulette(); if (ang) settle(); if (g) { sel = g.dataset.k; detail(); showPop('k:'+sel, g); } else if (h) showPop(h.dataset.pk, h); };
W.onkeydown = e => { if (e.key !== 'Enter' && e.key !== ' ') return; const g = e.target.closest('.pt'); if (g) { e.preventDefault(); sel = g.dataset.k; detail(); showPop('k:'+sel, g); } else if (e.target.closest('.core')) { e.preventDefault(); roulette(); } };
W.onpointerover = e => { if (e.pointerType === 'mouse' && !popKey && !drag) light(e.target.closest('.pt')?.dataset.k); };
W.onpointerleave = () => { if (!popKey && !drag) light(null); };
$('pop').onclick = e => { const b = e.target.closest('[data-pop]'); if (!b) { if (e.target.closest('[data-deep]')) busyOut = e.target.closest('.ai'); return; } e.stopPropagation(); b.dataset.pop === 'x' ? shutPop(true) : popStep(+b.dataset.pop); };
document.addEventListener('pointerdown', e => { if (!$('pop').hidden && popKey?.[0] !== 't' && !e.target.closest('#pop,#wheel,[data-pp]')) shutPop(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') shutPop(true); else if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.pp && e.target.tagName !== 'BUTTON') { e.preventDefault(); showPop(e.target.dataset.pp, e.target); } else if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.orb) { e.preventDefault(); orbSet(+e.target.dataset.orb); } });
/* вход: занавес и спящее солнце */
function intro() {
  const I = $('intro'); if (calm() || $('v-chart').hidden) { I.remove(); return; }
  I.querySelector('span').textContent = WX[lang].open; I.querySelector('svg').innerHTML = `<g class="i-rays">${rays(100,100,52,96,24,CR)}${rays(100,100,52,76,48,PK)}</g>${ci(100,100,54,CR,PK,3)}${face(100,100,2.1)}`; I.hidden = false; W.classList.add('asleep');
  const put = () => { const r = W.getBoundingClientRect(); I.style.setProperty('--x', r.left+r.width/2+'px'); I.style.setProperty('--y', Math.min(innerHeight-120, r.top+r.height/2)+'px'); }; put(); addEventListener('resize', put);
  let t = 0, gone = false; const go = () => { if (gone) return; gone = true; clearTimeout(t); removeEventListener('resize', put); I.classList.add('go'); W.classList.remove('asleep'); sunrise(); setTimeout(() => I.remove(), 1700); };
  I.onclick = go; I.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); go(); } };
  const arm = () => { if (document.visibilityState === 'visible') { clearTimeout(t); t = setTimeout(go, 3200); } }; arm(); document.addEventListener('visibilitychange', arm);
}

const aspText = a => { const key = PAIR[a.a+'-'+a.b] || PAIR[a.b+'-'+a.a]; if (!key) return null; const tense = a.k === 'sq' || a.k === 'opp' || (a.k === 'conj' && [a.a,a.b].some(k => ['saturn','pluto','neptune'].includes(k))); return {t: tense ? key.t : key.h, tense}; };
const aspName = a => `${NAMES[a.a]}, ${U.asp[a.k]}, ${NAMES[a.b]} (${a.orb.toFixed(1)}°)`;
const signLine = k => { const s = C.pts[k].sign, x = IN_SIGN[k]; return x ? x[s].text : k==='jupiter' ? U.luck(J_SIGN[s]) : k==='saturn' ? S_SIGN[s] : k==='node' ? U.grow(NODE_SIGN[s]) : k==='lilith' ? LILITH[s] : k==='mc' ? CAREER[s] : k==='chiron' ? U.chi : U.gen; };
const inP = k => `${NAMES[k]} ${SIGN_IN[C.pts[k].sign]}${C.pts[k].house?', '+U.hN(C.pts[k].house):''}`;

function detail() {
  const p = C.pts[sel], as = C.asp.filter(a => a.a===sel||a.b===sel).map(a => [a, aspText(a)]).filter(x => x[1]).slice(0,5);
  $('detail').innerHTML = `<h2>${NAMES[sel]} ${SIGN_IN[p.sign]}</h2><p class="tech"><b>${posT(p)}${p.retro?U.retro:''}</b></p><p>${signLine(sel)}</p>${p.house && IN_HOUSE[sel] ? `<p>${IN_HOUSE[sel][p.house-1]}<br><span class="why">${U.hN(p.house)}: ${HOUSE[p.house-1]}</span></p>` : ''}${as.length?`<ul class="list">${as.map(([a,t])=>`<li>${t.t}<span class="why">${aspName(a)}</span></li>`).join('')}</ul>`:''}`;
}
function chartView() {
  const p = person(), ks = Object.keys(C.pts), open = !p || editing !== null;
  $('v-chart').classList.toggle('entry', open); $('form').hidden = !open; $('cancel').hidden = !p;
  $('who').innerHTML = open ? `<h1>${p && editing>=0 ? U.edit_h : p ? U.new_h : U.start_h}</h1>${p?'':`<p class="big">${U.start_m}</p><p>${U.start_p}</p>`}` :
    `<h1>${esc(p.name||U.mychart)}</h1><p>${fmt(new Date(p.date+'T12:00'))}, ${p.time||U.notime}, ${esc(p.names ? [cityName(p), where(p)].filter(Boolean).join(', ') : cityName(p)||p.lat+', '+p.lon)}</p><ul class="tri">${['sun','moon','asc'].filter(k=>C.pts[k]).map(k=>`<li><b>${NAMES[k]} ${SIGN_IN[C.pts[k].sign]}</b><br><span class="why">${IN_SIGN[k][C.pts[k].sign].plus}</span></li>`).join('')}</ul>
    <div class="row"><button class="main" data-go="#reading">${U.read}</button><button data-tour="1">${SIMP[lang].tour}</button><button class="quiet" data-exp="all">${EXP[lang].open}</button><button class="quiet" data-act="edit">${U.edit}</button><button class="quiet" data-act="add">${U.add}</button><button class="quiet" data-del="1">${WX[lang].del}</button></div>${modeBox()}${people.length>1?`<div class="row">${people.map((x,i)=>`<button class="${i===cur?'':'quiet'}" data-person="${i}">${esc(x.name||x.date)}</button>`).join('')}</div>`:''}`;
  $('chartmore').hidden = !p; $('chartmore').innerHTML = `<div class="cols"><div><div id="detail"></div></div><div class="tech"><table><thead><tr><th>${U.th[0]}</th><th>${U.th[1]}</th>${C.known?`<th>${U.th[2]}</th>`:''}</tr></thead><tbody>${ks.map(k=>`<tr data-row="${k}" style="cursor:pointer"><td>${glyph(PG[k])} ${NAMES[k]}</td><td>${posT(C.pts[k])}${C.pts[k].retro?' R':''}</td>${C.known?`<td>${C.pts[k].house}</td>`:''}</tr>`).join('')}</tbody></table>
  ${C.known?`<div class="row"><button class="${system==='placidus'?'':'quiet'}" data-sys="placidus">${U.plac}</button><button class="${system==='whole'?'':'quiet'}" data-sys="whole">${U.whole}</button></div>${C.polar?`<p class="why">${U.polar}</p>`:''}`: p?`<p class="why">${U.nohouse}</p>`:''}</div></div>`;
  $('whole').hidden = open; $('whole').innerHTML = open ? '' : `<h2>${WHOLE[lang].h}</h2>${wholeBox()}`;
  $('hint').textContent = WX[lang].hint; shutPop(); wheel(); detail();
  skyStop(); $('plain').hidden = $('sky').hidden = open; $('plain').innerHTML = open ? '' : plainView(); $('sky').innerHTML = open ? '' : skyView(); if (!open) skyWire();
}

/* понятный слой */
let mode = load('mode', 'simple'), skyMin = null, skySel = null, skyRun = 0, elSel = null, made = null; const WHYS = [];
const setMode = m => { mode = m; document.body.classList.toggle('simple', m === 'simple'); document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m)); };
const modeBox = () => `<div class="seg" role="group" aria-label="${SIMP[lang].modeL}">${['simple','full'].map((m, i) => `<button type="button" data-mode="${m}" aria-pressed="${m === mode}">${SIMP[lang].mode[i]}</button>`).join('')}</div>`;
/* карта по шагам */
const fullHouse = () => { if (!C.known) return null; const n = Array(12).fill(0); PL.forEach(k => n[C.pts[k].house-1] += k === 'sun' || k === 'moon' ? 2 : 1); return n.indexOf(Math.max(...n)); };
const tourSteps = () => ['sky','sun','moon',...(C.known ? ['asc'] : []),'signs',...(C.known ? ['houses'] : []),'lines','end'];
const topLink = () => C.asp.find(a => a.k !== 'conj' && PL.includes(a.a) && PL.includes(a.b) && aspText(a));
function tourBody(n) {
  const X = SIMP[lang], L = tourSteps(), id = L[n], x = X.t[id], a = id === 'lines' && topLink(), P = C.pts[id];
  const own = P ? `<p><b>${NAMES[id]} ${SIGN_IN[P.sign]}.</b> ${IN_SIGN[id][P.sign].text}</p>` : id === 'houses' ? `<p><b>${x[2](HOUSE[fullHouse()])}</b></p>` : a ? `<p><b>${x[2]}${NAMES[a.a]} + ${NAMES[a.b]}.</b> ${aspText(a).t}</p>` : '';
  return [P ? PG[id] : null, x[0], `<p>${id === 'sky' ? x[1](C.known) : x[1]}</p>${own}<div class="row">${n ? `<button class="quiet" data-pop="-1">${X.back}</button>` : ''}${id === 'end' ? `<button class="main" data-go="#reading">${X.read}</button><button class="quiet" data-go="#basics">${X.build}</button>` : `<button class="main" data-pop="1">${X.next}</button>`}<span class="why">${X.of(n+1, L.length)}</span></div>`, n+1];
}
function tourSpot(n) {
  W.querySelectorAll('.spot').forEach(x => x.classList.remove('spot', 'best')); const id = n < 0 ? null : tourSteps()[n]; W.classList.toggle('tour', !!id && id !== 'sky' && id !== 'end'); if (!id) return;
  if (ang) { halt(); turn(0); } W.classList.remove('sunrise'); const on = q => W.querySelectorAll(q).forEach(x => x.classList.add('spot'));
  if (C.pts[id]) { on(`.pt[data-k=${id}]`); W.querySelector(`.pt[data-k=${id}]`).closest('.w-pt').classList.add('spot'); }
  if (id === 'signs') W.querySelectorAll('[data-pk^="s:"]').forEach(x => { x.classList.add('spot'); x.nextElementSibling.classList.add('spot'); });
  if (id === 'houses') { on('.hit.hs'); on('text.deco'); W.querySelector(`[data-pk="h:${fullHouse()}"]`).classList.add('best'); }
  if (id === 'lines') on('.ln:not(.extra)');
}
function tourGo() { W.scrollIntoView({block:'start', behavior:'auto'}); scrollBy(0, W.getBoundingClientRect().top-document.querySelector('header').offsetHeight-6); showPop('t:0', W); }
/* графики */
const EL_IC = ['M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 4-4z','M2 20L9 7l4 7 3-4 6 10z','M3 8c3-3 6-3 9 0s6 3 9 0M3 15c3-3 6-3 9 0s6 3 9 0','M12 3c4 6 6 8 6 12a6 6 0 0 1-12 0c0-4 2-6 6-12z'];
const EL_PTS = ['sun','moon','asc','mercury','venus','mars','jupiter','saturn'];
function elText() {
  const X = SIMP[lang], i = elSel, v = C.el[i]/C.elSum, l = EL_PTS.filter(k => C.pts[k] && C.pts[k].sign%4 === i).map(k => NAMES[k]).join(', ');
  return `<b>${ELS[i]}, ${Math.round(v*100)}%: ${X.el[i]}.</b> ${l ? X.here+l+'.' : X.noneEl} ${v === Math.max(...C.el)/C.elSum ? EL_HI[i] : v <= .08 ? EL_LO[i] : ''}`;
}
function plainView() {
  const X = SIMP[lang]; elSel = elSel ?? C.el.indexOf(Math.max(...C.el)); const pc = v => Math.round(v/C.elSum*100);
  const jar = i => { const v = C.el[i]/C.elSum, y = 92-84*v; return `<button type="button" class="jar" data-el="${i}" aria-pressed="${i === elSel}"><svg viewBox="0 0 100 100" aria-hidden="true"><clipPath id="jar${i}"><circle cx="50" cy="50" r="42"/></clipPath><circle cx="50" cy="50" r="42" fill="#5a0620"/><g clip-path="url(#jar${i})">${v ? `<path class="liq" d="M-20 ${y.toFixed(1)}q15-7 30 0t30 0t30 0t30 0t30 0V100H-20z" fill="#ff7d92"/>` : ''}</g><circle cx="50" cy="50" r="45" fill="none" stroke="#fff0e6" stroke-width="3"/><path d="${EL_IC[i]}" transform="translate(30 30) scale(1.67)" fill="none" stroke="#fff0e6" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg><b>${ELS[i]}</b><span>${pc(C.el[i])}%</span></button>`; };
  const mo = X.mo.map(([h, t], i) => `<div><div class="tend"><b>${h}</b><span>${pc(C.mo[i])}%</span></div><div class="bar"><i style="width:${pc(C.mo[i])}%"></i></div><p>${t}</p></div>`).join('');
  let hs = `<p>${U.nohouse}</p>`;
  if (C.known) { const by = Array.from({length:12}, (_, i) => PL.filter(k => C.pts[k].house === i+1)); hs = `<p>${X.hsp}</p><div class="sph">${by.map((l, i) => [l, i]).filter(x => x[0].length).sort((a, b) => b[0].length-a[0].length || a[1]-b[1]).map(([l, i]) => `<button type="button" data-pp="h:${i}"><b>${up1(HOUSE[i])}</b><span class="dots" aria-label="${l.map(k => NAMES[k]).join(', ')}">${l.map(k => `<i title="${NAMES[k]}">${glyph(PG[k])}</i>`).join('')}</span></button>`).join('')}</div>${by.some(l => !l.length) ? `<p>${X.hs0(by.map((l, i) => l.length ? '' : HOUSE[i]).filter(Boolean).join('; '))}</p>` : ''}`; }
  return `<h2>${X.ph}</h2><p>${X.pp}</p><div class="cols pics"><div><h3>${X.elh}</h3><div class="jars">${[0,1,2,3].map(jar).join('')}</div><p id="eltext" aria-live="polite">${elText()}</p><h3 class="gap">${X.moh}</h3>${mo}</div><div><h3>${X.hsh}</h3>${hs}</div></div>`;
}
/* небо рождения */
const skyBase = () => { const t = person().time; return t ? +t.slice(0,2)*60+ +t.slice(3) : 720; };
const mixC = (a, b, t) => '#'+[1,3,5].map(i => Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const STARS = Array.from({length:70}, (_, i) => { const a = Math.sin(i*127.1)*43758.5, b = Math.sin(i*311.7)*43758.5; return [40+(a-Math.floor(a))*560, 40+(b-Math.floor(b))*270, 1+i%3*.7]; });
function skyDraw() {
  const X = SIMP[lang], p = person(), S = skyAt(p, skyMin), so = p.lat >= 0, f = Math.max(0, Math.min(1, (S.sun.alt+14)/14)), g = Math.max(0, Math.min(1, S.sun.alt/14));
  const top = mixC(mixC('#1f020b', '#8a0a2b', f), '#ff9fb0', g), low = mixC(mixC('#4a0519', '#f0486a', f), '#ffe1da', g);
  const N = PL.map(k => { const a = S[k].alt*D2R, z = (S[k].az-(so ? 180 : 0))*D2R; return {k, x:320+272*Math.sin(z)*Math.cos(a), y:320-272*Math.sin(a), up:S[k].alt > 0}; });
  for (let n = 0; n < 40; n++) for (let i = 0; i < N.length; i++) for (let j = i+1; j < N.length; j++) { const a = N[i], b = N[j], dx = b.x-a.x, dy = b.y-a.y, d = Math.hypot(dx, dy) || 1; if (d < 54) { const m = (54-d)/2; a.x -= dx/d*m; b.x += dx/d*m; if (a.up === b.up) { a.y -= dy/d*m*.6; b.y += dy/d*m*.6; } } }
  N.forEach(o => { o.y = o.up ? Math.min(o.y, 296) : Math.max(o.y, 346); });
  $('skysvg').innerHTML = `<defs><linearGradient id="skg" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient><clipPath id="skc"><circle cx="320" cy="320" r="306"/></clipPath></defs><g clip-path="url(#skc)"><path d="M0 0h640v320H0z" fill="url(#skg)"/><g fill="#fff0e6" opacity="${(1-f).toFixed(2)}">${STARS.map(s => `<circle cx="${s[0].toFixed(0)}" cy="${s[1].toFixed(0)}" r="${s[2]}"/>`).join('')}</g><path d="M0 320q70-34 150-12t150 2t140-16t200 26v320H0z" fill="#3a0414"/><path d="M0 330h640v310H0z" fill="#2a030f"/><path d="M0 400q160 22 320 0t320 0M0 480q160 22 320 0t320 0M0 560q160 22 320 0t320 0" fill="none" stroke="#6b0820" stroke-width="2"/></g><circle cx="320" cy="320" r="308" fill="none" stroke="#fff0e6" stroke-width="5"/><path d="M12 320h616" stroke="#fff0e6" stroke-width="2" stroke-dasharray="3 9"/>${N.map(o => `<g class="skp${o.up ? '' : ' dn'}${o.k === skySel ? ' on' : ''}" data-skp="${o.k}" transform="translate(${o.x.toFixed(1)} ${o.y.toFixed(1)})">${o.k === 'sun' ? rays(0,0,26,40,14,CR) : ''}<circle r="26"/><path d="${PG[o.k]}" transform="translate(-15.600 -15.600) scale(1.3)"/></g>`).join('')}`;
  const list = u => PL.filter(k => S[k].alt > 0 === u).map(k => `<button type="button" class="quiet" data-skp="${k}" aria-pressed="${k === skySel}">${NAMES[k]}</button>`).join('');
  $('skup').innerHTML = `<h3>${X.up}</h3><div class="row">${list(true)}</div><h3>${X.down}</h3><div class="row">${list(false)}</div>`;
  $('skt').textContent = skySel ? X.where(NAMES[skySel], S[skySel].alt > 0, X.dirs[Math.round(S[skySel].az/45)%8], Math.round(Math.abs(S[skySel].alt)))+' '+X[skySeen(skySel, S)] : X.skt;
  $('sktime').textContent = hhmm(skyMin); $('skr').value = skyMin; $('skr').setAttribute('aria-valuetext', hhmm(skyMin)); $('skback').hidden = skyMin === skyBase();
}
function skyStop() { cancelAnimationFrame(skyRun); skyRun = 0; const b = $('skplay'); if (b) b.textContent = SIMP[lang].play; }
function skyPlay() {
  if (skyRun) return skyStop(); $('skplay').textContent = SIMP[lang].stop; const a = skyMin, t0 = performance.now(); let last = 0;
  const f = t => { const e = (t-t0)/16000; if (!$('skysvg') || !$('skysvg').getClientRects().length) return skyStop(); if (e >= 1) { skyMin = a; skyDraw(); return skyStop(); } if (t-last > 40) { last = t; skyMin = Math.floor(a+e*1440)%1440; skyDraw(); } skyRun = requestAnimationFrame(f); }; skyRun = requestAnimationFrame(f);
}
function skyView() {
  const X = SIMP[lang], p = person(), n = cityName(p);
  return `<h2>${p.time ? X.skh : X.skh0}</h2><p>${X.skp(n ? esc(n) : '')}${X.look[p.lat >= 0 ? 0 : 1]}. ${p.time ? '' : X.sk0}</p><div class="cols skyg"><div><svg id="skysvg" viewBox="0 0 640 640" aria-hidden="true"></svg><div class="ew"><span>${X.ew[p.lat >= 0 ? 0 : 1]}</span><span>${X.ew[p.lat >= 0 ? 1 : 0]}</span></div></div><div><p id="skt" aria-live="polite"></p><div id="skup"></div><label for="skr">${X.time}: <b id="sktime"></b></label><input id="skr" type="range" min="0" max="1439" step="1"><div class="row">${calm() ? '' : `<button type="button" id="skplay">${X.play}</button>`}<button type="button" id="skback" class="quiet" hidden>${p.time ? X.reset : X.noon}</button></div></div></div>`;
}
function skyWire() { skyStop(); skyMin = skyBase(); skyDraw(); $('skr').oninput = e => { skyStop(); skyMin = +e.target.value; skyDraw(); }; if ($('skplay')) $('skplay').onclick = skyPlay; $('skback').onclick = () => { skyStop(); skyMin = skyBase(); skyDraw(); }; }
/* конструктор: три кольца */
const RING = [{n:10, r:142, a:0}, {n:12, r:212, a:0}, {n:12, r:280, a:0}];
const ownMade = k => [PL.indexOf(k), C.pts[k].sign, C.known ? C.pts[k].house-1 : null];
function buildView() {
  const X = SIMP[lang], it = (r, i, body) => `<g class="ri" data-mk="${r}:${i}" transform="rotate(${360/RING[r].n*i} 320 320)"><path d="${sector(RING[r].r, 360/RING[r].n)}"/><g transform="translate(320 ${320-RING[r].r})">${body}</g></g>`;
  const sym = d => `<path class="gl2" d="${d}" transform="translate(-16.800 -16.800) scale(1.4)"/>`;
  const rings = [PL.map((k, i) => it(0, i, sym(PG[k]))), SG.map((d, i) => it(1, i, sym(d))), SG.map((_, i) => it(2, i, `<text y="9" text-anchor="middle">${i+1}</text>`))];
  return `<h1>${X.bh}</h1><p>${X.bp}</p><div class="cols build"><div class="dial"><svg id="dial" viewBox="0 -24 640 664" aria-hidden="true">${[2,1,0].map(r => `<g class="ring r${r}" id="ring${r}">${rings[r].join('')}</g>`).join('')}${ci(320,320,104,'#fff0e6')}${face(320,320,3)}<path d="M296 -20h48l-24 32z" fill="#fff0e6" stroke="#4d0519" stroke-width="4" stroke-linejoin="round"/></svg></div><div class="panel"><p id="phrase" class="big" aria-live="polite"></p><p id="phown"></p>${X.bl.map((l, r) => `<div class="pick"><button type="button" class="quiet" data-turn="${r}:-1" aria-label="${l}: ${X.back}">‹</button><div><span class="lab">${l}</span><b id="pk${r}"></b></div><button type="button" class="quiet" data-turn="${r}:1" aria-label="${l}: ${X.next}">›</button></div>`).join('')}${person() ? `<p class="lab">${X.mine}</p><div class="row">${PL.map(k => `<button type="button" class="quiet pl" data-own="${k}" aria-label="${NAMES[k]}" title="${NAMES[k]}">${glyph(PG[k])}</button>`).join('')}</div>` : ''}<div class="row"><button type="button" data-own="?">${X.rnd}</button></div></div></div>`;
}
function sector(r, a) { const R = r+32, q = r-32, h = (a/2-.6)*D2R, x = (d, s) => `${(320+s*d*Math.sin(h)).toFixed(1)} ${(320-d*Math.cos(h)).toFixed(1)}`; return `M${x(q,-1)}L${x(R,-1)}A${R} ${R} 0 0 1 ${x(R,1)}L${x(q,1)}A${q} ${q} 0 0 0 ${x(q,-1)}Z`; }
function buildSet(m) {
  const X = SIMP[lang]; made = m.map((v, r) => v == null ? made?.[r] ?? 0 : (v+RING[r].n)%RING[r].n);
  made.forEach((v, r) => { const g = RING[r], to = -360/g.n*v; g.a += ((to-g.a)%360+540)%360-180; $('ring'+r).style.transform = `rotate(${g.a}deg)`; $('ring'+r).querySelectorAll('.ri').forEach((x, i) => x.classList.toggle('on', i === v)); });
  const [p, s, h] = made, k = PL[p]; $('pk0').textContent = NAMES[k]; $('pk1').textContent = SIGNS[s]; $('pk2').textContent = `${h+1}. ${up1(HOUSE[h])}`;
  $('phrase').textContent = `${X.who[k]} ${X.how[s]}, ${X.most} ${X.wh[h]}.`; const own = person() && C.pts[k].sign === s && (!C.known || C.pts[k].house === h+1); $('phown').innerHTML = `${own ? `<b>${X.yes}</b> ` : ''}${IN_SIGN[k]?.[s]?.text || ''}`;
}
const buildWire = () => { RING.forEach(r => { r.a = 0; }); buildSet(person() ? ownMade('moon').map((v, i) => v ?? [0,0,3][i]) : [1, 3, 3]); };
/* «Почему так?»: кнопка у каждого вывода, на колесе светится источник */
function whyAll() {
  for (const [id, c] of [['reading', C], ['solar', solNow], ['career', C], ['karma', C]]) $(id).querySelectorAll('.why:not([data-w])').forEach(w => {
    w.dataset.w = 0; if (!person() || w.closest('.hero,.nowhy,#kweek')) return; const ch = typeof c === 'function' ? c()?.chart : c; if (!ch) return; const e = whyParse(w.textContent, ch); if (!e.pts.length && !e.hs.length) return;
    const box = w.closest('.chap,.trait,li,.cols>div') || w.parentElement, h = box.querySelector('h3,.tend b'), own = box.cloneNode(true); own.querySelectorAll('.why,button').forEach(x => x.remove());
    let q = (w.dataset.q || (h ? h.textContent : own.textContent)).trim(); if (q.length > 170) q = q.slice(0, 170).replace(/\s\S*$/, '')+'…';
    WHYS.push({...e, q, raw:w.textContent, c:ch}); w.dataset.w = 1; w.insertAdjacentHTML('afterend', `<button type="button" class="whyb" data-pp="w:${WHYS.length-1}">${SIMP[lang].why}</button>`);
  });
}
function whyBody(i) {
  const X = SIMP[lang], w = WHYS[i], P = w.c.pts, item = k => `<p><b>${NAMES[k]} ${SIGN_IN[P[k].sign]}.</b> ${BASICS.planet[k]} ${SIGNS[P[k].sign]}: ${low1(BASICS.sign[P[k].sign])}</p>`;
  return [null, X.why, `<p>${X.concl}<b>${esc(w.q)}</b></p><div class="mini">${solarWheel(w.c, w)}</div><p>${X.wp} ${X.conf(w.n)}</p>${w.pts.slice(0, 5).map(item).join('')}${w.hs.slice(0, 3).map(h => `<p><b>${up1(U.hN(h))}: ${HOUSE[h-1]}.</b> ${BASICS.house[h-1]}</p>`).join('')}<p class="lab">${X.raw}${esc(w.raw)}</p><p class="lab">${X.honest}</p>`, '?'];
}
new MutationObserver(whyAll).observe($('reading'), {childList:true, subtree:true}); for (const id of ['solar','career','karma']) new MutationObserver(whyAll).observe($(id), {childList:true, subtree:true});

/* разбор */
function traits(kind) {
  const out = [], w = {sun:10,moon:9.5,asc:9,mars:7,venus:7,mercury:6.5};
  for (const k in w) if (C.pts[k]) out.push({w:w[k], t:IN_SIGN[k][C.pts[k].sign][kind], y:`${NAMES[k]} ${SIGN_IN[C.pts[k].sign]}`});
  C.asp.forEach(a => { const t = aspText(a); if (t && t.tense === (kind==='minus')) out.push({w:4+a.w*6, t:t.t, y:aspName(a)}); });
  return out.sort((a,b) => b.w-a.w).slice(0,9).map(x => ({...x, t:x.t.replace(/\.$/,'')}));
}
const tend = () => TEND.map(t => { const fs = t.f.filter(([,[ok]]) => ok(C)).map(([w,[,l]]) => ({w, l:l(C)})); return {...t, fs, v:Math.min(96, 14+Math.round(fs.reduce((a,f)=>a+f.w,0)*1.35))}; }).sort((a,b) => b.v-a.v);
const li = (t, y) => `<li>${t}<span class="why">${y}</span></li>`;
const hs = k => C.known && IN_HOUSE[k] ? ' '+IN_HOUSE[k][C.pts[k].house-1] : '';
const cuspSign = n => Math.floor(C.cusps[n-1]/30);
const need = () => `<div class="band velvet"><div class="panel wide"><h1>${U.need_h}</h1><p>${U.need_p}</p><button class="main" data-go="#chart">${U.need_b}</button></div></div>`;
const aiBox = (attr, label) => `<div class="ai" ${sample?'':'hidden'}><button class="main" ${attr}>${label}</button><div class="ans" hidden></div></div>`;
const art = n => `<div class="art">${cardArt(DECK[n])}</div>`;
const READ_OPEN = ['core','live','birth','sect','might','char','both','heart','mate','purse','kin','whole'];
/* большой портрет */
function portrait() {
  const R = PORT[lang], P = C.pts, pm = (k, s) => `<p><span class="lab">${R.good}</span>${IN_SIGN[k][s].plus}</p><p><span class="lab">${R.bad}</span>${IN_SIGN[k][s].minus}</p>`;
  const ch = (i, y, body) => `<div class="chap"><h3>${R.c[i]}</h3><div>${body}<p class="why">${y}</p></div></div>`, big = (k, i) => ch(i, inP(k), `<p>${R[k][P[k].sign]}</p>${pm(k, P[k].sign)}${k !== 'asc' && hs(k) ? `<p>${hs(k)}</p>` : ''}`), old = (k, i) => ch(i, inP(k), `<p>${IN_SIGN[k][P[k].sign].text}${hs(k)}</p>${pm(k, P[k].sign)}`);
  return `<p data-x="1">${R.p}</p>${big('sun', 0)}${big('moon', 1)}${P.asc ? big('asc', 2) : ch(2, NAMES.asc, `<p>${R.noasc}</p>`)}${ch(3, `${inP('sun')}; ${inP('moon')}`, `<p>${R.mix[P.sun.sign%4*4+P.moon.sign%4]}</p>`)}${old('mercury', 4)}${old('mars', 5)}${old('venus', 6)}${ch(7, inP('saturn'), `<p>${S_SIGN[P.saturn.sign]}${hs('saturn')}</p>`)}`;
}
/* ты в жизни: лицо Луны меняет выражение, рядом текст о выбранной ситуации */
const LIVE_BY = {joy:'jupiter', love:'venus', new:'asc', argue:'mercury', angry:'mars', sad:'moon', tired:'sun', duty:'saturn'};
/* наклон бровей, высота бровей, глаза, изгиб рта, ширина рта, рот открыт, румянец, наклон головы */
const FACE = {joy:[-6,-8,1,34,62,26,1,-4], love:[-10,-12,.75,24,46,0,1,8], new:[-4,-14,1.15,10,40,0,.4,-7], argue:[9,-2,1,-4,38,22,.3,5], angry:[24,10,.72,-22,50,0,.9,0], sad:[-24,-2,.7,-24,44,0,.2,-9], tired:[-8,6,.22,-6,34,0,0,10], duty:[6,2,.85,0,46,0,.1,0]};
let liveSel = 'joy', faceNow = null, faceRun = 0;
function faceDraw(v) {
  faceNow = v; const [ba, by, eye, mc, mw, mo, bl, tilt] = v, q = id => document.getElementById(id); if (!q('fmove')) return;
  q('fmove').setAttribute('transform', `rotate(${tilt} 200 200)`);
  for (const [n, x, d] of [[0, 140, 1], [1, 260, -1]]) { q('brow'+n).setAttribute('transform', `translate(${x} ${134+by}) rotate(${ba*d})`); q('eye'+n).setAttribute('ry', 19*eye); q('gl'+n).setAttribute('opacity', eye > .5 ? 1 : 0); q('ck'+n).setAttribute('opacity', bl*.75); }
  q('mouth').setAttribute('d', `M${200-mw} ${262-mc*.35}Q200 ${262+mc} ${200+mw} ${262-mc*.35}Q200 ${262+mc+mo*1.8} ${200-mw} ${262-mc*.35}Z`);
}
function faceTo(k) {
  const a = faceNow || FACE[k], b = FACE[k], run = ++faceRun, t0 = performance.now(), T = 420; for (const g of document.querySelectorAll('#face [data-fx]')) g.classList.toggle('on', g.dataset.fx === k);
  if (calm() || document.hidden) return faceDraw(b);
  requestAnimationFrame(function step(t) { if (run !== faceRun) return; const p = Math.max(0, Math.min(1, (t-t0)/T)), e = 1-(1-p)**3; faceDraw(a.map((x, i) => x+(b[i]-x)*e)); if (p < 1) requestAnimationFrame(step); });
}
const faceSvg = () => { const heart = (x, y, z) => `<path transform="translate(${x} ${y}) scale(${z})" d="M0 9C-16-3-10-16 0-8 10-16 16-3 0 9Z"/>`, ray = [...Array(9)].map((_, i) => { const a = (i*40-90)*Math.PI/180; return `<path d="M${200+172*Math.cos(a)} ${200+172*Math.sin(a)}L${200+192*Math.cos(a)} ${200+192*Math.sin(a)}"/>`; }).join('');
  return `<svg id="face" viewBox="0 0 400 400" aria-hidden="true"><defs><radialGradient id="fg" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fffaf5"/><stop offset=".55" stop-color="#ffdcd6"/><stop offset="1" stop-color="#e2788c"/></radialGradient></defs>
  <g data-fx="joy" class="fx ln">${ray}</g><g id="fmove"><circle cx="200" cy="200" r="150" fill="url(#fg)"/><g fill="#e2788c" opacity=".28"><circle cx="292" cy="116" r="17"/><circle cx="104" cy="288" r="12"/><circle cx="316" cy="246" r="9"/><circle cx="182" cy="82" r="9"/></g>
  ${[140, 260].map((x, i) => `<ellipse id="ck${i}" cx="${x+(i ? 20 : -20)}" cy="226" rx="25" ry="15" fill="#ff4d6d"/><path id="brow${i}" d="M-26 4Q0-9 26 4" fill="none" stroke="#8d0a2c" stroke-width="9" stroke-linecap="round"/><ellipse id="eye${i}" cx="${x}" cy="182" rx="13" ry="19" fill="#4d0519"/><circle id="gl${i}" cx="${x+4}" cy="175" r="4" fill="#fff"/>`).join('')}
  <path id="mouth" fill="#8d0a2c" stroke="#8d0a2c" stroke-width="8" stroke-linejoin="round"/>
  <path data-fx="sad" class="fx" d="M272 212Q290 238 272 248 254 238 272 212Z" fill="#fff" stroke="#c4123a" stroke-width="3"/></g>
  <g data-fx="love" class="fx" fill="#ff4d6d">${heart(338, 74, 2.4)}${heart(372, 122, 1.4)}${heart(54, 92, 1.7)}</g>
  <g data-fx="angry" class="fx ln"><path d="M58 70 34 46M88 48 80 16M342 70 366 46M312 48 320 16"/></g>
  <g data-fx="argue" class="fx ln"><path d="M356 236q22 14 0 34M374 218q40 34 0 70"/></g>
  <g data-fx="tired" class="fx ln"><path d="M322 74h26l-26 30h26M362 28h18l-18 22h18"/></g>
  <g data-fx="duty" class="fx ln"><path d="M120 34H280M136 16H264"/></g>
  <g data-fx="new" class="fx ln"><path d="M352 92q24 18 26 48M48 92q-24 18-26 48"/></g></svg>`; };
function liveBox() {
  const L = LIVE[lang], P = C.pts, ks = Object.keys(LIVE_BY), txt = k => P[LIVE_BY[k]] ? `<p>${L[k][P[LIVE_BY[k]].sign]}</p><p class="why">${inP(LIVE_BY[k])}</p>` : `<p>${L.no}</p><button data-go="#chart" data-fix="1">${U.edit}</button>`;
  const tile = (h, k, id) => `<div><h4>${h}</h4><p>${L[k][P[id].sign]}</p></div>`;
  return `<p>${L.p}</p>
  <div class="livb" data-x="1">${ks.map(k => `<button class="${k === liveSel ? '' : 'quiet'}" data-live="${k}" aria-pressed="${k === liveSel}">${L.h[k]}</button>`).join('')}</div>
  <div class="cols livg"><div>${faceSvg()}</div><div class="panel livc" id="livc" aria-live="polite">${ks.map(k => `<div data-lv="${k}" ${k === liveSel ? '' : 'hidden'}><h3>${L.h[k]}</h3>${txt(k)}</div>`).join('')}</div></div>
  <h3 class="livh">${L.m}</h3><p>${L.mp}</p><div class="rich liv3">${tile(L.mh.yes, 'yes', 'moon')}${tile(L.mh.not, 'not', 'sun')}${tile(L.mh.like, 'like', 'venus')}</div>`;
}
function liveSet(k) {
  liveSel = k; for (const b of document.querySelectorAll('[data-live]')) { const on = b.dataset.live === k; b.classList.toggle('quiet', !on); b.setAttribute('aria-pressed', on); }
  for (const x of document.querySelectorAll('#livc [data-lv]')) x.hidden = x.dataset.lv !== k; faceTo(k);
  document.querySelector(`[data-live=${k}]`)?.scrollIntoView({block:'nearest', inline:'center', behavior:calm() ? 'auto' : 'smooth'});
}
/* ты в любви: две Луны сходятся, ссорятся, расстаются */
const HEART_BY = {flirt:'venus', date:'sun', daily:'moon', jeal:'mars', peace:'mercury', fear:'saturn', part:'moon', last:'venus'};
/* для каждой Луны: x, y, наклон, глаза, рот, брови; затем сердце и трещина */
const DUO = {flirt:[125,215,6,1,16,-6, 435,205,-8,1.1,10,-8, .7,0], date:[175,215,4,1,22,-6, 385,215,-4,1,22,-6, 1.3,0], daily:[190,238,10,.8,16,-4, 370,238,-10,.8,16,-4, 1,0], jeal:[110,215,0,.7,-14,20, 445,195,14,1.1,6,-8, .45,0],
  peace:[186,220,14,.3,14,-10, 374,220,-14,.3,14,-10, 1.6,0], fear:[110,220,-4,1.2,-8,-18, 440,215,-6,1,8,-6, .8,0], part:[92,225,-14,.6,-18,-20, 468,225,14,.6,-18,-20, 1.5,1], last:[205,222,8,1,24,-8, 355,222,-8,1,24,-8, 2.1,0]};
let heartSel = 'flirt', duoNow = null, duoRun = 0;
/* маленькая Луна: рисунок и поза [x, y, наклон, глаза, рот, брови] */
const faceMoon = (id, g) => `<g id="${id}"><circle r="80" fill="url(#${g})"/><g fill="#8d0a2c" opacity=".13"><circle cx="46" cy="-44" r="10"/><circle cx="-54" cy="38" r="7"/><circle cx="12" cy="-64" r="6"/></g>${[0, 1].map(i => `<ellipse cx="${i ? 46 : -46}" cy="16" rx="13" ry="8" fill="#ff4d6d" opacity=".6"/><ellipse id="${id}e${i}" cx="${i ? 28 : -28}" cy="-8" rx="8" ry="11" fill="#4d0519"/><path id="${id}b${i}" d="M-14 2Q0-5 14 2" fill="none" stroke="#4d0519" stroke-width="6" stroke-linecap="round"/>`).join('')}<path id="${id}m" fill="none" stroke="#4d0519" stroke-width="7" stroke-linecap="round"/></g>`;
const moonGrad = (id, a, b, c) => `<radialGradient id="${id}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
function moonPose(id, [x, y, t, e, m, b, z = 1]) {
  const q = i => document.getElementById(id+i); q('').setAttribute('transform', `translate(${x} ${y}) rotate(${t}) scale(${z})`); q('m').setAttribute('d', `M-26 ${30-m*.35}Q0 ${30+m} 26 ${30-m*.35}`);
  for (const [i, k] of [[0, 1], [1, -1]]) { q('e'+i).setAttribute('ry', 11*e); q('b'+i).setAttribute('transform', `translate(${-29*k} -37) rotate(${b*k})`); }
}
/* плавный переход между позами */
const poseTo = (from, to, T, draw, alive) => { if (calm() || document.hidden) return draw(to); const t0 = performance.now(); requestAnimationFrame(function step(t) { if (!alive()) return; const p = Math.max(0, Math.min(1, (t-t0)/T)), e = 1-(1-p)**3; draw(from.map((x, i) => x+(to[i]-x)*e)); if (p < 1) requestAnimationFrame(step); }); };
const fxOn = (svg, k) => { for (const g of document.querySelectorAll(svg+' [data-fx]')) g.classList.toggle('on', g.dataset.fx.split(' ').includes(k)); };
function duoDraw(v) {
  duoNow = v; const q = id => document.getElementById(id); if (!q('duo')) return; moonPose('dua', v.slice(0, 6)); moonPose('dub', v.slice(6, 12));
  q('dh').setAttribute('transform', `translate(280 82) scale(${v[12]})`); q('dcr').setAttribute('opacity', v[13]); q('dhl').setAttribute('transform', `translate(${-4*v[13]} 0) rotate(${-9*v[13]})`); q('dhr').setAttribute('transform', `translate(${4*v[13]} 0) rotate(${9*v[13]})`);
}
function duoTo(k) { const run = ++duoRun; fxOn('#duo', k); poseTo(duoNow || DUO[k], DUO[k], 650, duoDraw, () => run === duoRun); }
const duoSvg = () => { const st = (x, y, z) => `<path transform="translate(${x} ${y}) scale(${z})" d="M0-14 3.5-3.5 14 0 3.5 3.5 0 14-3.5 3.5-14 0-3.5-3.5Z"/>`;
  return `<svg id="duo" viewBox="0 0 560 340" aria-hidden="true"><defs>${moonGrad('dg0', '#fffaf5', '#ffdcd6', '#e2788c')}${moonGrad('dg1', '#ffc2ca', '#ff7f95', '#c4123a')}</defs>
  <g data-fx="daily" class="fx dl"><path d="M70 178 280 26 490 178M108 152V326H452V152"/></g><g data-fx="last" class="fx dl"><ellipse cx="280" cy="222" rx="262" ry="60" transform="rotate(-8 280 222)"/></g><g data-fx="flirt" class="fx dl"><path d="M215 170Q280 130 345 165" stroke-dasharray="2 18"/></g>
  <g data-fx="date last flirt" class="fx" fill="#fff0e6">${st(70, 70, 1.2)}${st(500, 60, 1)}${st(150, 36, .7)}${st(410, 34, .8)}</g>${faceMoon('dub', 'dg1')}${faceMoon('dua', 'dg0')}
  <g data-fx="fear" class="fx"><g fill="#8d0a2c" stroke="#ffb3bd" stroke-width="3">${[0, 1, 2, 3, 4].map(i => i%2 ? `<rect x="222" y="${142+i*36}" width="38" height="36"/><rect x="260" y="${142+i*36}" width="64" height="36"/>` : `<rect x="222" y="${142+i*36}" width="64" height="36"/><rect x="286" y="${142+i*36}" width="38" height="36"/>`).join('')}</g></g>
  <g data-fx="jeal" class="fx" fill="#ffd0a8">${st(330, 128, 2.1)}<g fill="#4d0519"><circle cx="325" cy="126" r="2.6"/><circle cx="335" cy="126" r="2.6"/></g></g>
  <g data-fx="part" class="fx" fill="#fff"><path d="M126 226Q138 243 126 250 114 243 126 226Z"/><path d="M436 226Q448 243 436 250 424 243 436 226Z"/></g>
  <g id="dh" fill="#ff4d6d" stroke="#ff4d6d" stroke-width="1.6" stroke-linejoin="round"><path id="dhl" d="M0 24C-46-8-28-44 0-22L-5-6 6 6Z"/><path id="dhr" d="M0 24C46-8 28-44 0-22L-5-6 6 6Z"/><path id="dcr" d="M0-22-5-6 6 6 0 24" fill="none" stroke="#4d0519" stroke-width="4" stroke-linejoin="round"/></g></svg>`; };
/* раздел со сценами: кнопки, картинка и текст о выбранной сцене */
const sceneBox = (L, by, sel, at, pic, tiles, note = '') => { const P = C.pts, ks = Object.keys(by); return `<p>${L.p}</p>
  <div class="livb" data-x="1">${ks.map(k => `<button class="${k === sel ? '' : 'quiet'}" data-${at}="${k}" aria-pressed="${k === sel}">${L.h[k]}</button>`).join('')}</div>
  <div class="cols livg"><div>${pic}</div><div class="panel livc" id="${at}c" aria-live="polite">${ks.map(k => `<div data-lv="${k}" ${k === sel ? '' : 'hidden'}><h3>${L.h[k]}</h3><p>${L[k][P[by[k]].sign]}</p><p class="why">${inP(by[k])}</p></div>`).join('')}</div></div>
  <h3 class="livh">${L.m}</h3><div class="rich liv3">${tiles.map(([k, id]) => `<div><h4>${L.mh[k]}</h4><p>${L[k][P[id].sign]}</p></div>`).join('')}</div>${note ? `<p>${note}</p>` : ''}`; };
function scenePick(at, k) {
  for (const b of document.querySelectorAll(`[data-${at}]`)) { const on = b.dataset[at] === k; b.classList.toggle('quiet', !on); b.setAttribute('aria-pressed', on); if (on) b.scrollIntoView({block:'nearest', inline:'center', behavior:calm() ? 'auto' : 'smooth'}); }
  for (const x of document.querySelectorAll(`#${at}c [data-lv]`)) x.hidden = x.dataset.lv !== k;
}
const heartBox = () => sceneBox(HEART[lang], HEART_BY, heartSel, 'heart', duoSvg(), [['say', 'moon'], ['ask', 'saturn']]);
function heartSet(k) { heartSel = k; scenePick('heart', k); duoTo(k); }
/* ты и деньги: Луна и копилка */
const PURSE_BY = {earn:'sun', spend:'venus', save:'saturn', want:'mars', low:'moon', ask:'mercury', luck:'jupiter', share:'venus'};
/* поза Луны и сколько монет в копилке */
const PUR = {earn:[140,215,8,1,20,-6, .5], spend:[140,215,-6,1.05,22,-10, .3], save:[150,215,4,.22,12,-2, 1], want:[150,205,12,1.45,8,-14, .5], low:[130,228,-12,.65,-18,-22, 2/30], ask:[140,225,-4,1,8,4, .4], luck:[140,205,-8,1.1,26,-10, .8], share:[110,215,8,1,20,-6, .6]};
let purseSel = 'earn', purNow = null, purRun = 0;
function purDraw(v) { purNow = v; if (!$('pur')) return; moonPose('pum', v.slice(0, 6)); document.querySelectorAll('#puc>g').forEach((c, i, l) => c.setAttribute('opacity', Math.max(0, Math.min(1, v[6]*l.length-i)))); }
function purTo(k) { const run = ++purRun; fxOn('#pur', k); poseTo(purNow || PUR[k], PUR[k], 650, purDraw, () => run === purRun); }
const purSvg = () => {
  const coin = (x, y, z = 1, d = 0) => `<g transform="translate(${x} ${y}) scale(${z})"><g class="${d ? 'cn' : ''}" ${d ? `style="animation-delay:${d-1}s"` : ''}><circle r="17" fill="#ffd0a8" stroke="#c4123a" stroke-width="3"/><path d="M0-9 2.4-2.4 9 0 2.4 2.4 0 9-2.4 2.4-9 0-2.4-2.4Z" fill="#c4123a"/></g></g>`;
  const pile = [...Array(30)].map((_, i) => { const row = i/5|0, n = i%5; return coin(326+n*30+(row%2 ? -3 : 3), 300-row*26, .95); }).join('');
  const bag = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-26-14H26L31 34H-31Z" fill="#ff7f95" stroke="#fff0e6" stroke-width="3" stroke-linejoin="round"/><path d="M-12-14Q-12-36 0-36 12-36 12-14" fill="none" stroke="#fff0e6" stroke-width="4"/><path d="M0 20C-14 8-8-4 0 3 8-4 14 8 0 20Z" fill="#fff0e6"/></g>`;
  return `<svg id="pur" viewBox="0 0 560 340" aria-hidden="true"><defs>${moonGrad('pg0', '#fffaf5', '#ffdcd6', '#e2788c')}${moonGrad('pg1', '#ffc2ca', '#ff7f95', '#c4123a')}</defs>
  <path d="M318 128Q294 142 294 170V292Q294 324 326 324H446Q478 324 478 292V170Q478 142 454 128Z" fill="#fff0e6" fill-opacity=".1"/><g id="puc">${pile}</g><path d="M318 128Q294 142 294 170V292Q294 324 326 324H446Q478 324 478 292V170Q478 142 454 128ZM312 112H460V128H312ZM312 180V250" fill="none" stroke="#ffb3bd" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
  <g data-fx="earn" class="fx">${coin(352, 66, 1, .1)}${coin(390, 40, 1, .5)}${coin(424, 72, 1, .8)}</g>
  <g data-fx="spend" class="fx">${coin(420, 84, .9)}${coin(452, 52, .8)}${coin(486, 40, .7)}${bag(524, 78)}</g>
  <g data-fx="save" class="fx"><path d="M304 96H468V114H304Z" fill="#c4123a" stroke="#fff0e6" stroke-width="3"/><path d="M370 74V56Q370 38 386 38 402 38 402 56V74" fill="none" stroke="#fff0e6" stroke-width="6"/><rect x="360" y="70" width="52" height="40" rx="8" fill="#ffd0a8" stroke="#c4123a" stroke-width="3"/><circle cx="386" cy="90" r="5" fill="#8d0a2c"/></g>
  <g data-fx="want" class="fx">${bag(272, 74)}<path d="M272 8V20M214 40 224 47M330 40 320 47" stroke="#ffd0a8" stroke-width="5" stroke-linecap="round"/></g>
  <g data-fx="low" class="fx"><path d="M154 232Q166 249 154 256 142 249 154 232Z" fill="#fff"/><path d="M296 176 340 130M296 210 376 130M308 164Q322 160 324 146M300 192Q340 186 350 154" fill="none" stroke="#ffb3bd" stroke-width="2.5"/></g>
  <g data-fx="ask" class="fx"><path d="M196 40H288Q306 40 306 58V92Q306 110 288 110H222L196 134 202 110H196Q178 110 178 92V58Q178 40 196 40Z" fill="#fff0e6"/>${coin(222, 75, .95)}<path d="M252 75H284M268 59V91" stroke="#c4123a" stroke-width="7" stroke-linecap="round"/></g>
  <g data-fx="luck" class="fx"><g transform="translate(386 58)" fill="#ff9fb0">${[45, 135, 225, 315].map(a => `<path transform="rotate(${a})" d="M0-2C-20-14-14-38 0-28 14-38 20-14 0-2Z"/>`).join('')}<path d="M0 2Q6 26 20 34" fill="none" stroke="#ff9fb0" stroke-width="5" stroke-linecap="round"/></g>${[[318, 60], [456, 56], [500, 110], [258, 100]].map(([x, y]) => `<path transform="translate(${x} ${y})" fill="#fff0e6" d="M0-14 3.5-3.5 14 0 3.5 3.5 0 14-3.5 3.5-14 0-3.5-3.5Z"/>`).join('')}</g>
  <g data-fx="share" class="fx"><g transform="translate(232 262) scale(.62)">${faceMoon('pus', 'pg1')}</g><path transform="translate(214 128) scale(1.5)" d="M0 9C-16-3-10-16 0-8 10-16 16-3 0 9Z" fill="#ff4d6d"/></g>${faceMoon('pum', 'pg0')}</svg>`; };
const purseBox = () => sceneBox(PURSE[lang], PURSE_BY, purseSel, 'purse', purSvg(), [['rule', 'saturn'], ['week', 'mercury']], PURSE[lang].note);
function purseSet(k) { purseSel = k; scenePick('purse', k); purTo(k); }
/* ты и семья: три Луны разного роста */
const KIN_BY = {child:'mercury', mom:'moon', dad:'sun', sib:'mars', table:'venus', bound:'saturn', kids:'jupiter', nest:'moon'};
/* ты, первая и вторая Луна: x, y, наклон, глаза, рот, брови, размер */
const KN = {
  child:[280,262,0,1.1,24,-10,.62, 128,205,8,1,18,-6,1, 432,205,-8,1,18,-6,1], mom:[330,248,-16,.35,16,-8,.66, 212,205,10,.35,18,-8,1.12, 520,300,0,1,10,0,0],
  dad:[214,252,8,1.15,22,-10,.66, 40,300,0,1,10,0,0, 344,200,-6,1,18,-6,1.18], sib:[180,226,10,1,-10,18,.88, 382,226,-10,1,-10,18,.88, 280,330,0,1,10,0,0],
  table:[280,112,0,1,24,-8,.86, 128,172,10,1,20,-6,.86, 432,172,-10,1,20,-6,.86], bound:[118,215,0,1,8,2,.95, 372,190,-4,1.1,-4,-12,.72, 480,242,-10,1,2,-12,.72],
  kids:[142,205,8,1,24,-8,1.08, 326,262,-10,1.1,26,-10,.56, 442,248,-14,1.1,24,-10,.56], nest:[280,238,0,.16,16,-2,.98, 120,340,0,1,10,0,0, 440,340,0,1,10,0,0]};
let kinSel = 'child', kinNow = null, kinRun = 0;
function kinDraw(v) { kinNow = v; if (!$('kinp')) return; ['kna', 'knb', 'knc'].forEach((id, i) => { const p = v.slice(i*7, i*7+7); moonPose(id, p); $(id).setAttribute('opacity', p[6] < .1 ? 0 : 1); }); }
function kinTo(k) { const run = ++kinRun; fxOn('#kinp', k); poseTo(kinNow || KN[k], KN[k], 650, kinDraw, () => run === kinRun); }
const kinSvg = () => {
  const heart = (x, y, z, f = '#ff9fb0') => `<path transform="translate(${x} ${y}) scale(${z})" d="M0 9C-16-3-10-16 0-8 10-16 16-3 0 9Z" fill="${f}"/>`, star = (x, y, z) => `<path transform="translate(${x} ${y}) scale(${z})" fill="#fff0e6" d="M0-14 3.5-3.5 14 0 3.5 3.5 0 14-3.5 3.5-14 0-3.5-3.5Z"/>`;
  const ball = (x, y, f) => `<path d="M${x} ${y+30}Q${x-10} ${y+70} ${x+4} ${y+112}" fill="none" stroke="#fff0e6" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="25" ry="30" fill="${f}" stroke="#fff0e6" stroke-width="3"/><path d="M${x-10} ${y-12}q4-9 11-9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
  return `<svg id="kinp" viewBox="0 0 560 340" aria-hidden="true"><defs>${moonGrad('kg0', '#fffaf5', '#ffdcd6', '#e2788c')}${moonGrad('kg1', '#ffd3d9', '#ff9fb0', '#c4486a')}${moonGrad('kg2', '#fff0dc', '#ffd0a8', '#d9774e')}</defs>
  <g data-fx="nest" class="fx dl"><path d="M96 170 280 22 464 170M136 142V326H424V142"/><path d="M388 104V52H416V128"/></g><g data-fx="nest" class="fx">${heart(402, 30, 1.1)}${heart(430, 8, .7)}${star(60, 70, 1)}${star(500, 60, .8)}</g>
  <g data-fx="child" class="fx">${ball(250, 66, '#ff4d6d')}${ball(306, 54, '#ffd0a8')}</g>
  ${faceMoon('knb', 'kg1')}${faceMoon('knc', 'kg2')}${faceMoon('kna', 'kg0')}
  <g data-fx="mom" class="fx">${heart(300, 118, 2, '#ff4d6d')}${heart(352, 146, 1.1)}${heart(98, 110, 1.2)}</g>
  <g data-fx="dad" class="fx">${star(204, 144, 1.6)}${star(150, 176, .8)}${star(468, 90, 1)}</g>
  <g data-fx="sib" class="fx"><path d="M292 92 258 156H282L268 214 308 140H282Z" fill="#ffd0a8" stroke="#fff0e6" stroke-width="3" stroke-linejoin="round"/></g>
  <g data-fx="table" class="fx"><path d="M56 252H504V276H56Z" fill="#fff0e6"/><path d="M56 276H504L494 326H66Z" fill="#ffb3bd"/><path d="M246 212H314V252H246Z" fill="#ff4d6d" stroke="#fff0e6" stroke-width="3"/><path d="M246 226q9 12 17 0 9 12 17 0 9 12 17 0 9 12 17 0" fill="none" stroke="#fff0e6" stroke-width="4"/>${[262, 280, 298].map(x => `<path d="M${x} 212V196" stroke="#fff0e6" stroke-width="4"/><path d="M${x} 193q-6-7 0-15 6 8 0 15Z" fill="#ffd0a8"/>`).join('')}<ellipse cx="140" cy="250" rx="34" ry="7" fill="#c4123a"/><ellipse cx="420" cy="250" rx="34" ry="7" fill="#c4123a"/></g>
  <g data-fx="bound" class="fx" fill="#fff0e6" stroke="#8d0a2c" stroke-width="3" stroke-linejoin="round"><path d="M212 236H316V250H212ZM212 284H316V298H212Z"/>${[220, 252, 284].map(x => `<path d="M${x} 326V206L${x+12} 190 ${x+24} 206V326Z"/>`).join('')}</g>
  <g data-fx="kids" class="fx"><path d="M446 208Q420 150 392 104" fill="none" stroke="#fff0e6" stroke-width="3"/><path d="M392 104 352 74 374 24 416 58Z" fill="#ff4d6d" stroke="#fff0e6" stroke-width="3" stroke-linejoin="round"/><path d="M392 104 374 24M352 74 416 58" stroke="#fff0e6" stroke-width="2.5"/>${star(500, 80, .9)}${star(262, 70, 1)}</g></svg>`; };
const kinBox = () => sceneBox(KIN[lang], KIN_BY, kinSel, 'kin', kinSvg(), [['say', 'mercury'], ['rite', 'venus']], KIN[lang].note);
function kinSet(k) { kinSel = k; scenePick('kin', k); kinTo(k); }
/* год, день и час рождения */
function birthBox() {
  const R = PORT[lang], p = person(), y = eastYear(p.date), dn = +p.date.slice(8), w = R.wd[new Date(p.date+'T12:00:00Z').getUTCDay()], two = n => String(n).padStart(2, '0'), box = (h, w, t) => `<div><h3>${h}</h3>${t.map(x => `<p>${x}</p>`).join('')}${w ? `<p class="why">${w}</p>` : ''}</div>`;
  let hour = box(R.hour, '', [R.nohour]), more = '';
  if (C.known) {
    const n = eastHour(p.time), [H, M] = p.time.split(':').map(Number); hour = box(R.hr(R.an[n]), R.hrw(two((n*2+23)%24)+':00', two((n*2+1)%24)+':00'), [R.ht[n]]);
    const all = [-120, -60, 0, 60, 120].map(m => { const t = H*60+M+m; if (t < 0 || t > 1439) return null; const time = two(Math.floor(t/60))+':'+two(t%60); return {m, time, s:Math.floor(natal({...p, time}, system).h.asc/30)}; }).filter(Boolean), own = all.find(x => !x.m), sg = all.filter(x => x === own || (x.s !== own.s && all.find(z => z.s === x.s) === x));
    more = `<h3 class="gap">${R.shift}</h3><p>${R.shiftp}</p><ul class="list">${sg.map(x => `<li><b>${R.at(x.time)}: ${NAMES.asc} ${SIGN_IN[x.s]}.</b> ${IN_SIGN.asc[x.s].text}</li>`).join('')}</ul>`;
  }
  const a = Math.floor(lonOf('moon', A.MakeTime(localToUTC(p.date, '00:00', p.tz)))/30), b = Math.floor(lonOf('moon', A.MakeTime(localToUTC(p.date, '23:59', p.tz)))/30);
  return `<p>${R.b_p}</p><div class="fine">${box(R.yr(R.an[y.an], R.el[y.el]), R.yrw(y.year), [R.ant[y.an], R.elt[y.el], ...(y.early ? [R.early] : [])])}${box(R.dy(w[0], dn), '', [w[1], R.num[dn-1]])}${hour}</div>${a !== b ? `<p>${R.mshift(SIGN_IN[a], SIGN_IN[b])}</p>` : ''}${more}`;
}
/* кто подходит */
function mateBox() {
  const R = PORT[lang], P = C.pts, it = (h, y, t) => `<div class="chap"><h3>${h}</h3><div>${t}${y ? `<p class="why">${y}</p>` : ''}</div></div>`; if (ageOf(person()) < 18) return `<p>${R.m18}</p>`;
  const type = s => `<p>${R.type[s][0]}</p><p><span class="lab">${R.close}</span>${R.type[s][1]}</p><p><span class="lab">${R.hard}</span>${R.type[s][2]}</p>`, f = foreignSigns(C), lv = foreignLevel(f); let out = `<p>${R.m_p}</p>`;
  if (C.known) {
    const s = cuspSign(7), r = RULER[s], inn = Object.keys(R.p7).filter(k => P[k]?.house === 7);
    out += it(R.who, `${R.dsc} ${SIGN_IN[s]}, ${R.rul7(NAMES[r])}`, type(s)+`<p>${PARTNER[s]}</p>`)+(inn.length ? it(R.in7, '', inn.map(k => `<p>${R.p7[k]}</p>`).join('')) : '')+it(R.meet, inP(r), `<p>${R.place[P[r].house-1]}</p>`);
  } else out += `<p>${R.m0}</p>`;
  out += it(R.whov, inP('venus'), type(P.venus.sign))+it(R.spark, inP('mars'), `<p>${IN_SIGN.mars[P.mars.sign].plus}. ${IN_SIGN.mars[P.mars.sign].text}</p>`)+it(R.home, inP('moon'), `<p>${IN_SIGN.moon[P.moon.sign].text}</p>`);
  return out+it(R.f, '', `<div class="meter" role="img" aria-label="${lv} / 3">${[1, 2, 3].map(i => `<i class="${i <= lv ? 'on' : ''}"></i>`).join('')}</div><p><b>${R.flv[lv]}</b></p>${f.length ? `<ul class="list">${f.map(([k]) => `<li>${up1(R.fr[k])}</li>`).join('')}</ul>` : ''}<p class="why">${R.fn}</p>`);
}
/* дневная или ночная карта: небо поворачивается, под картинкой четыре роли */
let sectSel = 'light', sectFlip = false;
const sectPick = () => { const S = sectOf(C), day = S.day !== sectFlip; return {S, day, R:sectRoles(day)}; };
const sectCard = () => { const X = SECT[lang], {day, R} = sectPick(), k = R[sectSel], [t, tip] = X.t[sectSel === 'test' ? k+'T' : k]; return `<h3>${X.c[sectSel]}: ${NAMES[k]}</h3><p>${t}</p><p><b>${LIFE[lang].tip}.</b> ${tip}</p><p><b>${X.yours}.</b> ${NAMES[k]} ${SIGN_IN[C.pts[k].sign]}, ${U.hN(C.pts[k].house)}. ${signLine(k)}${hs(k)}</p>`; };
const sectTop = () => { const X = SECT[lang], {S, day} = sectPick(), [h, t, tip] = day ? X.d : X.n; return `<p class="lab">${sectFlip ? X.other : S.day ? X.day : X.night}</p><h3>${h}</h3><p>${t}</p><p>${tip}</p><p class="src">${X.sleep}</p>${S.edge ? `<p><b>${X.edge}</b></p>` : ''}<button type="button" class="quiet" data-sect="flip">${sectFlip ? X.back : X.flip}</button>`; };
const sectBtns = () => { const X = SECT[lang], {R} = sectPick(); return Object.keys(R).map(k => `<button type="button" class="srole" data-sect="${k}" aria-pressed="${k === sectSel}"><span class="ic">${glyph(PG[R[k]])}</span><b>${X.c[k]}</b><small>${NAMES[R[k]]}</small></button>`).join(''); };
const sectSvg = () => `<svg id="sectp" viewBox="0 0 640 400" aria-hidden="true" class="${sectPick().day ? 'day' : ''}"><defs><clipPath id="sclip"><rect width="640" height="400" rx="28"/></clipPath><linearGradient id="sday" x2="0" y2="1"><stop stop-color="#ff8fa3"/><stop offset="1" stop-color="#ffe3d3"/></linearGradient><linearGradient id="snig" x2="0" y2="1"><stop stop-color="#1f020b"/><stop offset="1" stop-color="#7a0a29"/></linearGradient></defs><g clip-path="url(#sclip)"><rect width="640" height="400" fill="url(#snig)"/><g class="sst">${STARS.slice(0, 40).map(q => `<circle cx="${q[0].toFixed(0)}" cy="${(q[1]*.8).toFixed(0)}" r="${q[2]}" fill="#fff0e6"/>`).join('')}</g><rect class="sdl" width="640" height="400" fill="url(#sday)"/><g class="sturn"><g transform="translate(320 120)"><g class="sup">${rays(0, 0, 62, 92, 20, '#ff4d6d')}${ci(0, 0, 58, '#fff0e6', '#ff4d6d', 4)}${face(0, 0, 1.9)}</g></g><g transform="translate(320 480)"><g class="sup"><circle r="58" fill="#fff0e6"/><circle cx="24" cy="-22" r="9" fill="#f3c9c4"/><circle cx="-30" cy="24" r="7" fill="#f3c9c4"/>${face(0, 0, 1.9)}</g></g></g><path d="M0 306q90-46 190-18t190 2 260-6v116H0z" fill="#8d0a2c"/><path d="M0 344q120-36 260-8t380-14v78H0z" fill="#5a0620"/><g fill="#4d0519"><path d="M96 312v-44l30-24 30 24v44z"/><path d="M500 318l22-70 22 70z"/><path d="M534 322l16-50 16 50z"/></g><path class="swin" d="M116 282h20v18h-20z"/></g></svg>`;
function sectBox() { const X = SECT[lang]; if (!C.known) return `<p>${X.no}</p><button data-go="#chart" data-fix="1">${U.edit}</button>`; sectFlip = false; return `<p>${X.p}</p><div class="cols livg"><div>${sectSvg()}</div><div class="panel livc" id="secttop" aria-live="polite">${sectTop()}</div></div><div class="sroles" id="sectb">${sectBtns()}</div><div class="panel wide" id="sectc" aria-live="polite">${sectCard()}</div><p class="src">${X.from}</p>`; }
function sectSet(k) { if (k === 'flip') sectFlip = !sectFlip; else sectSel = k; $('sectp').classList.toggle('day', sectPick().day); if (k === 'flip') $('secttop').innerHTML = sectTop(); $('sectb').innerHTML = sectBtns(); $('sectc').innerHTML = sectCard(); document.querySelector(`[data-sect="${k}"]`).focus({preventScroll:true}); }

/* самая сильная планета: столбики по местам, сильнейшая в короне */
let mightSel = null;
const mightSvg = R => { const hi = Math.max(...R.map(x => x.s)), lo = Math.min(...R.map(x => x.s)), H = x => 60+(hi === lo ? .5 : (x.s-lo)/(hi-lo))*170; return `<svg id="mightp" viewBox="0 0 700 380" aria-hidden="true">${STARS.slice(0, 26).map(q => `<circle cx="${(q[0]*1.08).toFixed(0)}" cy="${(q[1]*.6).toFixed(0)}" r="${q[2]}" fill="#ffd3d3" opacity=".7"/>`).join('')}${MIGHT_K.map((k, i) => { const x = R.find(q => q.k === k), h = H(x), n = R.indexOf(x), X = 50+i*100, y = 350-h; return `<g class="mcol${k === mightSel ? ' on' : ''}" data-might="${k}"><rect x="${X-48}" y="60" width="96" height="320" fill="#fff" fill-opacity="0"/><rect class="mbar" x="${X-34}" y="${y.toFixed(0)}" width="68" height="${(h+22).toFixed(0)}" rx="16"/><circle class="mdisc" cx="${X}" cy="${(y-8).toFixed(0)}" r="34"/><path d="${PG[k]}" transform="translate(${X-19} ${(y-27).toFixed(1)}) scale(1.6)" class="mgl"/>${n ? '' : `<path d="M${X-26} ${(y-46).toFixed(0)}l-5-30 17 13 14-21 14 21 17-13-5 30z" fill="#ffe08a" stroke="#b80f34" stroke-width="3" stroke-linejoin="round"/>`}</g>`; }).join('')}<path d="M0 372h700" stroke="#ffd3d3" stroke-width="4" stroke-linecap="round"/></svg>`; };
const mightCard = R => { const X = MIGHT[lang], n = R.findIndex(x => x.k === mightSel), x = R[n], [h, how, use, low, help] = X.pl[x.k], loud = n === 0 || x.s >= 3 && n < 6, still = n === 6 || x.s <= -2 && n > 0; return `<p class="lab">${n === 0 ? X.best : n === 6 ? X.quiet : X.rank(n+1, 7)}</p><h3>${NAMES[x.k]}: ${low1(h)}</h3>${still ? '' : `<p><b>${X.how}.</b> ${how}</p><p><b>${X.use}.</b> ${use}</p>`}${loud ? '' : `<p><b>${X.low}.</b> ${low}</p><p><b>${X.help}.</b> ${help}</p>`}<h4>${X.why}</h4>${x.w.length ? `<ul class="mwhy">${x.w.slice().sort((a, b) => b[1]-a[1]).map(([r, v]) => `<li class="${v > 0 ? 'up' : 'dn'}"><i aria-hidden="true">${v > 0 ? '+' : '−'}</i><span>${up1(X.w[r])}<span class="fullonly"> (${v > 0 ? '+' : '−'}${Math.abs(v)})</span></span></li>`).join('')}</ul>` : `<p>${X.none}</p>`}`; };
const mightBtns = R => R.map(x => `<button type="button" class="${x.k === mightSel ? '' : 'quiet'}" data-might="${x.k}" aria-pressed="${x.k === mightSel}">${NAMES[x.k]}</button>`).join('');
function mightBox() { const X = MIGHT[lang], R = mightOf(C); mightSel = R[0].k; return `<p>${X.p}</p>${C.known ? '' : `<p><b>${X.notime}</b></p>`}<div class="livb" data-x="1" id="mightb">${mightBtns(R)}</div><div id="mightw">${mightSvg(R)}</div><div class="panel wide" id="mightc" aria-live="polite">${mightCard(R)}</div><p class="src">${X.from}</p>`; }
function mightSet(k) { mightSel = k; const R = mightOf(C); $('mightw').innerHTML = mightSvg(R); $('mightc').innerHTML = mightCard(R); for (const b of $('mightb').children) { const on = b.dataset.might === k; b.classList.toggle('quiet', !on); b.setAttribute('aria-pressed', on); if (on) b.scrollIntoView({block:'nearest', inline:'center', behavior:calm() ? 'auto' : 'smooth'}); } }

/* вся картина */
const wholeSay = k => { const X = SIMP[lang], q = C.pts[k]; return X.who[k] ? `${X.who[k]} ${X.how[q.sign]}${q.house ? `, ${X.most} ${X.wh[q.house-1]}` : ''}` : WHOLE[lang].small[k]; };
function wholeBox() {
  const W0 = WHOLE[lang], X = SIMP[lang], top = l => l.indexOf(Math.max(...l)), e = top(C.el), m = top(C.mo), a = topLink(), low = C.el.map((v, i) => v/C.elSum <= .08 ? i : -1).filter(i => i >= 0), pc = v => Math.round(v/C.elSum*100);
  const row = k => { const q = C.pts[k], s = IN_SIGN[k]?.[q.sign], ho = q.house && k !== 'asc' && k !== 'mc' ? q.house : 0; return `<details class="cusp"><summary><span class="ic">${glyph(PG[k])}</span><span><b>${NAMES[k]} ${SIGN_IN[q.sign]}${ho ? ', '+U.hN(ho) : ''}</b><small>${wholeSay(k)}</small></span></summary><div><p>${signLine(k)}</p>${s?.plus ? `<p><b>${W0.gift}.</b> ${up1(s.plus)}.</p><p><b>${W0.cost}.</b> ${up1(s.minus)}.</p>` : ''}${ho ? `<p><b>${W0.house}: ${HOUSE[ho-1]}.</b>${hs(k)}</p>` : ''}${q.retro && k !== 'node' && k !== 'lilith' ? `<p>${W0.back}</p>` : ''}<p class="when">${posT(q)}</p></div></details>`; };
  return `<p>${W0.p}</p>${C.known ? '' : `<p>${W0.nohouse}</p>`}<div class="cusps whole">${Object.keys(C.pts).map(row).join('')}</div><h3 class="gap">${W0.in}</h3><p class="big">${['sun','moon'].map(k => wholeSay(k)+'.').join(' ')}</p><ul class="list">${C.known ? (q => `<li><b>${q ? SECT[lang].day : SECT[lang].night}.</b> ${(q ? SECT[lang].d : SECT[lang].n)[1]}</li>`)(sectOf(C).day) : ''}<li><b>${MIGHT[lang].best}: ${NAMES[mightOf(C)[0].k]}.</b> ${MIGHT[lang].pl[mightOf(C)[0].k][1]}</li><li><b>${W0.main}${low1(ELS[e])}, ${pc(C.el[e])}%.</b> ${EL_HI[e]}</li>${low.length ? `<li><b>${W0.less}${low.map(i => low1(ELS[i])).join(', ')}.</b> ${low.map(i => EL_LO[i]).join(' ')}</li>` : ''}<li><b>${W0.act}${low1(X.mo[m][0])}.</b> ${X.mo[m][1]}</li>${C.known ? `<li><b>${W0.zone}${HOUSE[fullHouse()]}.</b></li>` : ''}${a ? `<li><b>${W0.link}${NAMES[a.a]} + ${NAMES[a.b]}.</b> ${aspText(a).t}</li>` : ''}</ul>`;
}
function readingView() {
  if (!person()) { $('reading').innerHTML = need(); return; }
  const k = C.known, el = C.el.map(x => x/C.elSum), hi = el.indexOf(Math.max(...el)), lo = el.map((x,i)=>x<=.08?i:-1).filter(i=>i>=0), desc = k && (C.pts.asc.sign+6)%12, ru = k && RULER[C.pts.asc.sign];
  const D = DEEP[lang], ev = e => e.a ? aspName(e.a) : inP(e.k), all = deepTraits(C), strong = all.filter(t => t.ev.length > 1), n = Math.max(6, Math.min(12, strong.length)), wh = C.system === 'whole' || C.polar;
  const trait = t => { const [h, good, cost, tip] = D.traits[t.i]; return `<div class="trait"><h3>${h}</h3><p>${good}</p><p><span class="lab">${D.cost}</span>${cost}</p><p><span class="lab">${D.tip}</span>${tip}</p><p class="why"><b>${t.ev.length > 1 ? D.seen(t.ev.length) : D.hint}</b>. ${t.ev.map(ev).join('; ')}</p></div>`; };
  const cusp = i => { const s = cuspSign(i+1), dg = C.cusps[i]%30, r = RULER[s], rh = C.pts[r].house, inn = Object.keys(C.pts).filter(x => x !== 'asc' && x !== 'mc' && C.pts[x].house === i+1); return `<details class="cusp" ${i ? '' : 'open'}><summary><span class="ic">${i+1}</span><span><b>${up1(HOUSE[i])}</b><small>${SIGNS[s]}${wh ? '' : ' '+posT({sign:s, deg:dg}).split(' ').pop()}</small></span></summary><div><p>${D.cusps[i][s]}</p><p>${D.ruler(NAMES[r], SIGN_IN[C.pts[r].sign], U.hN(rh))} ${rh === i+1 ? D.own : D.via[rh-1]}</p>${!wh && dg >= 27 ? `<p>${D.late}</p>` : !wh && dg < 2 ? `<p>${D.early}</p>` : ''}${inn.length ? `<h4>${D.inside}</h4>${inn.map(x => `<p><b>${NAMES[x]} ${SIGN_IN[C.pts[x].sign]}.</b> ${IN_HOUSE[x]?.[i] || ''}</p>`).join('')}` : `<p class="why">${D.empty}</p>`}<div class="ai" ${sample ? '' : 'hidden'}><button class="quiet" data-about="${up1(U.hN(i+1))}, ${HOUSE[i]}: ${SIGNS[s]}">${CHAT[lang].about}</button></div></div></details>`; };
  const secs = [
  ['core',null,portrait()],
  ['live',null,liveBox()],
  ['birth',null,birthBox()],
  ['sect',null,sectBox()],
  ['might',null,mightBox()],
  ['char',null,`<p>${D.char_p}</p><div class="traits">${all.slice(0, n).map(trait).join('')}</div>${all.length > n ? `<details class="rest"><summary>${D.more}</summary><div class="traits">${all.slice(n).map(trait).join('')}</div></details>` : ''}`],
  ['both',11,`<h3>${U.plus}</h3><ul class="list">${traits('plus').map(x=>li(x.t,x.y)).join('')}</ul><h3 style="margin-top:34px">${U.minus}</h3><ul class="list">${traits('minus').map(x=>li(x.t,x.y)).join('')}</ul>`],
  ['heart',null,heartBox()],
  ['mate',null,mateBox()],
  ['purse',null,purseBox()],
  ['kin',null,kinBox()],
  ['tend',null,`<p>${U.tend_p}</p><div class="cols">${tend().map(t=>`<div><div class="tend"><b>${t.n}</b><span>${U.conf(t.fs.length)}</span></div><div class="bar"><i style="width:${t.v}%"></i></div><p>${t.v>=42?t.hi:t.fs.length?U.mid:t.lo}<br><span class="why">${t.fs.map(f=>f.l).join('; ')}</span></p></div>`).join('')}</div>`],
  ['cusp',null,k ? `<p>${D.cusp_p}</p><div class="cusps">${Array.from({length:12}, (_, i) => cusp(i)).join('')}</div>` : `<p>${D.cusp0}</p><button data-go="#chart" data-fix="1">${U.edit}</button>`],
  ['love',6,`<ul class="list">${li(IN_SIGN.venus[C.pts.venus.sign].text+hs('venus'),inP('venus'))}${li(IN_SIGN.mars[C.pts.mars.sign].text+hs('mars'),inP('mars'))}${k?li(PARTNER[desc],U.desc+' '+SIGN_IN[desc]):''}${li(U.fight+low1(IN_SIGN.moon[C.pts.moon.sign].minus)+'.',inP('moon'))}</ul>`],
  ['money',10,`<ul class="list">${k?li(MONEY[cuspSign(2)],U.hN(2)+' '+SIGN_IN[cuspSign(2)])+li(U.fields+low1(CAREER[C.pts.mc.sign]),'MC '+SIGN_IN[C.pts.mc.sign]):''}${li(signLine('jupiter')+hs('jupiter'),inP('jupiter'))}${li(IN_SIGN.mars[C.pts.mars.sign].plus+U.best,inP('mars'))}</ul><button data-go="#career" style="margin-top:14px">${U.nav.career}</button>`],
  ['body',8,`<ul class="list">${[...new Set([k?cuspSign(6):null,C.pts.sun.sign,C.pts.moon.sign,k?C.pts.asc.sign:null].filter(x=>x!=null))].map(s=>li(BODY_SIGN[s][1],`${SIGNS[s]}: ${BODY_SIGN[s][0]}`)).join('')}</ul><div style="margin-top:20px">${ELS.map((e,i)=>`<div class="tend"><b>${e}</b><span>${Math.round(el[i]*100)}%</span></div><div class="bar"><i style="width:${el[i]*100}%"></i></div>`).join('')}<p>${EL_HI[hi]} ${lo.map(i=>EL_LO[i]).join(' ')}</p></div><p class="why">${U.health}</p>`],
  ['shadow',15,`<ul class="list">${li(S_SIGN[C.pts.saturn.sign]+hs('saturn'),inP('saturn'))}${li(LILITH[C.pts.lilith.sign],inP('lilith'))}${k?li(IN_HOUSE.pluto[C.pts.pluto.house-1],U.inH(NAMES.pluto,C.pts.pluto.house)):''}${k&&C.pts.chiron?li(IN_HOUSE.chiron[C.pts.chiron.house-1],U.inH(NAMES.chiron,C.pts.chiron.house)):''}</ul>`],
  ['path',17,`<ul class="list">${li(U.growp(NODE_SIGN[C.pts.node.sign])+(k?' '+IN_HOUSE.node[C.pts.node.house-1]:''),inP('node'))}${k?li(U.rul(NAMES[ru],T[ru],HOUSE[C.pts[ru].house-1]),U.rulw):''}</ul>`],
  ['fine',null,`<p>${D.fine_p}</p><div class="fine">${fineDetails(C, D, U).map(([h, t, y]) => `<div>${y ? `<span class="lab">${y}</span>` : ''}<h3>${h}</h3><p>${t}</p></div>`).join('')}</div>`],
  ['whole',null,wholeBox()]];
  const ttl = id => ({core:PORT[lang].h, live:LIVE[lang].nav, heart:HEART[lang].nav, purse:PURSE[lang].nav, kin:KIN[lang].nav, birth:PORT[lang].b, mate:PORT[lang].m, whole:WHOLE[lang].h, sect:SECT[lang].nav, might:MIGHT[lang].nav})[id] || U.sec[id] || D[id];
  $('reading').innerHTML = `<div class="band" style="padding-bottom:24px"><h1>${U.you(esc(person().name))}</h1><div class="row" style="margin:0 0 18px">${modeBox()}<button class="quiet" data-exp="all">${EXP[lang].open}</button></div><div class="scroll">${secs.map(s=>`<a href="#reading" data-sec="${s[0]}">${ttl(s[0])}</a>`).join('')}</div></div>` + secs.map(([id,n,body],i) => `<div class="band ${id === 'kin' ? 'ruby' : id === 'sect' ? 'blush' : id === 'might' ? 'ruby' : ['blush','','ruby',''][(i > 4 ? i-2 : i)%4]}" id="s-${id}">${READ_OPEN.includes(id) ? `<h2>${ttl(id)}</h2>` : `<details class="fold"><summary><h2>${ttl(id)}</h2></summary>`}${n===null?body:`<div class="pic ${i%2?'flip':''}"><div>${body}</div>${art(n)}</div>`}${id === 'whole' || (id === 'mate' && ageOf(person()) < 18) ? '' : aiBox(`data-deep="${ttl(id)}"`,U.deep)}${READ_OPEN.includes(id) ? '' : '</details>'}</div>`).join('');
  faceNow = duoNow = purNow = null; faceTo(liveSel); duoTo(heartSel); moonPose('pus', [0, 0, -8, 1, 20, -6]); purTo(purseSel); kinNow = null; kinTo(kinSel);
}

/* карьера */
const RG = ['jupiter','mercury','moon','venus','mars','saturn','uranus','jupiter','venus','sun','saturn','mars','neptune','jupiter','pluto','moon','mars','moon'];
let allRoles = false;
/* подробности: заголовок и текст, плиткой или столбиком */
const rich = (rows, cls = '') => `<div class="rich ${cls}">${rows.map(([k, t]) => `<div><h4>${MORE[lang].lab[k]}</h4><p>${t}</p></div>`).join('')}</div>`;
/* два вида текста: простой и подробный */
const two = (easy, full, t = 'p') => `<${t} class="easy">${easy}</${t}><${t} class="fullonly">${full}</${t}>`;
let orbSel = null, kStep = 0, kZone = null, monSel = 0;
const voteRow = (r, votes) => `<div class="row"><button class="quiet v" data-vote="${r.i}" data-v="1" aria-pressed="${votes[r.i]===1}">${U.yes}</button><button class="quiet v" data-vote="${r.i}" data-v="-1" aria-pressed="${votes[r.i]===-1}">${U.no}</button><button data-route="${r.i}">${U.choose}</button></div>`;
const roleWhy = r => r.why.length ? `<p class="why" data-q="${esc(r.n)}">${r.why.slice(0,4).join('; ')}</p>` : '';
function orbSvg(R) {
  const P = orbPlaces(R); let s = [130, 220, 310].map(r => ci(350, 350, r, 'none', '#fff0e6', 1).replace('/>', ' stroke-opacity=".25" stroke-dasharray="3 9"/>')).join('')+rays(350, 350, 52, 84, 24, '#ffb3bd')+ci(350, 350, 56, CR, '#fff0e6', 3)+face(350, 350, 1.7);
  P.forEach((p, n) => { const on = p.r.i === orbSel; s += `<g class="orbit${on ? ' on' : ''}${n < 3 ? ' top' : ''}" data-orb="${p.r.i}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${n+1}. ${esc(p.r.n)}"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.s.toFixed(1)}"/><text x="${p.x.toFixed(1)}" y="${(p.y+p.s*.3).toFixed(1)}" font-size="${(p.s*.86).toFixed(0)}">${n+1}</text></g>`; });
  return `<svg viewBox="0 0 700 700" role="group" aria-label="${EASY[lang].orb}">${s}</svg>`;
}
const orbCard = (R, votes) => { const X = EASY[lang], n = R.findIndex(r => r.i === orbSel), r = R[n]; return `<p class="lab">${X.place(n+1, R.length)}</p><h2>${r.n}</h2><p>${r.like}</p><p><b>${X.roles}</b>${r.r}.</p>${rich([['day', MORE[lang].car[r.i][0]], ['easy', MORE[lang].car[r.i][1]], ['hard', MORE[lang].car[r.i][2]]], 'one')}${roleWhy(r)}${voteRow(r, votes)}`; };
function orbSet(i) { const v = load('votes:'+person().id, {}), R = careerRank(C, v), f = document.activeElement?.closest?.('[data-orb]'); orbSel = i; $('orb').innerHTML = orbSvg(R); $('orbc').innerHTML = orbCard(R, v); if (f) $('orb').querySelector(`[data-orb="${i}"]`).focus({preventScroll:true}); }
/* карма: дорога в четыре шага и полосы трудных зон */
const kSteps = () => { const K = KARMA[lang], p = C.pts, s = (p.node.sign+6)%12, h = p.node.house ? (p.node.house+5)%12 : null; const [story, love, work, fear, grow, first] = MORE[lang].kar[s]; return [[0, K.south[s][1]+'.', [['story', story]]], [1, K.south[s][2]+'.', [['love', love], ['work', work], ['fear', fear]]], h == null ? null : [2, K.house[h], []], [3, `${up1(NODE_SIGN[p.node.sign])}.${p.node.house ? ' '+IN_HOUSE.node[p.node.house-1] : ''}`, [['grow', grow], ['try', first]]]].filter(Boolean); };
function kPath() {
  const X = EASY[lang], S = kSteps(), n = kStep = Math.min(kStep, S.length-1), [i, t, more] = S[n], ic = [`<svg viewBox="0 0 24 24"><path d="M17 15A8 8 0 0 1 9 4a8 8 0 1 0 8 11z"/></svg>`, `<svg viewBox="0 0 24 24"><path d="M12 12c0-2 3-2 3 0s-3 4-5 2-1-6 2-6 6 3 5 7-7 5-10 2"/></svg>`, `<svg viewBox="0 0 24 24"><path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11zM12 8v4"/></svg>`, `<svg viewBox="0 0 24 24"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>`];
  return `<div class="steps4">${S.map(([j], m) => `<button type="button" data-kstep="${m}" aria-pressed="${m === n}" class="${m <= n ? 'done' : ''}">${ic[j]}<span>${X.steps[j]}</span></button>`).join('')}</div><div class="panel wide" aria-live="polite"><h3>${X.stept[i]}</h3><p class="big">${t}</p>${more.length ? rich(more, 'one') : ''}<div class="row"><button type="button" class="quiet" data-kstep="${n-1}" ${n ? '' : 'disabled'}>${X.prev}</button><button type="button" class="quiet" data-kstep="${n+1}" ${n < S.length-1 ? '' : 'disabled'}>${X.next}</button></div></div>`;
}
const zLevel = s => s < 1 ? 0 : s < 2.6 ? 1 : 2;
const zBars = Z => { const X = EASY[lang], K = KARMA[lang], m = Math.max(3.2, ...Z.map(z => z.s)); return Z.map(z => `<button type="button" class="zbar" data-kzone="${z.k}" aria-pressed="${z.k === kZone}"><span class="tend"><b>${K.zone[z.k][0]}</b><span>${X.lev[zLevel(z.s)]}</span></span><span class="bar"><i style="width:${Math.max(4, z.s/m*100).toFixed(0)}%"></i></span></button>`).join(''); };
/* периоды: простая строка и погода года */
function easyRow(t) {
  const X = EASY[lang], k = trKind(t), s = k === 'help' ? 0 : 1; return `<li><div class="tend"><b>${X.area[t.k]}</b><span class="tag ${k}">${X.kind[k]}</span></div>${X.force[t.tr][s]} ${TR_TIP[t.tr][s]}<span class="when">${X.span(t.start === 0, fmt(t.d0,DM), fmt(t.d1,DM), t.end >= 365)}${X.peak(fmt(t.dp,DM))}</span><details class="whyd"><summary>${X.why}</summary><p>${X.sky(NAMES[t.tr], X.ang[t.asp], NAMES[t.k], low1(X.area[t.k]), t.start === 0)} ${X.trad}</p></details></li>`;
}
function weather(M) {
  const X = EASY[lang], top = Math.max(20, ...M.map(m => Math.max(m.help, m.change+m.effort))), h = v => (v/top*100).toFixed(1), nm = m => fmt(m.d, {month:'long'}), a = M.reduce((x, y) => y.help > x.help ? y : x), b = M.reduce((x, y) => y.effort+y.change > x.effort+x.change ? y : x), m = M[monSel];
  return `<div class="wx">${M.map((m, i) => `<button type="button" data-mon="${i}" aria-pressed="${i === monSel}" aria-label="${up1(fmt(m.d, {month:'long', year:'numeric'}))}. ${X.kind.help}: ${Math.round(m.help)}, ${X.kind.change}: ${Math.round(m.change)}, ${X.kind.effort}: ${Math.round(m.effort)}"><span class="up"><i style="height:${h(m.help)}%"></i></span><b>${fmt(m.d, {month:'short'}).replace('.', '')}</b><span class="dn"><i class="ch" style="height:${h(m.change)}%"></i><i class="ef" style="height:${h(m.effort)}%"></i></span></button>`).join('')}</div>
  <p class="lgw">${['help','change','effort'].map(k => `<span><i class="${k}"></i>${X.kind[k]}</span>`).join('')}</p><p>${a.help ? `${X.best}<b>${nm(a)}</b>. ` : ''}${b.effort+b.change ? `${X.hard}<b>${nm(b)}</b>.` : ''}</p><div aria-live="polite"><h3>${up1(fmt(m.d, {month:'long', year:'numeric'}).replace(/\s?г\.$/, ''))}</h3>${m.list.length ? `<ul class="list">${m.list.map(easyRow).join('')}</ul>` : `<p>${X.nomon}</p>`}</div>`;
}

function careerView() {
  if (!person()) { $('career').innerHTML = need(); return; }
  const id = person().id, votes = load('votes:'+id, {}), route = load('route:'+id, null), R = careerRank(C, votes), ws = C.known ? cuspSign(6) : C.pts.mars.sign, w = WORK[ws];
  const vb = r => voteRow(r, votes), X = EASY[lang]; if (!R.some(r => r.i === orbSel)) orbSel = R[0].i;
  const win = transits(C,new Date(),365).filter(t => ['mc','sun','mercury'].includes(t.k) && (t.asp==='tri'||(t.asp==='conj'&&t.tr==='jupiter')) && t.tr!=='neptune').slice(0,5), ch = route && ROLES[route.i], rest = R.slice(3, allRoles ? 18 : 9);
  $('career').innerHTML = `<div class="band velvet"><div class="panel"><div class="pic"><div><h1>${U.car_h}</h1>${two(X.car, U.car_p)}<div class="row">${modeBox()}</div></div>${art(7)}</div></div><div class="roles">${R.slice(0,3).map(r=>`<div class="role">${glyph(PG[RG[r.i]])}<h3>${r.n}</h3><p>${r.like}</p><p><small>${U.car_roles}</small>${up1(r.r)}</p>${roleWhy(r)}${vb(r)}</div>`).join('')}</div></div>
  ${ch?`<div class="band blush" id="route"><div class="cols"><div><span class="lab">${U.chosen}</span><h2>${ch.n}</h2><p>${ch.like}</p></div><ul class="route">${ch.st.map((s,i)=>`<li><label><input type="checkbox" id="step-${i}" data-step="${i}" ${route.done.includes(i)?'checked':''}><span><small class="why">${U.steps[i]}</small><br>${s}</span></label></li>`).join('')}</ul></div></div>`:''}
  <div class="band blush"><h2>${MORE[lang].lab.how}</h2><p>${MORE[lang].lab.howp}</p><div class="k3">${[['think','mercury'],['act','mars'],['team','moon']].map(([k, pl]) => { const t = MORE[lang][k][C.pts[pl].sign]; return `<div><h3>${MORE[lang].lab[k]}</h3><p>${t}</p><p class="why" data-q="${esc(t)}">${inP(pl)}</p></div>`; }).join('')}</div></div>
  <div class="band"><h2>${X.orb}</h2><p>${X.orbp}</p><div class="cols orbs"><div id="orb">${orbSvg(R)}</div><div class="panel" id="orbc" aria-live="polite">${orbCard(R, votes)}</div></div></div>
  <div class="band fullonly"><h2>${U.car_more}</h2><div class="cols">${rest.map(r=>`<div><div class="tend"><b>${r.n}</b><span>${U.conf(r.why.length)}</span></div><div class="bar"><i style="width:${Math.max(4,r.fit*100)}%"></i></div><p>${r.like}<br><span class="why">${r.why.slice(0,4).join('; ')}</span></p>${vb(r)}</div>`).join('')}</div>${allRoles?'':`<button class="quiet" data-all="1" style="margin-top:26px">${U.car_all}</button>`}</div>
  <div class="band ruby"><div class="cols"><div><h2>${U.work_h}</h2><ul class="list"><li><span class="lab">${U.w1}</span>${w.plus}</li><li><span class="lab">${U.w2}</span>${w.minus}</li><li><span class="lab">${U.w3}</span>${w.text}</li></ul><p class="why" data-q="${esc(w.plus)}">${C.known?U.hN(6):NAMES.mars} ${SIGN_IN[ws]}</p></div><div><h2>${U.win_h}</h2>${win.length?`<ul class="list easy">${win.map(easyRow).join('')}</ul><ul class="list fullonly">${win.map(t=>`<li><b>${fmt(t.d0,DM)} – ${fmt(t.d1,DM)}</b><br>${TR[t.tr][1]}. ${TR_TIP[t.tr][0]}<span class="why nowhy">${NAMES[t.tr]}, ${U.asp[t.asp]}, ${NAMES[t.k]}</span></li>`).join('')}</ul>`:`<p>${U.win0}</p>`}</div></div></div>
  <div class="band blush">${C.known?`<h2>${U.money_h}</h2><p>${MONEY[cuspSign(2)]}</p>`:''}<p>${U.car_n}</p>${aiBox('data-career="1"',U.car_ai)}</div>`;
}

/* вместе */
let duo = load('pair', []), pairAdd = false, pairNow = null;
const label = p => p.name || fmt(new Date(p.date+'T12:00')), ageOf = p => { const n = new Date(), [y,m,d] = p.date.split('-').map(Number); return n.getFullYear()-y-(n.getMonth()+1 < m || (n.getMonth()+1 === m && n.getDate() < d)); };
function pairWheel(a, b, asp) {
  const xy = (lon, r) => { const t = (180+lon)*D2R; return [350+r*Math.cos(t), 350-r*Math.sin(t)]; }, P = (lon, r) => xy(lon, r).map(v => v.toFixed(1)).join(' ');
  let s = rays(350,350,288,345,36,CR)+rays(350,350,288,318,72,PK)+ci(350,350,296,CR)+ci(350,350,244,'url(#gDisc)')+ci(350,350,128,'#3a0414',CR,3);
  for (let i = 0; i < 12; i++) { const [x,y] = xy(i*30+15, 267), l = i%2; s += `<path d="M${P(i*30,289)}A289 289 0 0 0 ${P(i*30+30,289)}L${P(i*30+30,246)}A246 246 0 0 1 ${P(i*30,246)}Z" fill="${l?'#ffb3bd':'#c4123a'}"/><path d="${SG[i]}" transform="translate(${(x-15).toFixed(1)} ${(y-15).toFixed(1)}) scale(1.25)" fill="none" stroke="${l?'#6b0820':'#fff0e6'}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`; }
  asp.slice(0, 14).forEach(x => { s += `<path d="M${P(a.pts[x.a].lon,126)}L${P(b.pts[x.b].lon,126)}" stroke="${x.tense?'#ff4d6d':'#ffdcd6'}" stroke-width="${(1.2+x.w*2.5).toFixed(1)}"/>`; });
  [[a,152,'#fff0e6'],[b,214,'#ffb3bd']].forEach(([c, r, f]) => { const ks = [...PL,'asc'].filter(k => c.pts[k]).sort((x, y) => c.pts[x].lon-c.pts[y].lon), pos = ks.map(k => c.pts[k].lon), gap = r < 200 ? 13 : 10;
    for (let n = 0; n < 90; n++) for (let i = 0; i < ks.length; i++) { const j = (i+1)%ks.length, g = norm(pos[j]-pos[i]); if (g < gap || g > 350) { const mv = (gap-(g > 350 ? g-360 : g))/2; pos[i] -= mv; pos[j] += mv; } }
    ks.forEach((k, i) => { const [x,y] = xy(pos[i], r); s += `<g class="pt" data-pp="p:${c === a ? 'a' : 'b'}:${k}" tabindex="0" role="button" aria-label="${NAMES[k]}, ${posT(c.pts[k])}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="${f}"/><path d="${PG[k]}" transform="translate(${(x-10).toFixed(1)} ${(y-10).toFixed(1)}) scale(.84)" fill="none" stroke="#8d0a2c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>`; }); });
  return `<svg viewBox="0 0 700 700" class="duo" role="group" aria-label="${SYN[lang].h}" style="width:100%;display:block">${s}</svg>`;
}
function pairView() {
  const S = SYN[lang]; pairNow = null;
  if (people.length < 2) { $('pair').innerHTML = `<div class="band velvet"><div class="panel wide"><div class="pic"><div><h1>${S.need}</h1><p>${S.needp}</p><button class="main" data-pair-add="1">${S.add}</button></div>${art(6)}</div></div></div>`; return; }
  let [ia, ib] = duo; if (!people.some(p => p.id === ia)) ia = person().id; if (ia === ib || !people.some(p => p.id === ib)) ib = people.find(p => p.id !== ia).id; duo = [ia, ib];
  const pa = people.find(p => p.id === ia), pb = people.find(p => p.id === ib), a = natal(pa, system), b = natal(pb, system), minor = Math.min(ageOf(pa), ageOf(pb)) < 18, rk = 'rel:'+[ia,ib].sort().join('-'), rel = minor ? 'kin' : load(rk, 'love'), love = rel === 'love';
  const na = esc(label(pa)), nb = esc(label(pb)), timed = a.known && b.known, all = synastry(a, b), v = synScale(all, timed);
  const romantic = x => ['venus-mars','venus-uranus','venus-neptune','venus-pluto','venus-saturn','mars-asc','moon-pluto'].includes(x.key), list = love ? all : all.filter(x => !romantic(x));
  const say = x => { const own = x.fwd ? [na, nb] : [nb, na]; return S.txt[x.key][x.tense?'t':'h'].replace(/\{(a|b)\}/g, (_, z) => own[z === 'a' ? 0 : 1]); }, src = x => `${NAMES[x.a]} (${na}), ${U.asp[x.k]}, ${NAMES[x.b]} (${nb}), ${x.orb.toFixed(1)}°`;
  const pick = t => { const seen = new Set(); return list.filter(x => x.tense === t && !seen.has(x.key) && seen.add(x.key)).slice(0, 7); }, good = pick(false), bad = pick(true), ul = l => l.length ? `<ul class="list">${l.map(x => li(up1(say(x)), src(x))).join('')}</ul>` : `<p>${S.none}</p>`;
  const tips = [...new Set(bad.flatMap(x => { const o = ['pluto','saturn','uranus','neptune','mars','mercury','moon','venus','jupiter','sun','asc'], r = [x.a, x.b].sort((p, q) => o.indexOf(p)-o.indexOf(q)); return r[0]; }))].slice(0, 4); for (const k of ['mercury','moon','venus']) if (tips.length < 3 && !tips.includes(k)) tips.push(k);
  const man = (n, c) => { const e = k => c.pts[k].sign%4; return `<div><h3>${S.man(n)}</h3><ul class="list">${li(up1(S.moon[c.pts.moon.sign])+'.', `${S.calm}. ${NAMES.moon} ${SIGN_IN[c.pts.moon.sign]}`)}${li(S.merc[e('mercury')], `${S.talk}. ${NAMES.mercury} ${SIGN_IN[c.pts.mercury.sign]}`)}${li(S.mars[e('mars')], `${S.fight}. ${NAMES.mars} ${SIGN_IN[c.pts.mars.sign]}`)}${love ? li(S.ven[e('venus')], `${S.warm}. ${NAMES.venus} ${SIGN_IN[c.pts.venus.sign]}`) : ''}</ul></div>`; };
  const opt = (id, not) => people.map(p => `<option value="${esc(p.id)}" ${p.id === id ? 'selected' : ''} ${p.id === not ? 'disabled' : ''}>${esc(label(p))}</option>`).join('');
  pairNow = {a, b, all, list, say, src, rel, na:label(pa), nb:label(pb)};
  $('pair').innerHTML = `<div class="band velvet hero"><div class="wheelbox">${pairWheel(a, b, list)}</div><div class="panel"><h1>${S.h}</h1><p>${S.p}</p><label for="pa">${S.one}</label><select id="pa" data-side="0">${opt(ia, ib)}</select><label for="pb">${S.two}</label><select id="pb" data-side="1">${opt(ib, ia)}</select><div class="row">${minor ? '' : ['love','kin'].map(r => `<button class="${rel === r ? '' : 'quiet'}" data-rel="${r}" aria-pressed="${rel === r}">${S[r]}</button>`).join('')}<button class="quiet" data-pair-add="1">${S.add}</button></div>${minor ? `<p class="why">${S.minor}</p>` : ''}<p class="why">${S.wheel.replace('{a}', () => na).replace('{b}', () => nb)}</p></div></div>
  <div class="band blush"><h2>${na} + ${nb}</h2><div class="cols">${S.scales.map((n, i) => i || love ? `<div><div class="tend"><b>${n}</b></div><div class="bar"><i style="width:${v[i]}%"></i></div><p class="why">${S.than(v[i])}</p></div>` : '').join('')}</div><p class="why">${S.sc}${timed ? '' : ' '+S.notime}</p></div>
  <div class="band"><div class="pic"><div><h2>${S.good}</h2>${ul(good)}</div>${art(love ? 6 : 38)}</div></div>
  <div class="band ruby"><h2>${S.bad}</h2>${ul(bad)}</div>
  <div class="band blush"><h2>${S.tips}</h2><ul class="list">${tips.map(k => `<li>${S.tip[k]}</li>`).join('')}</ul><div class="cols" style="margin-top:40px">${man(na, a)}${man(nb, b)}</div>${aiBox('data-duo="1"', S.ai)}</div>`;
}
function duoText() { const {a, b, all, rel, na, nb} = pairNow, S = SYN[lang], pts = c => Object.keys(c.pts).map(k => `${NAMES[k]} ${posT(c.pts[k])}${c.pts[k].house ? ', '+U.hN(c.pts[k].house) : ''}`).join('; ');
  return `Сегодня ${isoDay(new Date())}. Две карты, отношения: ${rel === 'love' ? 'пара' : 'друзья или родные, романтику не обсуждать'}.\nЧеловек 1, ${na}: ${pts(a)}\nЧеловек 2, ${nb}: ${pts(b)}\nСвязи между картами: ${all.slice(0, 28).map(x => `${NAMES[x.a]} (1) ${U.asp[x.k]} ${NAMES[x.b]} (2) ${x.orb.toFixed(1)}°`).join('; ')}`; }

/* карма и практика */
const monday = () => { const d = new Date(); d.setDate(d.getDate()-(d.getDay()+6)%7); return isoDay(d); };
const weekAll = () => load('week:'+person().id, {}), weekGet = () => weekAll()[monday()] || {z:karmaZones(C)[0].k, days:[], note:''}, weekPut = w => save('week:'+person().id, {...weekAll(), [monday()]:w});
const weekTask = (z, m) => KARMA[lang].zone[z][6+Math.round(new Date(m+'T12:00')/6048e5)%3];
function karmaView() {
  const K = KARMA[lang]; if (!person()) { $('karma').innerHTML = need(); return; }
  const p = C.pts, s = (p.node.sign+6)%12, [who, gift, habit] = K.south[s], h = p.node.house ? (p.node.house+5)%12 : null, rx = Object.keys(K.rx).filter(k => p[k].retro), xii = Object.keys(K.xii).filter(k => p[k]?.house === 12);
  const X = EASY[lang], all = karmaZones(C), calmed = all[0].s < 1; if (!all.some(z => z.k === kZone)) kZone = all[0].k;
  const zone = z => { const [t, feel, ...a] = K.zone[z.k], w = [...z.f.map(x => [aspText(x), aspName(x)]).filter(x => x[0]).map(([x, y]) => li(x.t, y)), ...[z.rx && K.rx[z.k] && li(K.rx[z.k], `${NAMES[z.k]}, ${KX(K)[0]}`), z.sx && li(signLine(z.k), `${NAMES[z.k]} ${SIGN_IN[p[z.k].sign]}, ${KX(K)[1]}`), z.hx && li(K.xii[z.k], `${NAMES[z.k]}, ${KX(K)[2]}`)].filter(Boolean)].slice(0, 4); return `<article class="kz"><h3>${glyph(PG[z.k])} ${t}</h3><p>${feel}</p><h4>${K.tips}</h4><ul class="ticks">${a.slice(0, 4).map(x => `<li>${x}</li>`).join('')}</ul>${w.length ? `<details><summary>${K.why}</summary><ul class="list">${w.join('')}</ul></details>` : ''}</article>`; };
  $('karma').innerHTML = `<div class="band velvet"><div class="panel wide"><div class="pic"><div><h1>${K.h}</h1>${two(X.kar, K.p)}<div class="row">${modeBox()}</div></div>${art(20)}</div></div></div>
  <div class="band ruby"><h2>${K.past}</h2><p class="big">${who}.</p><p class="why" data-q="${esc(who)}">${NAMES.node} ${SIGN_IN[p.node.sign]}${p.node.house ? ', '+U.hN(p.node.house) : ''}</p><div class="easy"><h2 class="pth">${X.path}</h2><div id="kpath">${kPath()}</div></div><div class="k3 fullonly"><div><h3>${K.gift}</h3><p>${gift}.</p></div><div><h3>${K.habit}</h3><p>${habit}.</p></div>${h == null ? '' : `<div><h3>${K.where}</h3><p>${K.house[h]}</p></div>`}<div><h3>${K.to}</h3><p>${up1(NODE_SIGN[p.node.sign])}.${p.node.house ? ' '+IN_HOUSE.node[p.node.house-1] : ''}</p></div></div></div>
  <div class="band blush"><div class="k3"><div><h3>${K.lesson}</h3><p>${S_SIGN[p.saturn.sign]}</p><p class="why" data-q="${esc(S_SIGN[p.saturn.sign])}">${inP('saturn')}</p></div><div><h3>${K.shadow}</h3><p>${LILITH[p.lilith.sign]}</p><p class="why" data-q="${esc(LILITH[p.lilith.sign])}">${inP('lilith')}</p></div></div>
  <h2 style="margin-top:34px">${K.retro}</h2>${rx.length ? two(X.retro, K.retroP) : two(X.no, K.noretro)}${rx.length ? `<ul class="list">${rx.map(k => li(K.rx[k], inP(k))).join('')}</ul>` : ''}${C.known ? `<h2 style="margin-top:34px">${K.twelve}</h2>${two(X.twelve+(xii.length ? '' : ' '+X.no12), K.twelveP+(xii.length ? '' : ' '+K.no12))}${xii.length ? `<ul class="list">${xii.map(k => li(K.xii[k], inP(k))).join('')}</ul>` : ''}` : ''}</div>
  <div class="band"><h2>${K.work}</h2><p>${calmed ? K.calmT : K.workP}</p><div class="cols zcols"><div><h3>${X.zones}</h3><p>${X.zonesp}</p><div id="zbars">${zBars(all)}</div></div><div id="zcard" aria-live="polite">${zone(all.find(z => z.k === kZone))}</div></div></div>
  <div class="band ruby" id="kweek"></div><div class="band blush"><p>${K.care}</p>${aiBox('data-karma="1"', K.ai)}</div>`;
  karmaWeek();
}
const KX = K => K.x;
function karmaWeek() {
  const K = KARMA[lang], w = weekGet(), m = monday(), old = Object.entries(weekAll()).filter(([k, x]) => k !== m && (x.days.length || x.note)).sort((a, b) => a[0] < b[0] ? 1 : -1).slice(0, 8), dn = i => { const d = new Date(m+'T12:00'); d.setDate(d.getDate()+i); return d; };
  $('kweek').innerHTML = `<h2>${K.week}</h2><p>${K.weekP}</p><div class="scroll themes">${karmaZones(C).map(z => `<button class="${z.k === w.z ? '' : 'quiet'}" data-wz="${z.k}" aria-pressed="${z.k === w.z}">${K.zone[z.k][0]}</button>`).join('')}</div><p class="big">${weekTask(w.z, m)}</p><div class="days">${[0,1,2,3,4,5,6].map(i => `<button data-wd="${i}" aria-pressed="${w.days.includes(i)}" aria-label="${fmt(dn(i), DM)}">${dn(i).toLocaleDateString(U.loc, {weekday:'short'})}<b>${dn(i).getDate()}</b></button>`).join('')}</div><p>${K.days(w.days.length)}</p><label for="wnote">${K.note}</label><textarea id="wnote" rows="3" maxlength="600" placeholder="${K.notePh}">${esc(w.note)}</textarea><p class="why">${K.saved}</p>${old.length ? `<details><summary>${K.old}</summary><ul class="list">${old.map(([k, x]) => li(esc(x.note) || K.days(x.days.length), `${fmt(new Date(k+'T12:00'))}. ${K.zone[x.z][0]}. ${K.days(x.days.length)}`)).join('')}</ul></details>` : ''}`;
  $('wnote').oninput = e => { const x = weekGet(); x.note = e.target.value; weekPut(x); };
}
function karmaAsk(b) {
  const p = C.pts, ru = KARMA.ru, L = karmaZones(C).slice(0, 3).map(z => `${ru.zone[z.k][0]}: ${z.f.map(aspName).join('; ') || 'без точных аспектов'}`).join('\n');
  askClaude(`Разбор кармы по натальной карте. Южный узел: образ «${ru.south[(p.node.sign+6)%12][0]}», северный узел ${inP('node')}. Сатурн: ${inP('saturn')}. Лилит: ${inP('lilith')}. Ретроградные: ${Object.keys(ru.rx).filter(k => p[k].retro).map(k => NAMES[k]).join(', ') || 'нет'}. В 12 доме: ${C.known ? Object.keys(ru.xii).filter(k => p[k]?.house === 12).map(k => NAMES[k]).join(', ') || 'пусто' : 'время неизвестно'}.\nТрудные зоны:\n${L}\nНапиши: короткую историю-образ прошлой жизни (4–5 предложений, как метафору), что из неё осталось в характере, какой урок сейчас, и по каждой трудной зоне один конкретный бытовой приём на эту неделю. Не пугай, не говори о наказании, вине или предопределённости, не ставь диагнозов. Скажи честно, что прошлую жизнь проверить нельзя.`, b.nextElementSibling, b);
}

/* города: астрокартография */
let geoTheme = 'luck', geoZoom = 1, geoBig = null, geoSt = null, geoHits = [], geoPick = null, pan = null, panned = false;
let geoReg = null, geoCc = '';
/* часть света по месту рождения; лучшие города темы в ней, а если их нет, то во всём мире */
const homeReg = () => { const p = person(); let r = 'eu', d = 1e9; for (const c of HUBS) { const x = Math.hypot(c.lat-p.lat, wrap(c.lon-p.lon)*cosd(p.lat)); if (x < d) { d = x; r = c.reg; } } return r; };
const geoDots = B => { if (geoTheme === 'all') return {dots:[], far:false}; const reg = geoReg || homeReg(), l = reg === 'all' ? [] : acgCities(B, HUBS.filter(c => c.reg === reg), geoTheme, 1.5); return l.length ? {dots:l, far:false} : {dots:acgCities(B, HUBS, geoTheme), far:reg !== 'all'}; };
const geoNow = () => { if (!geoSt) { const B = acgBodies(C); geoSt = {B, ...geoDots(B)}; } return geoSt; };
/* проверка страны: какие темы усиливает каждый её город */
function ccRes() {
  const X = GEOX[lang], G = GEOTXT[lang], box = $('gcres'); if (!box) return; if (!geoCc) { box.innerHTML = ''; return; }
  box.innerHTML = `<div class="gcities">${HUBS.map((c, i) => [c, i]).filter(x => x[0].cc === geoCc).map(([c, i]) => { const near = acgNear(geoNow().B, c.lat, c.lon, 700), of = n => Object.keys(ACG_THEME).filter(t => ACG_THEME[t][n.k]?.[n.ang] >= .5), th = [...new Set(near.flatMap(of))], good = th.filter(t => t !== 'hard'); return `<button data-pp="gh:${i}"><b>${nmC(c)}</b>${good.length ? `<span>${X.good}${good.map(t => low1(G.theme[t])).join(', ')}</span>` : ''}${near.length ? near.slice(0, 2).map(n => `<p>${of(n).includes('hard') ? `<b class="hl">${X.hard}.</b> ` : ''}${G.txt[n.k][n.ang]}</p><small>${lineName(n.k, n.ang)}, ${kmT(n.km)}, ${force(n.km)}</small>`).join('') : `<p>${X.calm}</p>`}</button>`; }).join('')}</div>`;
}
const zoomBtns = () => document.querySelectorAll('[data-zoom]').forEach(b => { b.disabled = b.dataset.zoom > 0 ? geoZoom > 5.99 : geoZoom < 1.01; });
/* нажатие на любое место карты: ближайший крупный город */
const TAP = {ru:'Нажми на линию, звезду или любое место: откроется ближайший крупный город. Карту можно увеличить и двигать.', ro:'Apasă pe o linie, pe o stea sau oriunde pe hartă: se deschide cel mai apropiat oraș mare. Harta poate fi mărită și mișcată.', en:'Tap a line, a star or anywhere on the map to open the nearest big city. You can zoom and move the map.'};
function mapTap(e, svg) {
  const L = geoBig || HUBS, r = svg.getBoundingClientRect(), lon = (e.clientX-r.left)/r.width*360-180, lat = 80-(e.clientY-r.top)/r.height*140; let best = 0, bd = 1e9;
  L.forEach((c, i) => { const d = Math.hypot(c.lat-lat, wrap(c.lon-lon)*cosd(lat)); if (d < bd) { bd = d; best = i; } });
  const x = e.clientX, y = e.clientY; showPop('gc:'+best, {isConnected:true, getBoundingClientRect:() => new DOMRect(x, y, 0, 0)});
}
/* увеличенную карту можно тянуть мышью */
document.addEventListener('pointerdown', e => { panned = false; const m = e.target.closest('#mapbox svg') && $('mapbox'); pan = m && e.pointerType === 'mouse' && !e.button && m.scrollWidth > m.clientWidth+1 ? {m, x:e.clientX, y:e.clientY, l:m.scrollLeft, t:m.scrollTop} : null; });
document.addEventListener('pointermove', e => { if (!pan) return; if (!(e.buttons & 1)) { pan = null; return; } const dx = e.clientX-pan.x, dy = e.clientY-pan.y; if (!panned && Math.hypot(dx, dy) < 6) return; panned = true; pan.m.scrollLeft = pan.l-dx; pan.m.scrollTop = pan.t-dy; });
document.addEventListener('pointerup', () => { pan = null; });
const kmT = n => GEOTXT[lang].km(Math.round(n/10)*10), force = n => GEOTXT[lang][n < 250 ? 'strong' : n < 550 ? 'mid' : 'weak'];
const mx = lon => (lon+180)*3, my = lat => (80-lat)*3, nmC = c => esc(nameL(c));
const lineName = (k, a) => `${NAMES[k]}, ${GEOTXT[lang].ang[a]}`;
const lineUl = l => `<ul class="list">${l.map(n => li(GEOTXT[lang].txt[n.k][n.ang], `${lineName(n.k, n.ang)}, ${kmT(n.km)}, ${force(n.km)}`)).join('')}</ul>`;
function geoSvg(B, dots) {
  const TH = ACG_THEME[geoTheme]; let s = `<rect width="1080" height="420" fill="#3a0414"/><path d="${LAND}" fill="#8d0a2c" stroke="#c4123a" stroke-width=".8"/>`, lab = '', i = 0;
  for (const k of PL) for (const a of ACG_ANG) { if (TH && !TH[k]?.[a]) continue; const hard = !!ACG_THEME.hard[k], seg = []; let last = null, at = null; const want = 58-(i*23)%100;
    for (let lat = 80; lat >= -60; lat -= a === 'mc' || a === 'ic' ? 140 : 1) { const lon = acgLon(B[k], a, lat); if (lon == null) { last = null; continue; } seg.push(`${last == null || Math.abs(lon-last) > 180 ? 'M' : 'L'}${mx(lon).toFixed(1)} ${my(lat).toFixed(1)}`); last = lon; }
    if (!seg.length) continue; const d = seg.join(''), col = hard ? '#ff4d6d' : ['jupiter','venus'].includes(k) ? '#fff0e6' : '#ffb3bd';
    s += `<g class="gl" data-pp="l:${k}:${a}"><path d="${d}" stroke="${col}" stroke-width="2.2" fill="none" ${a === 'asc' || a === 'dsc' ? 'stroke-dasharray="7 5"' : ''}/><path d="${d}" stroke="#fff" stroke-opacity="0" stroke-width="20" fill="none"/></g>`;
    let y = want; at = acgLon(B[k], a, y); if (at == null) { y = 0; at = acgLon(B[k], a, 0); } if (at != null) { const X = Math.min(1064, Math.max(16, mx(at))), Y = my(y); lab += `<g class="gl" data-pp="l:${k}:${a}" tabindex="0" role="button" aria-label="${lineName(k, a)}"><circle cx="${X.toFixed(1)}" cy="${Y}" r="13" fill="${col}"/><path d="${PG[k]}" transform="translate(${(X-8).toFixed(1)} ${Y-8}) scale(.67)" fill="none" stroke="${hard ? '#fff' : '#8d0a2c'}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><text x="${X.toFixed(1)}" y="${Y+24}" text-anchor="middle" font-size="10" font-weight="600" fill="#fff0e6">${{asc:'AS',dsc:'DS',mc:'MC',ic:'IC'}[a]}</text></g>`; } i++; }
  const p = person(); s += lab+dots.map((r, n) => `<g class="gc" data-pp="g:${n}" tabindex="0" role="button" aria-label="${nmC(r.c)}">${star(mx(r.c.lon), my(r.c.lat), 11, '#ffe08a')}<circle cx="${mx(r.c.lon)}" cy="${my(r.c.lat)}" r="14" fill="#fff" fill-opacity="0"/></g>`).join('')+`<g class="gc" data-pp="gb:0" tabindex="0" role="button" aria-label="${GEOTXT[lang].born}"><circle cx="${mx(p.lon)}" cy="${my(p.lat)}" r="5" fill="#fff" stroke="#d5173f" stroke-width="2.5"/><circle cx="${mx(p.lon)}" cy="${my(p.lat)}" r="10" fill="#fff" fill-opacity="0"/></g>`;
  if (geoPick) s += `<g class="gc" data-pp="gp:0" tabindex="0" role="button" aria-label="${nmC(geoPick)}"><circle cx="${mx(geoPick.lon)}" cy="${my(geoPick.lat)}" r="7" fill="#fff" fill-opacity="0" stroke="#fff" stroke-width="3"/></g>`;
  return `<svg viewBox="0 0 1080 420" role="group" aria-label="${GEOTXT[lang].h}">${s}</svg>`;
}
function mapView() {
  const G = GEOTXT[lang]; geoSt = null; if (!person()) { $('geo').innerHTML = need(); return; }
  if (!C.known) { $('geo').innerHTML = `<div class="band velvet"><div class="panel wide"><div class="pic"><div><h1>${G.h}</h1><p>${G.p}</p><p><b>${G.notime}</b></p><button class="main" data-go="#chart" data-fix="1">${U.edit}</button></div>${art(21)}</div></div></div>`; return; }
  const B = acgBodies(C); if (!geoBig) PLACES.first().then(() => { geoBig = PLACES.top(1500); }).catch(() => {});
  const X = GEOX[lang], {dots, far} = geoDots(B), reg = geoReg || homeReg(); geoSt = {B, dots, far};
  const ccs = [...new Set(HUBS.map(c => c.cc))].map(c => [c, country(c)]).sort((a, b) => a[1].localeCompare(b[1], U.loc));
  $('geo').innerHTML = `<div class="band velvet"><div class="panel wide"><h1>${G.h}</h1><p>${G.p}</p></div></div>
  <div class="band"><div class="scroll themes">${Object.keys(G.theme).map(t => `<button class="${t === geoTheme ? '' : 'quiet'}" data-gtheme="${t}" aria-pressed="${t === geoTheme}">${G.theme[t]}</button>`).join('')}</div><div class="mapbox" id="mapbox"><div style="width:${geoZoom*100}%">${geoSvg(B, dots)}</div></div><div class="row"><button class="quiet" data-zoom="1">${G.zoom}</button><button class="quiet" data-zoom="-1">${G.unzoom}</button><span class="why">${TAP[lang] || LOCAL[lang].TAP} ${G.legend}</span></div></div>
  ${geoTheme === 'all' ? '' : `<div class="band blush"><h2>${G.lead[geoTheme]}</h2><p>${X.p}</p><div class="scroll themes regs" role="group" aria-label="${X.regL}">${Object.keys(X.reg).map(t => `<button class="${t === reg ? '' : 'quiet'}" data-greg="${t}" aria-pressed="${t === reg}">${X.reg[t]}</button>`).join('')}</div>${far && dots.length ? `<p><b>${X.none}</b></p>` : ''}<div id="geolist">${dots.length ? `<div class="gcities">${dots.map((r, n) => { const w = r.why.slice().sort((a, b) => a.km-b.km)[0]; return `<button data-pp="g:${n}"><b>${nmC(r.c)}</b><span>${esc(country(r.c.cc))}</span><p>${G.txt[w.k][w.ang]}</p><small>${lineName(w.k, w.ang)}, ${kmT(w.km)}, ${force(w.km)}</small>${geoTheme !== 'hard' && r.bad.length ? `<p><b class="hl">${X.bad}${NAMES[r.bad[0].k]}.</b> ${G.txt[r.bad[0].k][r.bad[0].ang]}</p>` : ''}</button>`; }).join('')}</div>` : `<p>${G.none}</p>`}</div>
  <details class="whyd"><summary>${X.whyh}</summary><ul class="list">${X.why.map(t => `<li>${t}</li>`).join('')}</ul><p>${X.honest}</p></details></div>`}
  <div class="band"><h2>${X.ctry}</h2><p>${X.ctryp}</p><label for="gcc">${X.pick}</label><select id="gcc"><option value="">${X.pick}</option>${ccs.map(([c, n]) => `<option value="${c}" ${c === geoCc ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select><div id="gcres" aria-live="polite"></div></div>
  <div class="band ruby"><h2>${G.check}</h2><p>${G.checkp}</p><label for="gq">${G.ph}</label><div class="combo"><input id="gq" autocomplete="off" value="${geoPick ? nmC(geoPick) : ''}"><div id="gqlist" hidden></div></div><div id="gres"></div></div>
  <div class="band blush"><p>${G.note}</p>${aiBox('data-geo="1"', G.ai)}</div>`;
  const mb = $('mapbox'), fx = geoPick || dots[0]?.c || person(); mb.scrollLeft = mx(fx.lon)/1080*mb.scrollWidth-mb.clientWidth/2; mb.scrollTop = my(fx.lat)/420*mb.scrollHeight-mb.clientHeight/2; zoomBtns();
  $('gcc').onchange = e => { geoCc = e.target.value; ccRes(); }; ccRes();
  const q = $('gq'), more = () => { PLACES.load(() => { if ($('gq') === document.activeElement) geoType(); }).catch(() => {}); }; q.oninput = () => { if (!PLACES.all()) more(); geoType(); }; q.onfocus = more; q.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (!geoHits.length || $('gqlist').hidden) geoType(); geoChoose(geoHits[0]); } else if (e.key === 'Escape') $('gqlist').hidden = true; }; pickable($('gqlist'), '[data-gq]', b => geoChoose(geoHits[+b.dataset.gq])); geoRes();
}
/* выбор строки: по отпусканию кнопки или пальца, а обычный клик остаётся запасным путём */
function pickable(list, sel, pick) {
  let from = null, last = 0; const row = e => e.target.closest?.(sel);
  const run = b => { const now = Date.now(); if (now-last < 500) return; last = now; pick(b); };
  list.addEventListener('mousedown', e => { if (row(e)) e.preventDefault(); });
  list.addEventListener('pointerdown', e => { const b = !e.button && row(e); from = b ? {b, x:e.clientX, y:e.clientY} : null; });
  list.addEventListener('pointercancel', () => { from = null; });
  list.addEventListener('pointerup', e => { const f = from, b = row(e); from = null; if (f && b && Math.hypot(e.clientX-f.x, e.clientY-f.y) < 12) run(b); });
  list.addEventListener('click', e => { const b = row(e); if (!b) return; e.stopPropagation(); run(b); });
}
function geoChoose(h) {
  if (!h) return; geoPick = h; $('gq').value = nameL(h); $('gqlist').hidden = true;
  try { geoRes(); const y = scrollY; mapView(); scrollTo(0, y); $('gres').scrollIntoView({block:'nearest'}); }
  catch (e) { console.error(e); $('gres').textContent = {ru:'Не получилось показать этот город. Обнови страницу и попробуй ещё раз.', ro:'Nu am reușit să arăt acest oraș. Reîncarcă pagina și încearcă din nou.', en:'This city could not be shown. Reload the page and try again.'}[lang] || LOCAL[lang].CITY_BAD; }
}
function geoType() { const v = $('gq').value.trim(), l = $('gqlist'); geoHits = v.length > 1 && PLACES.has() ? lookup(v) : []; l.innerHTML = geoHits.map((h, i) => `<button type="button" data-gq="${i}"><b>${nmC(h)}</b><span>${esc(where(h))}</span></button>`).join('') || (v.length > 1 ? `<p>${!PLACES.all() ? U.city_wait : U.city_none}</p>` : ''); l.hidden = v.length < 2; }
function cityBody(c) { const G = GEOTXT[lang], near = acgNear(geoNow().B, c.lat, c.lon, 900), h = houses(A.MakeTime(C.utc), c.lat, c.lon), sg = l => SIGN_IN[Math.floor(l/30)]; return `${near.length ? `<h4>${G.near}</h4>${lineUl(near.slice(0, 5))}` : `<p>${G.far(Math.round(acgNear(geoNow().B, c.lat, c.lon, 1e5)[0].km/10)*10)}</p>`}<p class="why">${G.rel(sg(h.asc), sg(h.mc))}</p>`; }
function geoRes() { if ($('gres')) $('gres').innerHTML = geoPick ? `<h3 style="margin-top:26px">${nmC(geoPick)}, ${esc(country(geoPick.cc))}</h3>${cityBody(geoPick)}` : ''; }

/* таро */
const PKEY = [...PL], nm = ps => ps.map(k => NAMES[k]).join(', ');
function link(c) { // чем карта цепляется за натальную карту
  if (c.link?.p) return U.link_p(inP(c.link.p), T[c.link.p], signLine(c.link.p));
  if (c.link) return U.link_s(SIGNS[c.link.s], nm(PKEY.filter(k => C.pts[k].sign === c.link.s)));
  if (c.decan != null) return U.link_d(c.decan%3+1, SIGNS[Math.floor(c.decan/3)], nm(PKEY.filter(k => Math.floor(C.pts[k].lon/10) === c.decan)));
  const i = [0,3,2,1][c.suit]; return U.link_e(ELS[i].toLowerCase(), Math.round(C.el[i]/C.elSum*100));
}
const showCard = d => { const c = DECK[d.id]; return `<h3>${c.n}${d.rev?U.rev:''}</h3><p>${up1(d.rev?c.rev:c.up)}.</p><p>${c.tip}</p>${person()?`<p class="why">${link(c)}</p>`:''}`; };
let spread = null;
function tarotView() {
  const today = isoDay(new Date()), key = 'day:'+(person()?.id||'x'), d = load(key, null), ok = d && d.date === today;
  $('day').innerHTML = `<button class="card ${ok&&d.rev?'rev':''} ${ok?'':'down'}" id="daycard" aria-label="${ok?DECK[d.id].n:U.open_a}">${face3(ok?DECK[d.id]:null)}</button>`;
  $('dayinfo').innerHTML = ok ? showCard(d) : `<h3>${U.open_h}</h3><p>${U.open_p}</p>`;
  $('daycard').onclick = () => { if (!ok) { save(key, {...draw(1)[0], date:isoDay(new Date())}); tarotView(); flipIn($('daycard')); $('daycard').focus({preventScroll:true}); } else flipIn($('daycard'), true); };
  $('spread').innerHTML = spread ? `<div class="three">${spread.map((x,i)=>`<div><button type="button" class="card ${x.rev?'rev':''} ${x.open?'':'down'}" style="--i:${i}" data-flip="${i}" aria-label="${U.spos[i]}: ${x.open?DECK[x.id].n:U.open_h}">${face3(x.open?DECK[x.id]:null)}</button><p class="why" style="margin:14px 0 0">${U.spos[i]}</p>${x.open?showCard(x):`<p>${U.open_h}</p>`}</div>`).join('')}</div>${person()&&spread.every(x=>x.open)?aiBox('data-spread="1"',U.spai):''}` : '';
  if (!person()) { $('mycards').innerHTML = `<h2>${U.mine}</h2><p>${U.mine0}</p><button class="main" data-go="#chart">${U.need_b}</button>`; return; }
  const y = new Date().getFullYear(), item = (c, t) => `<div><button type="button" class="card" data-flip="x" aria-label="${c.n}">${face3(c)}</button><p><b>${c.n}</b><br>${t}</p></div>`, yc = yearCard(person().date,y);
  $('mycards').innerHTML = `<h2>${U.mine}</h2><p>${U.mine_p}</p><div class="deck">${birthCards(person().date).map((c,i)=>item(c,`${i?U.b2:U.b1}: ${c.up}`)).join('')}${item(yc,`${U.by(y)}: ${yc.up}`)}${PL.slice(0,7).map(k=>{const c=decanCard(C.pts[k].lon);return item(c,`${NAMES[k]}, ${posT(C.pts[k])}: ${c.up}`);}).join('')}</div>`;
}
$('deal').onclick = () => { spread = draw(3); tarotView(); $('spread').classList.remove('deal'); void $('spread').offsetWidth; $('spread').classList.add('deal'); };

/* карта с двумя сторонами и переворот */
const face3 = c => `<span class="c3"><span class="bk">${BACK}</span>${c ? `<span class="fr">${cardArt(c)}</span>` : ''}<span class="gl3"></span></span>`;
function flipIn(b, full) { if (calm()) return; b.classList.remove('fl', 'fl2'); void b.offsetWidth; const k = full ? 'fl2' : 'fl'; b.classList.add(k); setTimeout(() => b.classList.remove(k), 1200); }
function flipCard(b) {
  if (b.dataset.flip === 'x' || spread?.[+b.dataset.flip]?.open) return flipIn(b, true);
  const i = +b.dataset.flip; spread[i].open = true; tarotView(); const n = document.querySelector(`#spread [data-flip="${i}"]`); flipIn(n); n.focus({preventScroll:true}); if (chatOpen) chatDraw();
}
/* карты и карточки наклоняются за указателем, по ним бежит блик */
let hot = null; const cool = () => { if (hot) { ['--rx','--ry','--gx','--gy'].forEach(v => hot.style.removeProperty(v)); hot.classList.remove('hot'); hot = null; } };
document.addEventListener('pointermove', e => { if (calm()) return; const b = e.target.closest?.('.card,.art,.role,.kz'); if (b !== hot) cool(); if (!b || (e.pointerType !== 'mouse' && !b.matches('.card,.art'))) return; hot = b; const r = b.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5, m = b.matches('.card,.art') ? 26 : 7; b.classList.add('hot'); b.style.setProperty('--ry', (x*m).toFixed(1)+'deg'); b.style.setProperty('--rx', (-y*m).toFixed(1)+'deg'); b.style.setProperty('--gx', (x+.5)*100+'%'); b.style.setProperty('--gy', (y+.5)*100+'%'); }, {passive:true});
document.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') cool(); }); document.addEventListener('pointercancel', cool); document.documentElement.addEventListener('pointerleave', cool);
/* блоки поднимаются, когда до них долистали. Без анимации они просто видны */
const RISE = '.trait,.fine>div,.role,.deck>div,.kz,.gcities>*,.dict>div,.three>div,.pic>.art,.cols>div', riseIO = new IntersectionObserver(l => { let n = 0; l.forEach(x => { if (!x.isIntersecting) return; riseIO.unobserve(x.target); x.target.style.setProperty('--d', Math.min(n++, 5)*70+'ms'); x.target.classList.add('up3'); }); });
const riseAll = v => { if (!calm()) $('v-'+v).querySelectorAll(RISE).forEach(x => { if (!x.dataset.r) { x.dataset.r = 1; riseIO.observe(x); } }); };

/* главы жизни: лента, где высота блока это заметность */
let longSel = null;
const longAge = t => Math.floor((t-C.utc)/YR);
const longBar = Z => Z.list.map((q, i) => { const a = longAge(q.from), b = Math.min(90, (q.to-C.utc)/YR), now = Date.now() >= q.from && Date.now() < q.to; return `<button type="button" class="lch ${q.lv}" style="flex-grow:${Math.max(6, b-a).toFixed(0)}" data-long="${i}" aria-pressed="${i === longSel}" aria-label="${LONG[lang].lv[q.lv][0]}, ${longAges(q)}${now ? ', '+LONG[lang].here : ''}"><i>${now ? `<svg viewBox="-24 -24 48 48">${ci(0, 0, 21, CR, '#4d0519', 3)}${face(0, 0, .7)}</svg>` : ''}</i><span>${a}</span></button>`; }).join('');
const longAges = q => (q.to-C.utc)/YR >= 90 ? LONG[lang].till(longAge(q.from)) : LONG[lang].ages(longAge(q.from), longAge(q.to));
const longCard = Z => { const X = LONG[lang], q = Z.list[longSel], [h, t, tip] = X.lv[q.lv], my = d => fmt(new Date(d), {month:'long', year:'numeric'}).replace(/\s?г\.$/, ''), now = Date.now() >= q.from && Date.now() < q.to; return `<p class="lab">${longAges(q)}${now ? '. '+X.here : ''}</p><h3>${h}</h3><p>${X.theme(HOUSE[(q.z-C.pts.asc.sign+12)%12])}</p><p>${t}</p><p><b>${LIFE[lang].tip}.</b> ${tip}</p>${q.turn && (q.turn-C.utc)/YR < 90 ? `<p>${X.turn(my(q.turn))}</p>` : ''}`; };
function longBox() {
  const X = LONG[lang], Z = lifeChapters(C); if (!Z) return `<h3 class="gap">${X.h}</h3><p>${X.notime}</p>`;
  const now = Date.now(), my = d => fmt(new Date(d), {month:'long', year:'numeric'}).replace(/\s?г\.$/, ''), at = Z.list.findIndex(q => now >= q.from && now < q.to); longSel = at < 0 ? (now < C.utc ? 0 : Z.list.length-1) : at;
  const near = Z.list.flatMap(q => q.parts).filter(q => q.lv === 'top' && q.to > now && q.from < now+15*YR).slice(0, 4);
  return `<h2 class="gap">${X.h}</h2><p>${X.p}</p>${Z.edge ? `<p><b>${X.edge}</b></p>` : ''}<div class="lbar" id="longb">${longBar(Z)}</div><div class="panel wide" id="longc" aria-live="polite">${longCard(Z)}</div><h3>${X.next}</h3>${near.length ? `<p>${X.nextp}</p><ul class="list">${near.map(q => `<li><b>${my(q.from)} – ${my(q.to)}</b>${q.from <= now ? `. ${FAME[lang].now}` : `. ${X.ages(longAge(q.from), longAge(q.to))}`}</li>`).join('')}</ul>` : `<p>${X.no}</p>`}<p class="src">${X.from}</p>`;
}
function longSet(i) { longSel = i; const Z = lifeChapters(C); for (const b of $('longb').children) b.setAttribute('aria-pressed', +b.dataset.long === i); $('longc').innerHTML = longCard(Z); }

/* когда придёт признание */
function fameView() {
  const X = FAME[lang], {now, rows} = fameYears(C, new Date()), my = d => fmt(d, {month:'long', year:'numeric'}).replace(/\s?г\.$/, ''), next = rows.filter(r => r.age >= now), top = Math.max(0, ...next.map(r => r.s.length)), best = next.filter(r => r.s.length === top);
  return `<h2>${X.h}</h2><p>${X.p}</p><p class="big">${top > 1 ? X.best(best.map(r => X.age(r.age)).join(', '), top) : X.flat}</p>${C.known ? '' : `<p>${X.notime}</p>`}<div class="cusps">${rows.map(r => `<details class="cusp" ${r === best[0] && top > 1 ? 'open' : ''}><summary><span class="ic">${r.age}</span><span><b>${r.s.map(([k]) => (X.s[k] || LONG[lang].s)[0]).join(' + ')}</b><small>${r.age < now ? X.was : r.age === now ? X.now : X.soon}: ${my(r.from)} – ${my(r.to)}</small></span></summary><div>${r.s.map(([k, t]) => `<p><b>${(X.s[k] || LONG[lang].s)[0]}${t.length ? `, ${[...new Set(t.map(my))].join('; ')}` : ''}.</b> ${(X.s[k] || LONG[lang].s)[1]}</p><p class="src">${(X.s[k] || LONG[lang].s)[2]}</p>`).join('')}</div></details>`).join('')}</div>
  ${longBox()}<h3 class="gap">${X.fromh}</h3><ul class="list">${X.from.map(t => `<li>${t}</li>`).join('')}</ul>`;
}

/* периоды */
let yearM = [];
function timeView() {
  if (!person()) { $('time-out').innerHTML = need(); return; }
  const now = new Date(), tr = transits(C, now, 365), pr = profection(C, now), act = tr.filter(t => t.start === 0), soft = t => t.asp==='tri'||(t.asp==='conj'&&t.tr==='jupiter');
  const X = EASY[lang], [, bm, bd] = person().date.split('-').map(Number), nb = new Date(now.getFullYear(), bm-1, bd); if (nb <= now) nb.setFullYear(now.getFullYear()+1); yearM = yearMonths(tr, now);
  const row = t => `<li><div class="tend"><b>${U.trt(NAMES[t.tr],TR[t.tr][0],TR_ON[t.k])}</b></div><div class="tl"><i class="${soft(t)?'soft':t.asp==='conj'?'':'hard'}" style="left:${Math.min(98,t.start/3.65)}%;width:${Math.max(1.5,Math.min(100,(t.end-t.start)/3.65))}%"></i></div>${TR[t.tr][1]}. ${TR_TIP[t.tr][soft(t)?0:1]}<span class="why">${U.trw(U.asp[t.asp],NAMES[t.k],t.start===0,fmt(t.d0,DM),t.end>=365,fmt(t.d1,DM),fmt(t.dp,DM))}</span></li>`;
  const mon = Array.from({length:5},(_,i)=>{const d=new Date(now);d.setDate(d.getDate()+i*91);return `<span>${fmt(d,{month:'short',year:'2-digit'})}</span>`;}).join('');
  $('time-out').innerHTML = `<div class="band" id="life">${lifeView()}</div><div class="band ruby" id="fame">${fameView()}</div><div class="band velvet hero"><div><div class="big">${pr.age}</div><h1>${PROF[pr.house-1].replace(/\.$/,'')}</h1></div><div class="panel"><div class="easy"><p>${X.year(HOUSE[pr.house-1], fmt(nb, DM))}</p><ul class="y3">${[-1,0,1].filter(i => pr.age+i >= 0).map(i => `<li${i ? '' : ' class="on"'}><small>${X.three[i+1]}</small>${up1(HOUSE[(pr.house+11+i)%12])}</li>`).join('')}</ul></div><div class="fullonly"><p>${U.prof_p(pr.house, pr.ruler&&SIGNS[pr.sign], pr.ruler&&NAMES[pr.ruler], pr.ruler&&signLine(pr.ruler))}</p><p class="why">${U.prof_n}</p></div>${modeBox()}</div></div>
  <div class="band blush"><h2 class="easy">${act.length?U.now:X.calm}</h2><h2 class="fullonly">${act.length?U.now:U.now0}</h2><ul class="list easy">${act.map(easyRow).join('')}</ul><ul class="list fullonly">${act.map(row).join('')}</ul></div><div class="band easy"><h2>${X.weather}</h2><p>${X.weatherp}</p><div id="wx">${weather(yearM)}</div></div><div class="band"><div class="fullonly"><h2>${U.next}</h2><p>${U.next_p}</p><div class="months">${mon}</div><ul class="list">${tr.filter(t=>t.start>0).map(row).join('')}</ul></div>${aiBox(`data-deep="${U.yeart}"`,U.yearai)}</div>`;
}

/* линия жизни */
let lifeSel = null;
const lifeNow = () => (Date.now()-C.utc)/YR, lifeIs = e => Date.now() < e.from-90*864e5 ? 1 : Date.now() > +e.to+90*864e5 ? -1 : 0;
function lifeRoad(L) {
  const age = lifeNow(), on = age >= 0 && age <= 90, put = [], far = (x, y, r) => put.every(q => Math.hypot(q.x-x, q.y-y) >= q.r+r+3); let s = '';
  if (on) put.push({...roadAt(age), r:24}); const ticks = [0,10,20,30,40,50,60,70,80,90].map(a => ({a, ...roadAt(a)})).filter(t => far(t.x, t.y, 13)); ticks.forEach(t => put.push({x:t.x, y:t.y, r:13}));
  const st = L.map((e, i) => { const r = e.k === 'jup' ? 17 : 22, p = roadAt((e.a0+e.a1)/2); let o = null; for (const d of [0, 45, -45, 62, -62, 80, -80]) { const x = p.x+p.nx*d, y = p.y+p.ny*d; if (far(x, y, r)) { o = {x, y, d}; break; } } o = o || {x:p.x+p.nx*62, y:p.y+p.ny*62, d:62}; put.push({x:o.x, y:o.y, r}); return {e, i, r, p, ...o}; });
  s += `<path d="${ROAD_D}" stroke="#7a0a29" stroke-width="34"/>${on ? `<path class="gone" d="${ROAD_D}" stroke="#f0486a" stroke-width="34" stroke-dasharray="${(age/90*ROAD_L).toFixed(1)} 9999"/>` : ''}<path d="${ROAD_D}" stroke="#fff0e6" stroke-width="2" stroke-dasharray="2 12" stroke-opacity=".6"/>`;
  s += ticks.map(t => `<g><circle cx="${t.x}" cy="${t.y}" r="15" fill="${on && t.a <= age ? '#f0486a' : '#7a0a29'}"/><text x="${t.x}" y="${t.y+6}">${t.a}</text></g>`).join('');
  s += st.filter(x => x.d).map(x => `<path d="M${x.p.x.toFixed(1)} ${x.p.y.toFixed(1)}L${x.x.toFixed(1)} ${x.y.toFixed(1)}" stroke="#fff0e6" stroke-width="2"/>`).join('');
  s += st.map(x => `<g class="stn${x.i === lifeSel ? ' on' : ''}${lifeIs(x.e) < 0 ? ' was' : ''}" data-life="${x.i}" transform="translate(${x.x.toFixed(1)} ${x.y.toFixed(1)})"><circle r="${x.r+9}" class="pad"/><circle r="${x.r}"/><path d="${PG[x.e.pl]}" transform="translate(${-x.r*.62} ${-x.r*.62}) scale(${(x.r*1.24/24).toFixed(3)})"/></g>`).join('');
  if (on) { const p = roadAt(age); s += `<g class="me" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><circle r="24" class="pulse"/>${ci(0,0,22,CR,'#4d0519',3)}${face(0,0,.72)}</g>`; }
  return `<svg id="road" viewBox="-40 -14 720 510" fill="none" aria-hidden="true">${s}</svg>`;
}
function lifeMore(L) {
  const M = MORE[lang], e = L[lifeSel], [feel, love, work, avoid, q] = M.life[e.k], n = Math.round((e.a0+e.a1)/2/11.86)-1; return `<h2>${LIFE[lang].t[e.k][0]}</h2>${rich([...(e.k === 'jup' && M.jup[n] ? [['num', M.jup[n]]] : []), ['feel', feel], ['love', love], ['work', work], ['avoid', avoid], ['q', q]])}`;
}
function lifeCard(L) {
  const X = LIFE[lang], e = L[lifeSel], [h, t, tip] = X.t[e.k], my = d => fmt(d, {month:'long', year:'numeric'}).replace(/\s?г\.$/, ''), z = lifeIs(e), one = e.to-e.from < 45*864e5, hs = C.pts[e.pl].house, a = Math.floor(e.a0), b = Math.floor(e.a1);
  return `<p class="lab">${z ? z < 0 ? X.past : X.in(Math.round((e.from-Date.now())/YR)) : X.now}</p><h2>${h}</h2><p><b>${X.age(a, b)}</b><br>${e.rough ? up1(X.about(new Date(e.mid).getFullYear())) : one ? up1(X.about(my(e.from))) : up1(X.range(my(e.from), my(e.to)))}</p><p>${t}</p>${hs ? `<p>${X.area(HOUSE[hs-1])}</p>` : ''}${z < 0 ? `<p><b>${X.back}.</b> ${X.backp}</p>` : `<p><b>${X.tip}.</b> ${tip}</p>`}<p class="why tech">${NAMES[e.pl]}, ${U.asp[{0:'conj',90:'sq',180:'opp',270:'sq'}[e.g]]}, ${NAMES[e.pl]}</p><div class="row"><button type="button" class="quiet" data-lifego="-1" ${lifeSel ? '' : 'disabled'}>${X.prev}</button><button type="button" class="quiet" data-lifego="1" ${lifeSel < L.length-1 ? '' : 'disabled'}>${X.next}</button></div>`;
}
function lifeView() {
  const X = LIFE[lang], L = lifeLine(C), nx = L.find(e => lifeIs(e) > 0); if (lifeSel == null || lifeSel >= L.length) { const i = L.findIndex(e => lifeIs(e) >= 0); lifeSel = i < 0 ? L.length-1 : i; }
  return `<h1>${X.h}</h1><p>${X.p}</p><div class="cols lifeg"><div><div id="lroad">${lifeRoad(L)}</div>${lifeNow() >= 0 && lifeNow() <= 90 ? `<p class="lgd"><span><i class="k1"></i>${X.here}</span></p>` : ''}<p><b>${nx ? `${X.nxt}${low1(X.t[nx.k][0])}, ${fmt(nx.from, {year:'numeric'}).replace(/\s?г\.$/, '')}.` : X.none}</b></p></div><div class="panel" id="lcard" aria-live="polite">${lifeCard(L)}</div></div><div id="lmore">${lifeMore(L)}</div>${aiBox('data-lifeai="1"', X.ai)}<p class="why">${X.end}</p>`;
}
function lifeSet(i) { const L = lifeLine(C); lifeSel = Math.max(0, Math.min(L.length-1, i)); $('lroad').innerHTML = lifeRoad(L); $('lcard').innerHTML = lifeCard(L); $('lmore').innerHTML = lifeMore(L); }
/* линия словами для Claude */
const lifeText = () => { const X = LIFE[lang], L = lifeLine(C); return `Линия жизни. Сейчас возраст ${lifeNow().toFixed(1)}. Периоды: ${L.map(e => `${X.t[e.k][0]} (${NAMES[e.pl]}, угол ${e.g}° к натальному месту${C.pts[e.pl].house ? ', натальный дом '+C.pts[e.pl].house : ''}): ${isoDay(e.from)}..${isoDay(e.to)}`).join('; ')}.${L[lifeSel] ? ` Человек сейчас смотрит на период «${X.t[L[lifeSel].k][0]}», ${isoDay(L[lifeSel].from)}.` : ''}`; };

/* основы */
function basicsView() {
  const B = BASICS, p = person(), pt = k => p && C.pts[k] ? `<p class="why">${U.yours}${posT(C.pts[k])}${C.pts[k].house?', '+U.hN(C.pts[k].house):''}</p>` : '', inS = (f) => p ? `<p class="why">${U.yours}${nm(PL.filter(f))||U.empty}</p>` : '';
  const it = (ic, h, t, y='') => `<div><span class="ic">${ic}</span><h3>${h}</h3><p>${t}</p>${y}</div>`, ex = p ? C : null, m = ex ? ex.pts.moon : {sign:3,house:4}, hs2 = m.house;
  const AS = {conj:'M12 8a5 5 0 1 0 .01 0M15 9L21 3',sext:'M12 3v18M4 7.500l16 9M20 7.500l-16 9',sq:'M5 5h14v14H5z',tri:'M12 4l9 16H3z',opp:'M7 13a4 4 0 1 0 .01 0M17 3a4 4 0 1 0 .01 0M10 14l4.500-4.500'};
  $('basics').innerHTML = `<div class="band velvet">${buildView()}</div><div class="band"><h2>${U.bas_h}</h2><div class="form3">${U.bas_f.map(x=>`<div>${x}</div>`).join('')}</div><div class="panel wide"><h3>${p?U.bas_ex:U.bas_ex0}</h3><p><b>${NAMES.moon} ${SIGN_IN[m.sign]}${hs2?', '+U.hN(hs2):''}</b></p><p>${NAMES.moon}: ${T.moon}. ${SIGNS[m.sign]}: ${low1(B.sign[m.sign])} ${hs2?`${U.hN(hs2)}: ${HOUSE[hs2-1]}.`:''}</p><p>${IN_SIGN.moon[m.sign].text}${hs2?' '+IN_HOUSE.moon[hs2-1]:''}</p></div></div>
  <div class="band blush"><h2>${U.bp}</h2><div class="dict">${Object.keys(B.planet).map(k=>it(glyph(PG[k]),NAMES[k],B.planet[k],pt(k))).join('')}</div></div>
  <div class="band"><h2>${U.bh}</h2><div class="dict">${B.house.map((t,i)=>it(i+1,up1(HOUSE[i]),t,p&&!C.known?'':inS(k=>C.pts[k].house===i+1))).join('')}</div></div>
  <div class="band ruby"><h2>${U.bs}</h2><div class="dict">${B.sign.map((t,i)=>it(glyph(SG[i]),SIGNS[i],`${t} ${ELS[i%4]}.`,inS(k=>C.pts[k].sign===i))).join('')}</div></div>
  <div class="band blush"><h2>${U.ba}</h2><div class="dict">${Object.keys(B.aspect).map(k=>it(glyph(AS[k]),`${up1(U.asp[k])}, ${B.aspect[k][0]}`,B.aspect[k][1])).join('')}</div></div>
  <div class="band"><h2>${U.bc}</h2><div class="cols">${B.word.map(([h,t])=>`<div><h3>${h}</h3><p>${t}</p></div>`).join('')}</div></div>`; buildWire();
}

/* Claude */
function chartText() {
  const l = [`Сегодня ${isoDay(new Date())}. Возраст ${profection(C,new Date()).age}. ${C.known?`Дома: ${C.system==='whole'||C.polar?'целые знаки':'Плацидус'}; карта ${C.day?'дневная':'ночная'}.`:'Время рождения неизвестно: дома и Асцендент не использовать.'}`];
  for (const k in C.pts) l.push(`${NAMES[k]}: ${posT(C.pts[k])}${C.pts[k].retro?' R':''}${C.pts[k].house?', '+U.hN(C.pts[k].house):''}${C.pts[k].wh?` (целые знаки: ${C.pts[k].wh})`:''}`);
  if (C.known) l.push('Куспиды: '+C.cusps.map((x,i)=>`${i+1} ${SIGNS[Math.floor(x/30)]} ${Math.floor(x%30)}°`).join(', '), 'Жребий Фортуны: '+SIGNS[Math.floor(C.fortune/30)]);
  if (C.known) { const q = sectOf(C), r = sectRoles(q.day); l.push(`Карта ${q.day ? 'дневная' : 'ночная'}${q.edge ? ' (Солнце у горизонта, возможна ошибка)' : ''}: главный свет ${NAMES[r.light]}, помощник ${NAMES[r.help]}, трудный учитель ${NAMES[r.test]}`); }
  l.push('Сила планет по нашему счёту: '+mightOf(C).map(x => `${NAMES[x.k]} ${x.s}`).join(', '));
  l.push('Аспекты: '+C.asp.slice(0,26).map(aspName).join('; '), 'Стихии: '+ELS.map((e,i)=>`${e} ${Math.round(C.el[i]/C.elSum*100)}%`).join(', '), 'Арканы рождения: '+birthCards(person().date).map(c=>c.n).join(', '));
  l.push('Транзиты на год: '+transits(C,new Date(),365).slice(0,24).map(t=>`${NAMES[t.tr]} ${U.asp[t.asp]} ${NAMES[t.k]} ${isoDay(t.d0)}..${isoDay(t.d1)}`).join('; '));
  return l.join('\n');
}
const RULES = `Ты опытный астролог и таролог: эллинистическая традиция (секта, управители домов, профекции) и психологическая школа. Пиши по-русски, на «ты», живым простым языком, без глаголов и прилагательных, выдающих пол человека. Без Markdown, без эмодзи и без длинных тире: короткие абзацы через пустую строку.
Каждый вывод опирай на конкретные положения из данных ниже и называй их в скобках. Сильным считай вывод, который подтверждают минимум два показателя; иначе пиши «возможно». Ищи сочетания: управитель дома, его состояние, его аспекты. Не пересказывай общие описания знаков. Говори и о неприятном, но бережно и с практическим шагом. Не придумывай положений, которых нет в данных.
Не ставь диагнозов, не предсказывай болезни, смерть, беременность, исход суда или инвестиций; не советуй менять лечение. В вопросах здоровья, денег и права напомни о специалисте одной фразой. Если человек пишет о желании навредить себе или об опасности, отложи астрологию, ответь тепло и направь к экстренной помощи и близким. Карта показывает склонности, а не приговор.`;
let busy = null, asked = false;
/* что происходит с Claude: словами, чтобы было понятно, что делать */
const ASK = {
ru:{load:'Подключаю Claude, это займёт несколько секунд.', off:'Claude здесь сейчас недоступен. Открой ссылку в обычном браузере (Chrome или Safari), войди в свой аккаунт Claude и обнови страницу. Все остальные разделы работают и так.', code:'Код ошибки', limit:'Лимит сообщений в твоём аккаунте Claude закончился. Попробуй позже, когда он обновится.', login:'Вход в Claude устарел. Войди в аккаунт заново и обнови страницу.', no:'Для этого аккаунта ответы Claude на страницах выключены.', refused:'На такой вопрос Луна не отвечает. Попробуй спросить иначе.', cut:'Ответ получился длинным и оборвался. Спроси о чём-то одном.'},
ro:{load:'Conectez Claude, durează câteva secunde.', off:'Claude nu este disponibil aici acum. Deschide linkul într-un browser obișnuit (Chrome sau Safari), intră în contul tău Claude și reîncarcă pagina. Toate celelalte secțiuni merg și așa.', code:'Codul erorii', limit:'Limita de mesaje din contul tău Claude s-a terminat. Încearcă mai târziu, după ce se reînnoiește.', login:'Sesiunea Claude a expirat. Intră din nou în cont și reîncarcă pagina.', no:'Pentru acest cont, răspunsurile Claude în pagini sunt dezactivate.', refused:'La această întrebare Luna nu răspunde. Încearcă să întrebi altfel.', cut:'Răspunsul a fost lung și s-a întrerupt. Întreabă despre un singur lucru.'},
en:{load:'Connecting to Claude, this takes a few seconds.', off:'Claude is not available here right now. Open the link in a regular browser (Chrome or Safari), sign in to your Claude account and reload the page. Every other section works anyway.', code:'Error code', limit:'Your Claude account has reached its message limit. Try again later, once it resets.', login:'Your Claude sign-in has expired. Sign in again and reload the page.', no:'Claude answers on pages are turned off for this account.', refused:'The Moon does not answer this question. Try asking it another way.', cut:'The answer was long and got cut off. Ask about one thing at a time.'}};
function askErr(e) {
  const c = e?.code, M = ASK[lang];
  const m = c === 'not_granted' ? U.e_grant : c === 'rate_limited' ? (e.reason === 'usage_limit' ? M.limit : U.e_rate) : c === 'session_expired' ? M.login : c === 'sampling_disabled' || c === 'capability_disabled' ? M.no : c === 'refused' ? M.refused : U.e_any;
  return `${m}\n\n${M.code}: ${c || e?.name || 'unknown'}`;
}
/* пока Claude думает: луна меняет фазы, под ней сменяются фразы */
function moonWait(out, s) {
  const X = CHAT[lang], L = person() ? X.wait : X.wait0;
  if (!out.querySelector('.moon')) { out.innerHTML = '<div class="think"><i class="moon" aria-hidden="true"></i><span></span></div>'; }
  const t = s > 12 ? `${X.slow} ${s} ${lang === 'ru' ? 'с' : 's'}` : L[Math.min(L.length-1, Math.floor(s/3))]+'…', el = out.querySelector('span'); if (el.textContent !== t) el.textContent = t;
}
async function askClaude(prompt, out, btn, hist = [], data = chartText()) {
  const own = logKey(), topic = btn && btn.id !== 'askgo' ? btn.dataset.deep || btn.textContent : '';
  if (busy) busy.abort(); const ctl = busy = new AbortController(); out.hidden = false; const t0 = Date.now(), M = ASK[lang]; out.setAttribute('aria-busy','true'); moonWait(out, 0); const tick = setInterval(() => moonWait(out, Math.round((Date.now()-t0)/1000)), 1000); if (btn) btn.disabled = true; $('askstop').hidden = false;
  try { const r = await sample([{role:'user',content:`${RULES.replace('Пиши по-русски','Пиши на языке: '+U.ai)}\n\nДАННЫЕ КАРТЫ\n${data}`},{role:'assistant',content:'Карта прочитана.'},...hist,{role:'user',content:`${prompt}\n\nЯзык ответа: ${U.ai}.`}], {signal:ctl.signal, modelTier:'default', cache:false, onText:({text}) => { clearInterval(tick); out.textContent = text; out.onstream?.(); }}); clearInterval(tick); out.textContent = r.text+(r.truncated ? '\n\n'+M.cut : ''); if (topic && r.text) logPut(topic, r.text, '', own); return r.text; }
  catch (e) { out.textContent = (e?.text ? e.text+'\n\n' : '') + (ctl.signal.aborted ? U.stopped : askErr(e)); }
  finally { clearInterval(tick); out.removeAttribute('aria-busy'); if (btn) btn.disabled = false; if (busy === ctl) { busy = null; $('askstop').hidden = true; } }
}
/* чат: один на всё приложение. На вкладке «Спросить» он в странице, в остальных разделах открывается поверх */
let talk = [], talkId = null, chatOpen = false;
const chatKey = () => 'chat:'+(person()?.id || 'guest'), here = () => V[location.hash.slice(1)] ? location.hash.slice(1) : 'chart';
/* история: все вопросы с ответами. Очистка чата её не трогает */
const logKey = () => 'asked:'+(person()?.id || 'guest'), logGet = (k = logKey()) => { const l = load(k, null); if (Array.isArray(l)) return l; const c = load(chatKey(), []), o = []; if (Array.isArray(c)) c.forEach((m, i) => { if (m.role === 'user' && c[i+1]?.role === 'assistant') o.push({q:m.content, a:c[i+1].content, t:0, k:''}); }); return o; };
const plainQ = q => q.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
/* один и тот же вопрос про другой расклад или другую пару — это другой вопрос */
const askCtx = () => { const v = here(); return v === 'tarot' && spread ? 't'+spread.map(x => x.id+(x.rev ? 'r' : '')+(x.open ? '' : '?')).join() : v === 'pair' ? 'p'+duo.join() : ''; };
function logPut(q, a, k, key = logKey()) { const l = logGet(key).filter(x => !(plainQ(x.q) === plainQ(q) && (x.k || '') === k)); l.push({q, a, t:Date.now(), k}); save(key, l.slice(-150)); if (key === logKey()) histDraw(); }
const logFind = q => { const p = plainQ(q), k = askCtx(); return p.split(' ').length > 3 && [...logGet()].reverse().find(x => plainQ(x.q) === p && (x.k || '') === k && (!x.t || Date.now()-x.t < 30*864e5)); };
const dayOf = t => t ? fmt(new Date(t), {day:'numeric', month:'long', year:'numeric'}) : '';
let histOn = false;
function histDraw() {
  const X = CHAT[lang], l = logGet(), f = plainQ($('hq').value), box = $('hl');
  $('hopen').textContent = l.length ? `${X.hist} (${l.length})` : X.hist; $('hopen').hidden = histOn; $('chat').classList.toggle('past', histOn); $('chist').hidden = !histOn; if (!histOn) return;
  $('hh').textContent = X.histh; $('hback').textContent = X.back; $('hq').placeholder = X.find; $('hq').setAttribute('aria-label', X.find); $('hq').hidden = l.length < 5; $('hwipe').hidden = !l.length; $('hwipe').textContent = X.wipe; delete $('hwipe').dataset.sure;
  const show = l.map((x, i) => ({...x, i})).filter(x => !f || plainQ(x.q+' '+x.a).includes(f)).reverse(); box.textContent = '';
  if (!show.length) { const p = document.createElement('p'); p.textContent = l.length ? X.nofind : X.none; box.append(p); }
  show.forEach(x => {
    const d = document.createElement('details'), s = document.createElement('summary'), b = document.createElement('b'), w = document.createElement('small'), a = document.createElement('div'), r = document.createElement('div'); b.textContent = x.q; w.textContent = dayOf(x.t); s.append(b, w); a.className = 'tx'; a.textContent = x.a; r.className = 'row';
    const btn = (t, f) => { const n = document.createElement('button'); n.type = 'button'; n.className = 'quiet'; n.textContent = t; n.onclick = f; r.append(n); }; if (sample) btn(X.anew, () => { histShow(false); chatSend(x.q, true); }); btn(X.del, () => { const n = logGet(); n.splice(x.i, 1); save(logKey(), n); histDraw(); });
    d.append(s, a, r); box.append(d);
  });
}
function histShow(on) { histOn = on; if (on) $('hq').value = ''; histDraw(); if (on) $('hback').focus({preventScroll:true}); else down(); }
$('hopen').onclick = () => histShow(true); $('hback').onclick = () => { histShow(false); $('hopen').focus({preventScroll:true}); }; $('hq').oninput = () => histDraw();
$('hwipe').onclick = () => { const b = $('hwipe'); if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = CHAT[lang].wipe2; setTimeout(() => { if (b.dataset.sure) { delete b.dataset.sure; b.textContent = CHAT[lang].wipe; } }, 4000); return; } save(logKey(), []); histDraw(); };
const down = () => { const l = $('clog'); l.scrollTop = l.scrollHeight; };
function bubble(role, text) {
  const d = document.createElement('div'); d.className = 'msg '+(role === 'user' ? 'me' : 'cl'); const w = document.createElement('span'); w.className = 'sr'; w.textContent = (role === 'user' ? CHAT[lang].you : NAMES.moon)+': ';
  const t = document.createElement('div'); t.className = 'tx'; t.textContent = text; d.append(w, t); $('clog').append(d); return t;
}
function chatDraw() {
  const X = CHAT[lang], p = person(), v = here(), key = chatKey();
  if (key !== talkId) { talkId = key; histOn = false; talk = load(key, []); if (!Array.isArray(talk)) talk = []; $('clog').textContent = ''; talk.forEach(m => bubble(m.role, m.content)); }
  $('chi').textContent = p ? X.hi : X.hi0; $('chi').hidden = !!$('clog').children.length;
  $('cph').textContent = X.h; $('cx').setAttribute('aria-label', X.close); $('askq').placeholder = X.ph; $('askq').setAttribute('aria-label', X.ph); $('askgo').setAttribute('aria-label', X.send); $('cfab').lastElementChild.textContent = X.open;
  $('cclear').textContent = X.clear; delete $('cclear').dataset.sure; $('cclear').hidden = !$('clog').children.length;
  const off = !sample; $('cnote').hidden = !off; $('cnote').textContent = off ? (asked ? ASK[lang].off : ASK[lang].load) : ''; $('chips').hidden = $('cform').hidden = off;
  const qs = !p ? X.q0.split('|') : v === 'tarot' && !spread ? X.q.tarot.split('|').slice(1) : X.q[v]?.split('|') || U.qs;
  histDraw();
  $('chips').innerHTML = qs.map((q, i) => `<button type="button" class="quiet" style="--i:${i}" data-q="${esc(q)}">${esc(q)}</button>`).join('');
}
function chatPlace() {
  const page = here() === 'ask', home = page ? $('askbox') : $('cp'); if ($('chat').parentElement !== home) { home.append($('chat')); }
  if (page) chatOpen = false; $('cp').hidden = page || !chatOpen; $('cfab').hidden = page || chatOpen; chatDraw(); down();
}
function chatShow(on, q) {
  if (here() === 'ask') { if (q) { histOn = false; histDraw(); chatSend(q); } return; }
  const was = chatOpen; chatOpen = on; if (q || !on) histOn = false; if (on) shutPop(); chatPlace();
  if (on && !was) { $('cp').classList.remove('in'); void $('cp').offsetWidth; $('cp').classList.add('in'); if (innerWidth > 820) $('askq').focus({preventScroll:true}); else $('cp').focus({preventScroll:true}); }
  if (!on && was) $('cfab').focus({preventScroll:true});
  if (q) chatSend(q);
}
/* что сейчас на экране: чтобы «этот расклад» и «мы» были понятны */
function chatData() {
  const v = here(), l = [APP_GUIDE, `Сейчас открыт раздел: ${document.querySelector(`header nav a[href="#${v}"]`)?.textContent || v}.`];
  if (!person()) l.unshift('Карты ещё нет: человек не ввёл дату рождения. Не делай выводов о человеке, при личном вопросе предложи ввести дату на вкладке «Карта».'); else l.unshift(chartText());
  if (spread?.some(x => x.open) && person()) l.push(`Расклад Таро на экране${spread.every(x => x.open) ? '' : ' (открыты не все карты)'}: `+spread.map((x, i) => `${U.spos[i]}: ${x.open ? DECK[x.id].n+(x.rev ? U.rev : '') : 'ещё закрыта'}`).join('; '));
  if (v === 'solar' && person()) l.push(solarText());
  if (v === 'today' && person()) l.push(todayText());
  if (v === 'time' && person()) l.push(lifeText());
  if (v === 'pair' && pairNow && person()) l.push('На экране совместимость:\n'+duoText());
  return l.join('\n\n');
}
async function chatSend(text, anew) {
  const q = text.trim(); if (!q || !sample || $('askgo').disabled) return;
  const key = chatKey(), mine = talk, ctx = askCtx(), old = !anew && logFind(q); $('askq').value = ''; grow(); $('clog').querySelector('.again')?.remove(); bubble('user', q); const a = bubble('assistant', ''); $('chi').hidden = true; $('cclear').hidden = false; down();
  const keep = t => { mine.push({role:'user', content:q}, {role:'assistant', content:t}); mine.splice(0, Math.max(0, mine.length-40)); if (mine === talk) save(key, mine); };
  if (old) { const n = document.createElement('p'), b = document.createElement('button'); n.className = 'why was'; n.textContent = CHAT[lang].was(dayOf(old.t)); a.parentElement.before(n); a.textContent = old.a; b.type = 'button'; b.className = 'quiet again'; b.textContent = CHAT[lang].anew; b.onclick = () => { if ($('askgo').disabled) return; b.remove(); chatSend(q, true); }; $('clog').append(b); keep(old.a); n.previousElementSibling.scrollIntoView({block:'nearest'}); $('clog').scrollTop = n.previousElementSibling.offsetTop-$('clog').offsetTop; return; }
  a.onstream = () => { const l = $('clog'); if (l.scrollHeight-l.scrollTop-l.clientHeight < 140) down(); };
  const past = mine.slice(-8), t = await askClaude(q, a, $('askgo'), past, chatData());
  if (t) { logPut(q, t, ctx, key.replace('chat:', 'asked:')); keep(t); }
  else if (a.isConnected) { const b = document.createElement('button'); b.type = 'button'; b.className = 'quiet again'; b.textContent = CHAT[lang].again; b.onclick = () => { if ($('askgo').disabled) return; const m = a.parentElement; m.previousElementSibling?.remove(); m.remove(); b.remove(); chatSend(q); }; $('clog').append(b); }
  a.onstream();
}
const grow = () => { const q = $('askq'); q.style.height = 'auto'; q.style.height = Math.min(150, q.scrollHeight+3)+'px'; };
$('askq').oninput = grow;
$('askq').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); chatSend($('askq').value); } };
$('askgo').onclick = () => chatSend($('askq').value);
$('cfab').onclick = () => chatShow(true); $('cx').onclick = () => chatShow(false);
$('cp').onkeydown = e => { if (e.key === 'Escape') { e.stopPropagation(); chatShow(false); } };
$('cclear').onclick = () => { const b = $('cclear'); if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = CHAT[lang].clear2; setTimeout(() => { delete b.dataset.sure; b.textContent = CHAT[lang].clear; }, 4000); return; } busy?.abort(); talk = []; save(chatKey(), talk); $('clog').textContent = ''; chatDraw(); };
/* клавиатура телефона не должна закрывать поле */
if (window.visualViewport) { const f = () => { const v = visualViewport; $('cp').style.setProperty('--kb', Math.max(0, innerHeight-v.height-v.offsetTop)+'px'); $('cp').style.setProperty('--vh', v.height+'px'); }; visualViewport.addEventListener('resize', f); visualViewport.addEventListener('scroll', f); f(); }
const askView = () => {};
$('askstop').onclick = () => busy?.abort();

/* форма, языки, навигация */
let picked = null, hits = [], act = -1, geoErr = false;
const country = cc => { if (!cc) return ''; try { return new Intl.DisplayNames([U.loc], {type:'region'}).of(cc); } catch { return cc; } };
const where = h => [h.region[lang] || h.region.en, country(h.cc)].filter((x, i, a) => x && x !== nameL(h) && a.indexOf(x) === i).join(', ');
/* «Treviso, Italy», «Тревизо Италия», «г. Москва»: ищем город, а страну и область берём как уточнение */
const landOf = cc => ['ru','ro','en','it','de','fr'].map(l => { try { return new Intl.DisplayNames([l], {type:'region'}).of(cc); } catch { return ''; } }).join(' ');
/* запасной список: главные города есть всегда, даже если большой список не загрузился */
const spare = q => { const s = PLACES.plain(q.split(',')[0]).trim(); if (s.length < 2) return []; return Object.entries(CITIES).filter(([n, c]) => PLACES.plain(n).startsWith(s) || PLACES.plain(c.lat_name).startsWith(s)).slice(0, 8).map(([n, c]) => ({names:{ru:n, ro:c.lat_name, en:c.lat_name}, region:{ru:'', ro:'', en:''}, cc:'', tz:c.tz, lat:c.lat, lon:c.lon, exact:[n, c.lat_name].some(x => PLACES.plain(x) === s)})); };
function lookup(text, max = 8) {
  const loc = LOCAL[lang]?.cities, q0 = PLACES.plain(text).trim(); if (loc && q0.length > 2) { const en = Object.keys(loc).filter(k => PLACES.plain(loc[k]).startsWith(q0)); if (en.length) { const hits = [...en.slice(0, 3).flatMap(k => lookupAll(k, 2).slice(0, 1)), ...lookupAll(text, max)], seen = new Set(); return hits.filter(h => { const k = h.lat+'|'+h.lon; return !seen.has(k) && seen.add(k); }).slice(0, max); } }
  return lookupAll(text, max);
}
function lookupAll(text, max = 8) {
  if (!PLACES.has()) return spare(text);
  const v = text.trim().replace(/^(г\.|гор\.|город|с\.|село|пос\.|посёлок|поселок|or\.|oraș|oraşul|orașul|city of)\s*(?=\S)/i, m => /[.\s]$/.test(m) ? '' : m);
  let r = PLACES.find(v, max); if (r.some(x => x.exact)) return r;
  const cut = v.includes(',') ? [[v.slice(0, v.indexOf(',')), v.slice(v.indexOf(',')+1)]] : v.split(/\s+/).map((_, i, w) => [w.slice(0, i).join(' '), w.slice(i).join(' ')]).slice(1).reverse();
  for (const [a, b] of cut) { const tail = PLACES.plain(b).trim(); if (!tail) { if (a.trim().length > 1) return PLACES.find(a, max); continue; }
    const all = PLACES.find(a, 60).filter(x => x.exact), fit = all.filter(x => PLACES.plain(Object.values(x.region).join(' ')+' '+landOf(x.cc)+' '+x.cc).includes(tail));
    if (fit.length) return fit.slice(0, max); if (v.includes(',') && all.length) return all.slice(0, max); }
  return r;
}
const goodTz = z => { for (const x of [z, {'Europe/Kyiv':'Europe/Kiev','Asia/Qostanay':'Asia/Almaty','America/Ciudad_Juarez':'America/Ojinaga'}[z]]) try { if (x) { new Intl.DateTimeFormat('en', {timeZone:x}); return x; } } catch {} return null; };
const shut = () => { $('citylist').hidden = true; $('city').setAttribute('aria-expanded','false'); $('city').removeAttribute('aria-activedescendant'); act = -1; };
const cityNote = () => { $('cityinfo').textContent = picked ? where(picked) : ''; };
function choose(h) { picked = h; $('city').value = nameL(h); $('lat').value = $('lon').value = $('tz').value = ''; $('manual').open = false; $('err').textContent = ''; shut(); cityNote(); }
function suggest() {
  const v = $('city').value.trim(); if (picked || v.length < 2 || document.activeElement !== $('city')) return shut();
  hits = lookup(v); act = -1; const wait = !PLACES.all() && !geoErr;
  $('citylist').innerHTML = hits.map((h, i) => `<li role="option" id="co-${i}" data-city="${i}" aria-selected="false"><b>${esc(nameL(h))}</b><span>${esc(where(h))}</span></li>`).join('') + (hits.length ? '' : `<li class="none">${wait ? U.city_wait : geoErr ? U.city_err : U.city_none}</li>`);
  $('citylist').hidden = false; $('city').setAttribute('aria-expanded','true');
}
setTimeout(() => PLACES.first().catch(() => {}), 1500); // список городов готов ещё до того, как его начнут искать
const geo = () => { geoErr = false; PLACES.load(suggest).catch(() => { geoErr = true; suggest(); }); };
$('city').onfocus = () => { geo(); suggest(); if (innerWidth <= 820) setTimeout(() => $('city').scrollIntoView({block:'start', behavior:calm() ? 'auto' : 'smooth'}), 250); };
$('city').oninput = () => { picked = null; cityNote(); if (!PLACES.all()) geo(); suggest(); };
/* ушли из поля, не выбрав из списка: ставим точное совпадение */
const setCity = () => { const v = $('city').value.trim(), old = editing >= 0 ? people[editing] : null; if (picked || v.length < 2 || (old && v === cityName(old))) return; const f = lookup(v), h = f.find(x => x.exact) || (f.length === 1 ? f[0] : null); if (h && !$('lat').value) choose(h); };
$('city').onblur = () => setTimeout(() => { if (document.activeElement === $('city')) return; setCity(); shut(); }, 200);
$('city').onkeydown = e => {
  if (e.key === 'Escape') return shut(); if ($('citylist').hidden || !hits.length) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); act = (act + (e.key === 'ArrowDown' ? 1 : act < 0 ? 0 : -1) + hits.length) % hits.length; hits.forEach((_, i) => $('co-'+i).setAttribute('aria-selected', i === act)); $('co-'+act).scrollIntoView({block:'nearest'}); $('city').setAttribute('aria-activedescendant','co-'+act); }
  else if (e.key === 'Enter') { e.preventDefault(); choose(hits[Math.max(0, act)]); }
};
pickable($('citylist'), '[data-city]', b => choose(hits[+b.dataset.city]));
try { $('zones').innerHTML = Intl.supportedValuesOf('timeZone').map(z => `<option value="${z}">`).join(''); } catch {}
$('notime').onchange = e => { $('time').disabled = e.target.checked; };
/* кнопка открывает карту сама: внутри claude.ai отправка формы может быть запрещена */
$('form').onsubmit = e => { e.preventDefault(); openChart(); };
$('go').onclick = () => openChart();
$('form').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.defaultPrevented && e.target.matches('input:not([type=checkbox])')) { e.preventDefault(); openChart(); } });
function openChart() {
  const err = (m, id) => { $('err').textContent = m; if (id) $(id).focus(); $('err').scrollIntoView({block:'nearest'}); }; $('err').textContent = ''; setCity();
  const date = $('date').value, time = $('notime').checked ? null : $('time').value, name = $('name').value.trim(), typed = $('city').value.trim();
  const old = editing >= 0 ? people[editing] : null, same = old && typed && typed === cityName(old), h = picked, tzOk = h && goodTz(h.tz);
  let place = tzOk ? {lat:h.lat, lon:h.lon, tz:tzOk, city:h.names.ru, names:h.names, region:h.region, cc:h.cc} : same ? {lat:old.lat, lon:old.lon, tz:old.tz, city:old.city, ...(old.names && {names:old.names, region:old.region, cc:old.cc})} : null;
  if (!place || $('lat').value) { const lat = parseFloat($('lat').value.replace(',','.')), lon = parseFloat($('lon').value.replace(',','.')), tz = $('tz').value.trim(); if (Math.abs(lat) <= 90 && Math.abs(lon) <= 180) { try { new Intl.DateTimeFormat('ru',{timeZone:tz||'?'}); place = {lat,lon,tz,city:typed}; } catch { return err(U.er_tz); } } }
  if (!date || date < '1920' || date > '2050') return err(U.er_date, 'date');
  if (time === '') return err(U.er_time, 'time');
  if (!place) { if (typed && !PLACES.has()) { err(U.city_wait); PLACES.first().then(() => openChart()).catch(() => err(U.city_err)); return; } return err(U.er_city, 'city'); }
  const rec = {id:(editing>=0 && people[editing]?.id) || String(Date.now()), name, date, time, ...place};
  const prev = cur; if (editing !== null && editing >= 0) { people[editing] = rec; cur = editing; } else { people.push(rec); cur = people.length-1; }
  editing = null;
  if (pairAdd && people.length > 1) { pairAdd = false; const keep = people.find(p => p.id === duo[0] && p.id !== rec.id) || people[prev] || people[0]; cur = people.indexOf(keep); duo = [keep.id, rec.id]; save('people', people); save('cur', cur); save('pair', duo); switchPerson(); location.hash = '#pair'; return; }
  save('people', people); save('cur', cur); switchPerson(); scrollTo(0,0); sunrise();
};
$('cancel').onclick = () => { editing = null; if (pairAdd) { pairAdd = false; location.hash = '#pair'; return; } render(); };
const fill = p => { $('name').value = p?.name||''; $('date').value = p?.date||''; $('time').value = p?.time||''; $('notime').checked = !!p && !p.time; $('time').disabled = !!p && !p.time; $('city').value = p ? cityName(p)||'' : ''; picked = null; $('cityinfo').textContent = p?.names ? where(p) : ''; const m = p && !p.names && !(CITIES[p.city] && CITIES[p.city].lat === p.lat); $('lat').value = m?p.lat:''; $('lon').value = m?p.lon:''; $('tz').value = m?p.tz:''; $('manual').open = !!m; $('err').textContent = ''; };
function switchPerson() { geoPick = null; elSel = skySel = lifeSel = orbSel = kZone = null; kStep = monSel = 0; busy?.abort(); spread = null; allRoles = false; sel = 'sun'; recalc(); render(); }
document.addEventListener('click', e => {
  /* сайт вокруг может ставить свои data-… на html и body: это не кнопки */
  let b = e.target.closest('[data-go],[data-act],[data-person],[data-sys],[data-row],[data-deep],[data-spread],[data-q],[data-sec],[data-lang],[data-vote],[data-route],[data-all],[data-career],[data-pair-add],[data-rel],[data-duo],[data-pp],[data-gtheme],[data-greg],[data-zoom],[data-gq],[data-geo],[data-wz],[data-wd],[data-karma],[data-del],[data-about],[data-flip],[data-solar],[data-exp],[data-mode],[data-tour],[data-el],[data-skp],[data-mk],[data-turn],[data-own],[data-today],[data-day],[data-shift],[data-cal],[data-life],[data-lifego],[data-lifeai],[data-orb],[data-live],[data-heart],[data-purse],[data-kin],[data-sect],[data-might],[data-long],[data-mday],[data-kstep],[data-kzone],[data-mon]'); if (b === document.documentElement || b === document.body) b = null; if (panned) { panned = false; return; } if (!b) { const m = e.target.closest('#mapbox svg'); if (m) mapTap(e, m); return; } const d = b.dataset;
  if (d.go) { location.hash = d.go; if (d.fix) setTimeout(() => { editing = cur; fill(person()); chartView(); $('time').focus(); }, 60); }
  else if (d.del) {
    if (d.del === '1') { d.del = '2'; b.textContent = WX[lang].del2; setTimeout(() => { if (b.isConnected) { b.dataset.del = '1'; b.textContent = WX[lang].del; } }, 4000); return; }
    const id = person().id; people.splice(cur, 1); cur = 0; duo = duo.filter(x => x !== id); save('people', people); save('cur', cur); save('pair', duo);
    try { Object.keys(localStorage).filter(k => ['day','votes','route','week','chat','asked','solar','moon'].some(x => k === `rouge:${x}:${id}`) || (k.startsWith('rouge:rel:') && k.slice(10).split('-').includes(id))).forEach(k => localStorage.removeItem(k)); } catch {}
    editing = null; fill(null); switchPerson(); scrollTo(0,0);
  }
  else if (d.greg) { geoReg = d.greg; const y = scrollY; mapView(); scrollTo(0, y); document.querySelector(`[data-greg=${geoReg}]`).focus({preventScroll:true}); }
  else if (d.gtheme) { geoTheme = d.gtheme; mapView(); document.querySelector(`[data-gtheme=${geoTheme}]`).focus({preventScroll:true}); }
  else if (d.zoom) { const m = $('mapbox'), cx = (m.scrollLeft+m.clientWidth/2)/m.scrollWidth, cy = (m.scrollTop+m.clientHeight/2)/m.scrollHeight; geoZoom = Math.max(1, Math.min(6, geoZoom*(d.zoom > 0 ? 1.6 : 1/1.6))); m.firstElementChild.style.width = geoZoom*100+'%'; m.scrollLeft = cx*m.scrollWidth-m.clientWidth/2; m.scrollTop = cy*m.scrollHeight-m.clientHeight/2; zoomBtns(); }
  else if (d.wz) { const w = weekGet(); w.z = d.wz; weekPut(w); karmaWeek(); }
  else if (d.wd) { const w = weekGet(), i = +d.wd; w.days = w.days.includes(i) ? w.days.filter(x => x !== i) : [...w.days, i]; weekPut(w); karmaWeek(); document.querySelector(`[data-wd="${i}"]`).focus({preventScroll:true}); }
  else if (d.karma) karmaAsk(b);
  else if (d.gq) geoChoose(geoHits[+d.gq]);
  else if (d.geo) { const L = Object.keys(ACG_THEME).map(t => `${GEOTXT[lang].theme[t]}: ${acgCities(geoNow().B, HUBS, t).map(x => `${nameL(x.c)} (${x.why.map(w => `${NAMES[w.k]} ${w.ang.toUpperCase()} ${Math.round(w.km)} км`).join(', ')})`).join('; ')}`).join('\n'); askClaude(`Астрокартография. Города по темам, расстояния посчитаны точно, новых линий и городов не придумывай:\n${L}\nНапиши 5–6 абзацев: какие 3–4 города важнее всего и почему, для чего каждый подходит (жить, учиться, съездить), какой город обойти или ехать туда с пониманием, как это связано с натальной картой. Скажи честно, что это традиция без доказательств и что решение о переезде принимают по работе, документам, безопасности и людям.`, b.nextElementSibling, b); }
  else if (d.pairAdd) { pairAdd = true; editing = people.length ? -1 : null; fill(null); location.hash = '#chart'; setTimeout(() => $('name').focus(), 60); }
  else if (d.pp) showPop(d.pp, b);
  else if (d.rel) { save('rel:'+[...duo].sort().join('-'), d.rel); pairView(); }
  else if (d.duo) askClaude(`Разбери этих двух людей вместе: 5–7 абзацев. Что их по-настоящему держит, где больное место, как это выглядит в обычный день, как ссориться и мириться, один шаг на эту неделю для каждого. Обращайся к ним на «вы», называй по именам. Не решай за них, быть ли вместе. Если карты указывают на контроль или ревность, скажи, что давление и страх в отношениях нельзя оправдать картой.`, b.nextElementSibling, b, [], duoText());
  else if (d.lang) langPick(d.lang);
  else if (d.act) { editing = d.act === 'edit' ? cur : -1; fill(d.act === 'edit' ? person() : null); chartView(); $('name').focus(); }
  else if (d.person) { cur = +d.person; save('cur', cur); switchPerson(); }
  else if (d.sys) { system = d.sys; save('system', system); recalc(); chartView(); }
  else if (d.row) { sel = d.row; detail(); if (innerWidth <= 820) showPop('k:'+sel, b); }
  else if (d.q) chatSend(d.q);
  else if (d.flip) flipCard(b);
  else if (d.about) chatShow(true, CHAT[lang].aboutq(d.about));
  else if (d.sec) { e.preventDefault(); const fo = $('s-'+d.sec).querySelector('.fold'); if (fo) fo.open = true; $('s-'+d.sec).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}); }
  else if (d.vote) { const k = 'votes:'+person().id, v = load(k, {}); v[d.vote] === +d.v ? delete v[d.vote] : v[d.vote] = +d.v; save(k, v); careerView(); }
  else if (d.route) { const k = 'route:'+person().id, o = load(k, null); if (!o || o.i !== +d.route) save(k, {i:+d.route, done:[]}); careerView(); $('route')?.scrollIntoView({block:'center'}); }
  else if (d.all) { allRoles = true; careerView(); }
  else if (d.career) { const p = person(), v = load('votes:'+p.id, {}), R = careerRank(C, v), r = load('route:'+p.id, null), pick = x => Object.keys(v).filter(i => v[i] === x).map(i => ROLES[i].n).join(', ') || 'нет'; askClaude(`Составь карьерный маршрут. Подбор приложения: ${R.slice(0,5).map(x => `${x.n} (${x.why.slice(0,4).join('; ')})`).join(' | ')}. Человек отметил «моё»: ${pick(1)}; «не моё»: ${pick(-1)}; выбранный путь: ${r ? ROLES[r.i].n : 'не выбран'}. Напиши: какое сочетание направлений самое сильное и почему; что в работе понравится, а что надоест через полгода; какую роль попробовать первой; план на 7 дней, месяц и три месяца; лучшие окна по транзитам. Отметки человека важнее карты. Не обещай доход.`, b.nextElementSibling, b); }
  else if (d.mode) { setMode(d.mode); save('mode', mode); }
  else if (d.tour) tourGo();
  else if (d.live) liveSet(d.live);
  else if (d.heart) heartSet(d.heart);
  else if (d.purse) purseSet(d.purse);
  else if (d.kin) kinSet(d.kin);
  else if (d.sect) sectSet(d.sect);
  else if (d.might) mightSet(d.might);
  else if (d.long) longSet(+d.long);
  else if (d.mday) moonDay(d.mday);
  else if (d.orb) { orbSet(+d.orb); if (innerWidth <= 820) $('orbc').scrollIntoView({block:'nearest', behavior:calm() ? 'auto' : 'smooth'}); }
  else if (d.kstep) { const nav = b.classList.contains('quiet'), up = +d.kstep > kStep; kStep = +d.kstep; $('kpath').innerHTML = kPath(); const q = $('kpath').querySelectorAll('.row button'); (nav ? q[up ? 1 : 0].disabled ? q[up ? 0 : 1] : q[up ? 1 : 0] : $('kpath').querySelectorAll('.steps4 button')[kStep]).focus({preventScroll:true}); }
  else if (d.kzone) { kZone = d.kzone; const y = scrollY; karmaView(); scrollTo(0, y); document.querySelector(`[data-kzone=${kZone}]`).focus({preventScroll:true}); if (innerWidth <= 820) $('zcard').scrollIntoView({block:'nearest', behavior:calm() ? 'auto' : 'smooth'}); }
  else if (d.mon) { monSel = +d.mon; $('wx').innerHTML = weather(yearM); document.querySelector(`[data-mon="${monSel}"]`).focus({preventScroll:true}); }
  else if (d.life) { lifeSet(+d.life); if (innerWidth <= 820) $('lcard').scrollIntoView({block:'nearest', behavior:calm() ? 'auto' : 'smooth'}); }
  else if (d.lifego) { lifeSet(lifeSel+ +d.lifego); const n = document.querySelector(`[data-lifego="${d.lifego}"]`); (n.disabled ? document.querySelector('[data-lifego]:not(:disabled)') : n)?.focus({preventScroll:true}); }
  else if (d.lifeai) askClaude(`Разбери мою линию жизни простыми словами, без терминов: 5–6 абзацев. Чем был важен последний прошедший большой период, что происходит сейчас, к чему готовиться в следующем и что полезно сделать уже в этом году. Связывай с моей картой. Не говори о продолжительности жизни, болезнях и смерти, событий не обещай.\n\n${lifeText()}`, b.nextElementSibling, b);
  else if (d.today) askClaude(`Что мне важно в этот день? 3–4 коротких абзаца простыми словами, без терминов: общее настроение, лучшее время дня и для чего, где быть осторожнее, один маленький шаг. Опирайся на Луну этого дня и мою карту, событий не обещай.\n\n${todayText()}`, b.nextElementSibling, b);
  else if (d.day) { const [y, m, n] = d.day.split('-').map(Number), t = new Date(y, m-1, n); dayPick = +t === +day0(new Date()) ? null : t; busy?.abort(); todayView(); scrollTo({top:0, behavior:calm() ? 'auto' : 'smooth'}); document.querySelector(`[data-day="${d.day}"]`)?.focus({preventScroll:true}); }
  else if (d.shift) { const t = +d.shift ? plusD(dayPick || day0(new Date()), +d.shift) : day0(new Date()); dayPick = +t === +day0(new Date()) ? null : t; calM = null; busy?.abort(); todayView(); (document.querySelector(`[data-shift="${d.shift}"]`) || document.querySelector('[data-shift="1"]')).focus({preventScroll:true}); }
  else if (d.cal) { calM = new Date(calM.getFullYear(), calM.getMonth()+ +d.cal, 1); busy?.abort(); const y = scrollY; todayView(); scrollTo(0, y); document.querySelector(`[data-cal="${d.cal}"]`).focus({preventScroll:true}); }
  else if (d.el) { elSel = +d.el; document.querySelectorAll('[data-el]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('eltext').innerHTML = elText(); }
  else if (d.skp) { skySel = d.skp; const k = b.tagName === 'BUTTON'; skyDraw(); if (k) document.querySelector(`#skup [data-skp=${skySel}]`)?.focus({preventScroll:true}); }
  else if (d.mk) { const [r, i] = d.mk.split(':').map(Number); buildSet(made.map((v, j) => j === r ? i : v)); }
  else if (d.turn) { const [r, i] = d.turn.split(':').map(Number); buildSet(made.map((v, j) => j === r ? v+i : v)); }
  else if (d.own) buildSet(d.own === '?' ? RING.map(r => Math.floor(Math.random()*r.n)) : ownMade(d.own));
  else if (d.exp) expOpen(d.exp);
  else if (d.solar === 'ai') askClaude(`Разбери мой личный год по соляру: 5–7 абзацев. Главная тема года и почему; любовь и отношения; работа и деньги; дом и силы; два или три самых важных периода с датами; что начать и что отложить. Связывай соляр с натальной картой, не обещай событий.\n\n${solarText()}`, b.nextElementSibling, b);
  else if (d.solar === 'home') { solSave({home:true}); document.querySelector('[data-solar="edit"]')?.focus({preventScroll:true}); }
  else if (d.solar === 'edit') { solEdit = true; solarView(); $('scity')?.focus({preventScroll:true}); }
  else if (d.deep) askClaude(`Раскрой тему «${d.deep}» на глубине личной консультации: 5–7 абзацев. Начни с самого неочевидного вывода, который следует из сочетания нескольких показателей. Затем: откуда это растёт, как проявляется в обычный вторник, какая тень у этой силы, что сделать на этой неделе.`, b.nextElementSibling, b);
  else if (d.spread) askClaude(`Расклад Таро из трёх карт. Вопрос: ${$('tq').value.trim()||'общий, без уточнения'}. ${spread.map((x,i)=>`${U.spos[i]}: ${DECK[x.id].n}${x.rev?U.rev:''}`).join('; ')}. Свяжи карты между собой и с натальной картой через соответствия Золотой Зари. 4–5 абзацев, в конце один конкретный шаг.`, b.nextElementSibling, b);
});
document.addEventListener('change', e => { if (e.target.dataset?.side) { duo[+e.target.dataset.side] = e.target.value; save('pair', duo); busy?.abort(); pairView(); $(e.target.id).focus(); return; } const i = e.target.dataset?.step; if (i == null) return; const k = 'route:'+person().id, r = load(k, null); if (!r) return; r.done = r.done.filter(x => x !== +i); if (e.target.checked) r.done.push(+i); save(k, r); });
const V = {today:todayView, chart:chartView, reading:readingView, career:careerView, pair:pairView, map:mapView, karma:karmaView, tarot:tarotView, time:timeView, solar:solarView, basics:basicsView, ask:askView};
function render() {
  shutPop();
  if (pairAdd && location.hash !== '#chart') { pairAdd = false; editing = null; }
  const v = V[location.hash.slice(1)] ? location.hash.slice(1) : 'chart'; for (const k in V) $('v-'+k).hidden = k !== v;
  document.querySelectorAll('header nav a').forEach(a => { if (a.hash === '#'+v) { a.setAttribute('aria-current','page'); const n = a.parentElement; n.scrollLeft = a.offsetLeft-n.offsetLeft-n.clientWidth/2+a.offsetWidth/2; } else a.removeAttribute('aria-current'); });
  langDraw(); V[v](); chatPlace(); riseAll(v);
}
addEventListener('hashchange', () => { render(); scrollTo(0,0); });
/* выбор языка: кнопка с глобусом и список */
const LANG_LIST = {ru:'Русский', ro:'Română', en:'English', it:'Italiano', es:'Español'};
/* новые языки лежат отдельными файлами и грузятся, когда их выбрали */
const langLoad = l => PACKS[l] || !LANG_LIST[l] ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = l+'.js'; s.onload = ok; s.onerror = () => { s.remove(); no(); }; document.head.append(s); }).then(() => { WX[l] = LOCAL[l].WX; ASK[l] = LOCAL[l].ASK; });
async function langPick(l) {
  try { await langLoad(l); } catch { $('langb').querySelector('span').textContent = '!'; return; }
  busy?.abort(); setLang(l); save('lang', lang); if (picked) $('city').value = nameL(picked); cityNote(); render();
}
const langOpen = on => { $('langm').hidden = !on; $('langb').setAttribute('aria-expanded', on); };
function langDraw() { $('langb').querySelector('span').textContent = lang.toUpperCase(); $('langm').innerHTML = Object.keys(LANG_LIST).map(l => `<button type="button" data-lang="${l}" lang="${l}" aria-pressed="${l === lang}">${LANG_LIST[l]}</button>`).join(''); }
$('langb').addEventListener('click', () => langOpen($('langm').hidden));
document.addEventListener('click', e => { if (!e.target.closest('#langb')) langOpen(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('langm').hidden) { langOpen(false); $('langb').focus(); } });
const lang0 = load('lang', 'ru'); setLang(lang0); setMode(mode); recalc(); render(); intro(); if (!PACKS[lang0] && LANG_LIST[lang0]) langPick(lang0);
const gotClaude = s => { sample = s || null; asked = true; document.querySelectorAll('.ai').forEach(x => x.hidden = !s); chatDraw(); };
if (window.claude?.use) claude.use('sample').then(gotClaude).catch(() => gotClaude(null)); else gotClaude(null);
}
