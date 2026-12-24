/* экспорт: собирает тексты со страницы в PDF или в обычный текст */
const EXP = {
ru:{open:'Сохранить разбор', h:'Сохранить разбор', p:'Выбери, что войдёт в файл.', parts:{chart:'Карта и положения планет', me:'Портрет и дата рождения', mate:'Кто тебе подходит', more:'Остальные темы разбора', solar:'Соляр на год'}, pdf:'Сохранить PDF', copy:'Скопировать текст', work:'Готовлю файл…', done:'Файл готов.', copied:'Текст скопирован. Вставь его в заметки или в сообщение.', manual:'Скопировать само не получилось. Выдели текст ниже и скопируй.', nopdf:'Здесь Claude не разрешает сохранять файлы. Можно скопировать текст.', wait:'Проверяю, можно ли сохранить файл…', declined:'Сохранение отменено.', busy:'Окно сохранения уже открыто. Подожди немного и попробуй снова.', bad:c=>`Файл не получился. Попробуй ещё раз или скопируй текст. Код: ${c}`, lib:'Не загрузилась часть для PDF. Проверь интернет или скопируй текст.', none:'Отметь хотя бы один раздел.', close:'Закрыть', planets:'Положения планет', asp:'Главные связи', priv:'В файле есть имя и дата рождения. Отправляй его тем, кому доверяешь.'},
ro:{open:'Salvează analiza', h:'Salvează analiza', p:'Alege ce intră în fișier.', parts:{chart:'Harta și pozițiile planetelor', me:'Portretul și data nașterii', mate:'Cine ți se potrivește', more:'Celelalte teme ale analizei', solar:'Revoluția solară a anului'}, pdf:'Salvează PDF', copy:'Copiază textul', work:'Pregătesc fișierul…', done:'Fișierul e gata.', copied:'Textul a fost copiat. Lipește-l în notițe sau într-un mesaj.', manual:'Copierea automată nu a reușit. Selectează textul de mai jos și copiază-l.', nopdf:'Aici Claude nu permite salvarea fișierelor. Poți copia textul.', wait:'Verific dacă fișierul poate fi salvat…', declined:'Salvarea a fost anulată.', busy:'Fereastra de salvare e deja deschisă. Așteaptă puțin și încearcă din nou.', bad:c=>`Fișierul nu a reușit. Încearcă din nou sau copiază textul. Cod: ${c}`, lib:'Partea pentru PDF nu s-a încărcat. Verifică internetul sau copiază textul.', none:'Bifează cel puțin o secțiune.', close:'Închide', planets:'Pozițiile planetelor', asp:'Legăturile principale', priv:'Fișierul conține numele și data nașterii. Trimite-l celor în care ai încredere.'},
en:{open:'Save the reading', h:'Save the reading', p:'Choose what goes into the file.', parts:{chart:'Chart and planet positions', me:'Portrait and birth date', mate:'Who suits you', more:'Other topics of the reading', solar:'Solar return for the year'}, pdf:'Save PDF', copy:'Copy text', work:'Preparing the file…', done:'The file is ready.', copied:'The text is copied. Paste it into notes or a message.', manual:'Automatic copying did not work. Select the text below and copy it.', nopdf:'Claude does not allow saving files here. You can copy the text.', wait:'Checking whether a file can be saved…', declined:'Saving was cancelled.', busy:'A save window is already open. Wait a little and try again.', bad:c=>`The file did not work. Try again or copy the text. Code: ${c}`, lib:'The PDF part did not load. Check your internet or copy the text.', none:'Tick at least one section.', close:'Close', planets:'Planet positions', asp:'Main links', priv:'The file contains a name and a birth date. Send it to people you trust.'}};

