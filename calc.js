// Расчёт натальной карты: тропический зодиак, геоцентрические видимые положения, эклиптика даты.
const A = Astronomy, D2R = Math.PI/180;
const norm = x => ((x % 360) + 360) % 360;
const sind = x => Math.sin(x*D2R), cosd = x => Math.cos(x*D2R), tand = x => Math.tan(x*D2R);
const angDist = (a, b) => { const d = Math.abs(norm(a-b)); return d > 180 ? 360-d : d; };
const PL = ['sun','moon','mercury','venus','mars','jupiter','saturn','uranus','neptune','pluto'];
const BODY = {sun:'Sun',mercury:'Mercury',venus:'Venus',mars:'Mars',jupiter:'Jupiter',saturn:'Saturn',uranus:'Uranus',neptune:'Neptune',pluto:'Pluto'};

const eclLon = (vec, time) => A.SphereFromVector(A.RotateVector(A.Rotation_EQJ_ECT(time), vec)).lon;

function chironLon(time) {
  const at = t => { // интерполяция Эрмита по положению и скорости
    const x = (t.tt + 2451545 - CHIRON.jd0)/CHIRON.step, i = Math.floor(x), s = x-i, p = CHIRON.rows[i], q = CHIRON.rows[i+1];
    if (!p || !q) return null;
    const h = CHIRON.step/1000, a = 2*s**3-3*s**2+1, b = s**3-2*s**2+s, c = -2*s**3+3*s**2, d = s**3-s**2;
    return [0,1,2].map(k => a*p[k] + b*h*p[k+3] + c*q[k] + d*h*q[k+3]);
  };
  const e = A.HelioVector('Earth', time);
  let c = at(time); if (!c) return null;
  for (let n = 0; n < 2; n++) {
    const r = Math.hypot(c[0]-e.x, c[1]-e.y, c[2]-e.z);
    c = at(time.AddDays(-r/173.1446));
  }
  return eclLon(new A.Vector(c[0]-e.x, c[1]-e.y, c[2]-e.z, time), time);
}
function trueNode(time) {
  const s = A.GeoMoonState(time), r = A.Rotation_EQJ_ECT(time);
  const p = A.RotateVector(r, new A.Vector(s.x,s.y,s.z,time)), v = A.RotateVector(r, new A.Vector(s.vx,s.vy,s.vz,time));
  const hx = p.y*v.z-p.z*v.y, hy = p.z*v.x-p.x*v.z;
  return norm(Math.atan2(hx, -hy)/D2R);
}
const meanLilith = time => { const T = time.tt/36525; return norm(83.3532465 + 4069.0137287*T - 0.01032*T*T + 180); };

function lonOf(key, time) {
  if (key === 'moon') return norm(A.EclipticGeoMoon(time).lon);
  if (key === 'sun') return norm(A.SunPosition(time).elon);
  if (key === 'chiron') return chironLon(time);
  if (key === 'node') return trueNode(time);
  if (key === 'lilith') return meanLilith(time);
  return norm(eclLon(A.GeoVector(BODY[key], time, true), time));
}

function houses(time, lat, lon) {
  const eps = A.e_tilt(time).tobl, ramc = norm(A.SiderealTime(time)*15 + lon);
  const raToLon = ra => norm(Math.atan2(sind(ra), cosd(ra)*cosd(eps))/D2R);
  const mc = raToLon(ramc);
  const asc = norm(Math.atan2(cosd(ramc), -(sind(ramc)*cosd(eps) + tand(lat)*sind(eps)))/D2R);
  let cusps = null;
  if (Math.abs(lat) < 66) {
    const cusp = (f, below) => {
      let l = raToLon(below ? ramc+180-90*f : ramc+90*f);
      for (let i = 0; i < 60; i++) {
        const dec = Math.asin(sind(eps)*sind(l)), ad = Math.asin(Math.max(-1, Math.min(1, tand(lat)*Math.tan(dec))))/D2R;
        l = raToLon(below ? ramc+180-(90-ad)*f : ramc+(90+ad)*f);
      }
      return l;
    };
    const c11 = cusp(1/3), c12 = cusp(2/3), c2 = cusp(2/3, true), c3 = cusp(1/3, true), o = x => norm(x+180);
    cusps = [asc, c2, c3, o(mc), o(c11), o(c12), o(asc), o(c2), o(c3), mc, c11, c12];
  }
  return {asc, mc, placidus: cusps, whole: Array.from({length:12}, (_, i) => norm(Math.floor(asc/30)*30 + i*30))};
}
const houseOf = (lon, cusps) => { for (let i = 0; i < 12; i++) if (norm(lon-cusps[i]) < norm(cusps[(i+1)%12]-cusps[i])) return i+1; return 12; };

// Местное время города → UTC по исторической базе часовых поясов браузера
function zoneOffset(ms, tz) {
  const p = {}; new Intl.DateTimeFormat('en-US', {timeZone:tz, hourCycle:'h23', year:'numeric', month:'numeric', day:'numeric', hour:'numeric', minute:'numeric', second:'numeric'}).formatToParts(ms).forEach(x => p[x.type] = +x.value);
  return Date.UTC(p.year, p.month-1, p.day, p.hour, p.minute, p.second) - ms;
}
function localToUTC(date, time, tz) {
  const [y,m,d] = date.split('-').map(Number), [h,n] = time.split(':').map(Number), wall = Date.UTC(y,m-1,d,h,n);
  let u = wall - zoneOffset(wall, tz); u = wall - zoneOffset(u, tz);
  return new Date(u);
}

const ASPECTS = [{k:'conj',a:0,n:'соединение'},{k:'sext',a:60,n:'секстиль'},{k:'sq',a:90,n:'квадрат'},{k:'tri',a:120,n:'трин'},{k:'opp',a:180,n:'оппозиция'}];
const orbFor = (a, b, k) => { const L = ['sun','moon'], lum = L.includes(a) || L.includes(b); return k === 'sext' ? 4 : lum ? 8 : 6; };
function aspectsOf(pts) {
  const keys = Object.keys(pts), out = [];
  for (let i = 0; i < keys.length; i++) for (let j = i+1; j < keys.length; j++) {
    const a = keys[i], b = keys[j], minor = x => ['asc','mc','node','chiron','lilith'].includes(x);
    if (minor(a) && minor(b)) continue;
    const d = angDist(pts[a].lon, pts[b].lon);
    for (const s of ASPECTS) { const orb = Math.abs(d-s.a), max = minor(a)||minor(b) ? 3 : orbFor(a,b,s.k); if (orb <= max) out.push({a, b, k:s.k, orb, w:1-orb/(max+1)}); }
  }
  return out.sort((x,y) => x.orb-y.orb);
}

// person: {date, time|null, lat, lon, tz}
function natal(p, system = 'placidus') {
  const known = !!p.time && !p.hide, utc = localToUTC(p.date, p.time || '12:00', p.tz), t = A.MakeTime(utc), t2 = t.AddDays(1/24), pts = {};
  for (const k of [...PL, 'node', 'chiron', 'lilith']) {
    const lon = lonOf(k, t); if (lon == null || isNaN(lon)) continue;
    const d = ((lonOf(k, t2)-lon+540)%360)-180;
    pts[k] = {lon, sign:Math.floor(lon/30), deg:lon%30, retro: d < 0 && !['node','lilith'].includes(k)};
  }
  const c = {person:p, known, utc, pts, system};
  if (known) {
    const h = houses(t, p.lat, p.lon); c.h = h; c.cusps = system === 'placidus' && h.placidus ? h.placidus : h.whole;
    c.polar = !h.placidus;
    for (const k in pts) { pts[k].house = houseOf(pts[k].lon, c.cusps); pts[k].wh = houseOf(pts[k].lon, h.whole); }
    for (const k of ['asc','mc']) pts[k] = {lon:h[k], sign:Math.floor(h[k]/30), deg:h[k]%30, house:k==='asc'?1:10};
    c.day = houseOf(pts.sun.lon, h.placidus || h.whole) > 6;
    const s = pts.sun.lon, m = pts.moon.lon; c.fortune = norm(h.asc + (c.day ? m-s : s-m));
  }
  c.asp = aspectsOf(pts);
  const el = [0,0,0,0], mo = [0,0,0], wt = {sun:3,moon:3,asc:3,mercury:2,venus:2,mars:2,jupiter:1,saturn:1};
  for (const k in wt) if (pts[k]) { el[pts[k].sign%4] += wt[k]; mo[pts[k].sign%3] += wt[k]; }
  c.el = el; c.mo = mo; c.elSum = el.reduce((a,b)=>a+b);
  c.moonAge = norm(pts.moon.lon-pts.sun.lon);
  return c;
}
const RULER = ['mars','venus','mercury','moon','sun','mercury','venus','mars','jupiter','saturn','saturn','jupiter'];

// Транзиты медленных планет к натальным точкам: окна с орбисом до 1°
function transits(c, from, days) {
  const T0 = A.MakeTime(from), targets = ['sun','moon','mercury','venus','mars','asc','mc'].filter(k => c.pts[k]), out = [];
  for (const tr of ['jupiter','saturn','uranus','neptune','pluto']) {
    const L = []; for (let d = 0; d <= days; d++) L.push(lonOf(tr, T0.AddDays(d)));
    for (const k of targets) for (const s of ASPECTS) {
      if (s.k === 'sext') continue;
      let w = null;
      for (let d = 0; d <= days+1; d++) {
        const o = d <= days ? Math.abs(angDist(L[d], c.pts[k].lon)-s.a) : 9;
        if (o <= 1) { w = w || {tr, k, asp:s.k, start:d, best:9}; w.end = d; if (o < w.best) { w.best = o; w.peak = d; } }
        else if (w) { out.push(w); w = null; }
      }
    }
  }
  const dt = d => { const x = new Date(from); x.setDate(x.getDate()+d); return x; };
  return out.map(w => ({...w, d0:dt(w.start), d1:dt(w.end), dp:dt(w.peak)})).sort((a,b) => a.start-b.start || a.peak-b.peak);
}
function profection(c, today) {
  const [y,m,d] = c.person.date.split('-').map(Number); let age = today.getFullYear()-y;
  if (today.getMonth()+1 < m || (today.getMonth()+1 === m && today.getDate() < d)) age--;
  age = Math.max(0, age); const house = age%12+1, sign = c.known ? (c.pts.asc.sign+age)%12 : null;
  return {age, house, sign, ruler: sign == null ? null : RULER[sign]};
}