/* текст узла: подпись отделяем двоеточием, соседние блоки пробелом */
function expInline(n) {
  let s = ''; for (const x of n.childNodes) { if (x.nodeType === 3) { s += x.data; continue; } if (x.nodeType !== 1 || x.matches('.why,svg,button,.ic,em')) continue; const t = expInline(x); s += x.tagName === 'BR' ? '\n' : x.matches('.lab,.months12 b') ? ` ${t}: ` : x.matches('b,span,small,em,div') ? ` ${t} ` : t; }
  return s.replace(/[ \t\r]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/ ([.,;:])/g, '$1').trim();
}
/* блоки: [{t: h1|h2|h3|p|li|why|ai, s}] */
function expBlocks(root) {
  const out = [], put = (t, s) => { if (s) out.push({t, s}); };
  const why = n => n.querySelectorAll('.why').forEach(w => put('why', expInline(w)));
  (function walk(n) {
    for (const x of n.children) {
      if (x.matches('[data-x],button,svg,input,.scroll,.bar,.tl,.meter,.art,.wheelbox,.months')) continue;
      if (x.matches('.ai')) { const a = x.querySelector('.ans'); if (a && !a.hidden && a.textContent.trim()) put('ai', a.textContent.trim()); continue; }
      const h = x.matches('h1,h2') ? 'h2' : x.matches('h3,h4') ? 'h3' : x.tagName === 'SUMMARY' ? (x.querySelector('h2') ? 'h2' : 'h3') : '';
      if (h) put(h, expInline(x)); else if (x.matches('.why')) put('why', expInline(x)); else if (x.matches('p,li')) { put(x.tagName === 'LI' ? 'li' : 'p', expInline(x)); why(x); } else if (x.matches('.tend,.lab')) put('p', expInline(x)); else walk(x);
    }
  })(root);
  return out;
}
const expText = (title, sub, blocks) => [title, sub, ...blocks.filter(b => b.t !== 'svg' && b.t !== 'page').map(b => b.t === 'h2' ? '\n\n'+b.s.toUpperCase()+'\n' : b.t === 'h3' ? '\n'+b.s : b.t === 'li' ? '• '+b.s : b.t === 'why' ? '('+b.s+')' : b.t === 'ai' ? NAMES.moon+' (AI): '+b.s : b.s)].join('\n').replace(/\n{3,}/g, '\n\n');

/* библиотека PDF грузится только когда нужна */
const expLib = (() => { let job = null; const one = (f, sri) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.12/'+f; s.integrity = 'sha512-'+sri; s.crossOrigin = 'anonymous'; s.onload = ok; s.onerror = () => { s.remove(); no({code:'lib'}); }; document.head.append(s); });
  return () => job = job || one('pdfmake.min.js', 'axXaF5grZBaYl7qiM6OMHgsgVXdSLxqq0w7F4CQxuFyrcPmn0JfnqsOtYHUun80g6mRRdvJDrTCyL8LQqBOt/Q==').then(() => one('vfs_fonts.min.js', 'EFlschXPq/G5zunGPRSYqazR1CMKj0cQc8v6eMrQwybxgIbhsfoO5NAMQX3xFDQIbFlViv53o7Hy+yCWw6iZxA==')).catch(e => { job = null; throw e; }); })();
async function expPdf(title, sub, blocks) {
  await expLib();
  const st = {h2:{fontSize:20, bold:true, color:'#8d0a2c', margin:[0,20,0,8]}, h3:{fontSize:13, bold:true, color:'#4d0519', margin:[0,11,0,4]}, p:{margin:[0,0,0,6]}, li:{margin:[0,0,0,5]}, why:{fontSize:9, color:'#93304a', margin:[0,0,0,7]}, ai:{margin:[0,4,0,8], italics:true}};
  const body = blocks.map(b => b.t === 'svg' ? {svg:b.s, width:b.w || 330, alignment:'center', margin:[0,8,0,14]} : b.t === 'li' ? {ul:[b.s], markerColor:'#c4123a', style:'li'} : {text:b.t === 'ai' ? NAMES.moon+' (AI): '+b.s : b.s, style:b.t, ...(b.br ? {pageBreak:'before'} : {}), ...(b.t[0] === 'h' ? {headlineLevel:1} : {})});
  const doc = {pageSize:'A4', pageMargins:[52,54,52,54], info:{title}, defaultStyle:{fontSize:11, lineHeight:1.28, color:'#4d0519'}, styles:st, background:(_, z) => ({canvas:[{type:'rect', x:0, y:0, w:z.width, h:z.height, color:'#fdf3ee'}, {type:'rect', x:0, y:0, w:z.width, h:12, color:'#8d0a2c'}]}), footer:(i, n) => ({text:`Anima   ${i} / ${n}`, alignment:'center', fontSize:9, color:'#93304a', margin:[0,16,0,0]}),
    pageBreakBefore:(n, next) => n.headlineLevel === 1 && n.startPosition.top > 730, content:[{text:title, fontSize:30, bold:true, color:'#8d0a2c'}, {text:sub, margin:[0,4,0,6], color:'#93304a'}, ...body]};
  return new Promise((ok, no) => { try { pdfMake.createPdf(doc).getBlob(ok); } catch (e) { no(e); } });
}
