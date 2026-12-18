/* Ôn thi IS401 — ứng dụng một trang, lưu tiến độ trong localStorage */
'use strict';
const $ = s => document.querySelector(s), app = $('#app');
const LS = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem('is401.' + k)); return v ?? d } catch { return d } },
  set(k, v) { localStorage.setItem('is401.' + k, JSON.stringify(v)) }
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
const L = 'ABCD';
const mmss = s => { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') };
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 1800) };

/* ---------- biểu tượng ---------- */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  sigma: '<path d="M18 7V4H6l6 8-6 8h12v-3"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  table: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.8-9.8M17 6l3 3M14.5 8.5l2 2"/>',
  quiz: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="m8.5 9 1.5 1.5L13 7.5M8.5 15.5h7"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  blank: '<rect x="3" y="7" width="18" height="10" rx="3"/><path d="M7 12h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  tr: '<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
  flag: '<path d="M5 21V4h11l-1.5 4L16 12H5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  redo: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19.5V4.5M8 7h8"/>',
  warn: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17v.5"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>'
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

/* ---------- tô màu SQL ---------- */
const KW = new Set(('SELECT FROM WHERE GROUP BY HAVING ORDER ASC DESC TOP DISTINCT JOIN INNER LEFT RIGHT FULL OUTER CROSS ON AS AND OR NOT IN IS NULL EXISTS BETWEEN LIKE UNION ALL INTERSECT EXCEPT INSERT INTO VALUES UPDATE SET DELETE CREATE ALTER DROP TABLE VIEW PROCEDURE PROC TRIGGER INDEX CLUSTERED NONCLUSTERED DATABASE PRIMARY KEY FOREIGN REFERENCES UNIQUE CHECK DEFAULT CONSTRAINT CASCADE ADD COLUMN BEGIN END IF ELSE WHILE RETURN DECLARE EXEC EXECUTE OUTPUT AFTER INSTEAD OF FOR TRANSACTION TRAN COMMIT ROLLBACK SAVE ISOLATION LEVEL READ COMMITTED UNCOMMITTED REPEATABLE SERIALIZABLE TRY CATCH PRINT GRANT REVOKE DENY TO WITH OPTION LOGIN USER PASSWORD INT VARCHAR NVARCHAR DECIMAL DATE DATETIME BIT CHAR TRUNCATE NOCOUNT DAY').split(' '));
const FN = new Set('COUNT SUM AVG MIN MAX ISNULL CAST GETDATE YEAR MONTH LEN DATEADD RAISERROR ERROR_MESSAGE'.split(' '));
function hl(src) {
  return String(src).replace(/(--[^\n]*)|(N?'(?:[^']|'')*')|(@@?\w+)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|([\s\S])/g, (m, c, s, v, n, w, o) => {
    if (c) return `<span class="c">${esc(c)}</span>`;
    if (s) return `<span class="s">${esc(s)}</span>`;
    if (v) return `<span class="f">${esc(v)}</span>`;
    if (n) return `<span class="n">${n}</span>`;
    if (w) { const u = w.toUpperCase(); return KW.has(u) ? `<span class="k">${w}</span>` : FN.has(u) ? `<span class="f">${w}</span>` : w }
    return esc(o);
  });
}
const codeBlock = (src, cls = '') => `<pre class="code ${cls}"><button class="copy" data-copy type="button">Chép</button><code>${hl(src)}</code></pre>`;
const isCode = s => /^(SELECT|CREATE|DROP|ALTER|DELETE|UPDATE|INSERT|GRANT|REVOKE|DENY|SET |EXEC|DECLARE|BEGIN|ADD |FOREIGN|PRIMARY|REFERENCES|CHECK|DEFAULT|UNIQUE|ORDER|WHERE|GPA|Phone|City|DeliveryDate|Orders\.|\[|@|#|\$|:|=|<|>|\/|SMALL|LOW|MIN|BOTTOM|LEN|LENGTH|SIZE|COUNT|TEXT\(|TO_CHAR|CAST|STRING|NOW|TODAY|DATE\(|GETDATE|GETYEAR|DATEYEAR|YEAR|TOYEAR|RUN |CALL |MAKE|NEW |REMOVE|MODIFY|CHANGE|START|OPEN|COMMIT|ROLLBACK|SAVE|UNDO|END|STOP|CANCEL|EXIT|VAR |TRUNCATE|BLOCK)/.test(s);

/* ---------- trạng thái ---------- */
const MCQ = window.MCQ, ESSAYS = window.ESSAYS, LESSONS = window.LESSONS;
const MQ = Object.fromEntries(MCQ.map(q => [q.id, q]));
const ES = Object.fromEntries(ESSAYS.map(e => [e.id, e]));
let P = LS.get('mcq', {});          // id → {r: 1/0 kết quả lần cuối, p: lựa chọn, m: đánh dấu, k: đã thuộc}
let EP = LS.get('essay', {});        // id → {d: bài nháp, s: [tick rubric], done}
const saveP = () => LS.set('mcq', P), saveE = () => LS.set('essay', EP);
const viAlways = () => LS.get('vi', false);
const PAT = Object.fromEntries(PATTERNS.map(p => [p.id, p]));
const lessonStat = id => { const qs = MCQ.filter(q => q.l === id); const ok = qs.filter(q => P[q.id]?.r === 1).length; return {n: qs.length, ok, pct: qs.length ? Math.round(ok / qs.length * 100) : 0} };

/* ---------- song ngữ ---------- */
const trOpen = new Set();   // câu nào đã bấm Dịch thì giữ nguyên khi vẽ lại
const trShown = k => viAlways() || trOpen.has(k);
const trBtn = k => `<button class="tr${trShown(k) ? ' on' : ''}" data-tr type="button" title="Xem bản dịch tiếng Việt (phím T)" aria-label="Dịch sang tiếng Việt">${ic('tr')}<span>Dịch</span></button>`;
const trBox = k => `trbox${trShown(k) ? ' show-vi' : ''}" data-k="${esc(k)}`;
const viLine = t => t ? `<div class="vi vi-x"><span class="flag">VI</span><span>${esc(t)}</span></div>` : '';

/* ---------- khung trang ---------- */
const NAV = [
  ['', 'home', 'Lộ trình ôn thi'],
  ['trac-nghiem', 'quiz', 'Trắc nghiệm', 'Phần 1'],
  ['dien-khuyet', 'blank', 'Điền khuyết', 'Phần 2'],
  ['tu-luan', 'pen', 'Tự luận SQL', 'Phần 3'],
  ['thi-thu', 'clock', 'Thi thử 75 phút']
];
function shell(cur, sub) {
  const theme = document.documentElement.dataset.theme;
  $('#side').innerHTML = `
    <a class="brand" href="#/"><div class="logo">SQL</div><div><b>Ôn thi IS401</b><span>Information System Applications</span></div></a>
    <nav class="nav" aria-label="Mục lục">
      ${NAV.map(([r, i, t, n]) => `<a href="#/${r}" class="${cur === r ? 'on' : ''}">${ic(i)}<span>${t}</span>${n ? `<span class="n">${n}</span>` : ''}</a>` + (r === '' ? `<div class="sub">${LESSONS.map(l => { const s = lessonStat(l.id); return `<a href="#/bai/${l.id}" class="${cur === 'bai' && +sub === l.id ? 'on' : ''}${s.pct >= 80 ? ' done' : ''}"><i>${s.pct >= 80 ? '✓' : l.id}</i>${esc(l.title)}</a>` }).join('')}</div>` : '')).join('')}
    </nav>
    <div class="foot">
      <button class="btn sm ghost" data-theme-toggle type="button">${ic(theme === 'dark' ? 'sun' : 'moon')}${theme === 'dark' ? 'Giao diện sáng' : 'Giao diện tối'}</button>
    </div>`;
  $('#top').innerHTML = `<a href="#/" class="logo" aria-label="Lộ trình">SQL</a><b>Ôn thi IS401</b><span class="sp"></span>
    <button class="icon-btn" data-theme-toggle type="button" aria-label="Đổi giao diện sáng/tối">${ic(theme === 'dark' ? 'sun' : 'moon')}</button>`;
  $('#bnav').innerHTML = [['', 'home', 'Lộ trình'], ['trac-nghiem', 'quiz', 'Trắc nghiệm'], ['dien-khuyet', 'blank', 'Điền khuyết'], ['tu-luan', 'pen', 'Tự luận'], ['thi-thu', 'clock', 'Thi thử']]
    .map(([r, i, t]) => `<a href="#/${r}" class="${cur === r || (r === '' && cur === 'bai') ? 'on' : ''}">${ic(i)}<span>${t}</span></a>`).join('');
}

/* ---------- định tuyến ---------- */
let timer = null;
function route() {
  clearInterval(timer);
  const [a = '', b, c] = location.hash.replace(/^#\/?/, '').split('/');
  shell(a, b);
  const r = {'': home, bai: () => lesson(+b), 'trac-nghiem': () => quiz(b), 'dien-khuyet': () => fill(b), 'tu-luan': () => b ? essay(b) : essays(), 'thi-thu': fullExam}[a] || home;
  r();
  if (!route.keepScroll) window.scrollTo(0, 0);
  route.keepScroll = false;
}
const rerender = () => { route.keepScroll = true; const y = scrollY; route(); window.scrollTo(0, y) };
addEventListener('hashchange', route);

/* ========== LỘ TRÌNH ========== */
function home() {
  const done = MCQ.filter(q => P[q.id]?.r !== undefined).length, right = MCQ.filter(q => P[q.id]?.r === 1).length;
  const wrong = MCQ.filter(q => P[q.id]?.r === 0).length, eDone = ESSAYS.filter(e => EP[e.id]?.done).length;
  const last = LS.get('lastLesson', 0);
  const next = LESSONS.find(l => l.id === last && lessonStat(l.id).pct < 80) || LESSONS.find(l => lessonStat(l.id).pct < 80);
  const resume = next ? `<a class="btn white lg" href="#/bai/${next.id}">${ic('play')}${last ? 'Học tiếp' : 'Bắt đầu'}: Bài ${next.id}</a>` : `<a class="btn white lg" href="#/thi-thu">${ic('trophy')}Bạn đã học xong, thi thử ngay</a>`;
  app.innerHTML = `
  <section class="hero">
    <div class="eyebrow">CMU-IS 401 · Thi cuối kỳ 75 phút · SQL Server</div>
    <h1>Ôn đúng trọng tâm đề thi</h1>
    <p>Học 9 bài theo thứ tự, luyện từng phần đúng như đề thật, rồi thi thử đủ 75 phút. Câu nào tiếng Anh cũng có nút dịch bên cạnh.</p>
    <div class="row">${resume}<a class="btn glass lg" href="#/thi-thu">${ic('clock')}Thi thử 75 phút</a></div>
    <div class="exam-map">
      <a href="#/trac-nghiem"><b>Phần 1 · 3 điểm</b><span>15 câu trắc nghiệm × 0,2 điểm</span></a>
      <a href="#/dien-khuyet"><b>Phần 2 · 3 điểm</b><span>10 ô điền khuyết × 0,3 điểm</span></a>
      <a href="#/tu-luan"><b>Phần 3 · 4 điểm</b><span>4 câu viết SQL: truy vấn, top, trigger, procedure</span></a>
    </div>
  </section>
  <div class="stats">
    <div class="stat"><b>${done}<small class="mute" style="font-size:14px;font-weight:600"> / ${MCQ.length}</small></b><span>câu trắc nghiệm đã làm</span></div>
    <div class="stat"><b>${done ? Math.round(right / done * 100) : 0}%</b><span>tỉ lệ trả lời đúng</span></div>
    <a class="stat" href="#/trac-nghiem/luyen" data-wrong style="color:inherit"><b style="color:${wrong ? 'var(--bad)' : 'inherit'}">${wrong}</b><span>câu sai cần ôn lại ›</span></a>
    <div class="stat"><b>${eDone}<small class="mute" style="font-size:14px;font-weight:600"> / ${ESSAYS.length}</small></b><span>bài tự luận đã làm</span></div>
  </div>

  <div class="stage"><div class="num">1</div><div><h2>Học kiến thức</h2><p>9 bài ngắn, xếp từ dễ đến khó. Mỗi bài gồm điểm cần nhớ, các bẫy hay gặp và câu hỏi trong đề.</p></div></div>
  <div class="lessons">${LESSONS.map(l => { const s = lessonStat(l.id); return `
    <a class="lcard" href="#/bai/${l.id}">
      <div class="hd"><div class="tile tone-${l.tone}">${ic(l.icon)}</div><div><div class="k">BÀI ${l.id}</div><h3>${esc(l.title)}</h3></div></div>
      <div class="sub">${esc(l.sub)}</div>
      <div class="ft"><div class="bar ok"><i style="width:${s.pct}%"></i></div><span>${s.ok}/${s.n} câu</span></div>
    </a>` }).join('')}</div>

  <div class="stage"><div class="num">2</div><div><h2>Luyện theo từng phần của đề</h2><p>Mỗi phần luyện đúng dạng câu hỏi sẽ gặp trong phòng thi.</p></div></div>
  <div class="parts">
    <a class="part" href="#/trac-nghiem"><div class="tile tone-blue">${ic('quiz')}</div><div class="pts">PHẦN 1 · 3 ĐIỂM</div><h3>Trắc nghiệm</h3><p>${MCQ.length} câu: ngân hàng đề + 3 đề thật. Có chế độ Luyện tập và Thi thử.</p></a>
    <a class="part" href="#/dien-khuyet"><div class="tile tone-violet">${ic('blank')}</div><div class="pts">PHẦN 2 · 3 ĐIỂM</div><h3>Điền khuyết & trả lời ngắn</h3><p>Đề thật 10 ô + 2 bộ luyện thêm, và ${SHORTS.length} câu trả lời ngắn.</p></a>
    <a class="part" href="#/tu-luan"><div class="tile tone-pink">${ic('pen')}</div><div class="pts">PHẦN 3 · 4 ĐIỂM</div><h3>Tự luận SQL</h3><p>${PATTERNS.length} khuôn mẫu + ${ESSAYS.length} bài có lời giải đã chạy thử trên SQL Server.</p></a>
  </div>

  <div class="stage"><div class="num">3</div><div><h2>Thi thử như thật</h2><p>Đủ 3 phần, bấm giờ 75 phút, tự chấm phần tự luận theo barem.</p></div></div>
  <div class="final"><div class="tile tone-orange">${ic('trophy')}</div><div class="sp"><h3>Đề thi thử 75 phút</h3><p class="mute small">15 câu trắc nghiệm ngẫu nhiên + 1 bộ điền khuyết + 4 câu tự luận trên cùng một CSDL.</p></div><a class="btn pri" href="#/thi-thu">${ic('play')}Vào thi</a></div>`;
  app.querySelector('[data-wrong]').onclick = () => { const s = LS.get('pr', {}); LS.set('pr', {...s, lesson: 0, src: 'all', filter: 'wrong', pos: 0}) };
}

/* ========== BÀI HỌC ========== */
const LESSON_PATS = {3: ['having', 'top'], 4: ['never', 'join'], 6: ['proc'], 7: ['trig'], 8: ['tran']};
function lesson(id) {
  const l = LESSONS.find(x => x.id === id); if (!l) return home();
  LS.set('lastLesson', id);
  const s = lessonStat(id), prev = LESSONS.find(x => x.id === id - 1), next = LESSONS.find(x => x.id === id + 1);
  const rel = ESSAYS.filter(e => (LESSON_PATS[id] || []).includes(e.pat));
  const sh = SHORTS.filter(x => x.lesson === id);
  app.innerHTML = `
  <div class="crumb"><a href="#/">Lộ trình</a> › Bài ${id} / ${LESSONS.length}</div>
  <div class="ph"><div class="tile tone-${l.tone}">${ic(l.icon)}</div><div><h1>${esc(l.title)}</h1><p>${esc(l.sub)}</p></div></div>
  <div class="why">${ic('target')}<span><b>Vì sao cần học:</b> ${esc(l.why)}</span></div>
  <div class="kcards">${l.cards.map(([h, p, code]) => `
    <div class="kcard${code && code.split('\n').length > 3 ? ' wide' : ''}"><h3><span class="dot tone-${l.tone}" style="background:var(--t-${l.tone})"></span>${esc(h)}</h3><p>${esc(p)}</p>${code ? codeBlock(code) : ''}</div>`).join('')}
  </div>
  <div class="traps"><h3>${ic('warn')}Bẫy hay gặp trong đề</h3><ul>${l.traps.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
  <div class="cta"><div class="mini-ring" style="--p:${s.pct}"><i>${s.pct}%</i></div><div class="sp"><h3>Làm ${s.n} câu trắc nghiệm của bài này</h3><p class="mute small">Đã đúng ${s.ok}/${s.n} câu. Đúng từ 80% trở lên thì bài được đánh dấu là hoàn thành.</p></div>
    <button class="btn pri" data-go-quiz="${id}">${ic('play')}Luyện ngay</button></div>
  ${rel.length ? `<div class="sec"><div class="sec-h"><h2>Tự luận dùng kiến thức bài này</h2></div><div class="elist">${rel.map(essayItem).join('')}</div></div>` : ''}
  ${sh.length ? `<div class="sec"><div class="sec-h"><h2>Trả lời ngắn đã ra trong đề</h2></div><div class="card">${sh.map(shortItem).join('')}</div></div>` : ''}
  <div class="row" style="margin-top:28px">${prev ? `<a class="btn" href="#/bai/${prev.id}">${ic('left')}Bài ${prev.id}</a>` : ''}<span class="sp"></span>${next ? `<a class="btn soft" href="#/bai/${next.id}">Bài ${next.id}: ${esc(next.title)}${ic('right')}</a>` : `<a class="btn soft" href="#/trac-nghiem">Sang luyện đề${ic('right')}</a>`}</div>`;
  app.querySelector('[data-go-quiz]').onclick = () => { LS.set('pr', {...LS.get('pr', {}), lesson: id, src: 'all', filter: 'all', pos: 0}); location.hash = '#/trac-nghiem/luyen' };
}

/* ========== TRẮC NGHIỆM ========== */
function quiz(tab) {
  tab = tab === 'thi' ? 'thi' : 'luyen';
  app.innerHTML = `
  <div class="ph"><div class="tile tone-blue">${ic('quiz')}</div><div><h1>Trắc nghiệm</h1><p>Phần 1 của đề: 15 câu × 0,2 điểm. Ngân hàng ${MCQ.length} câu, có bản dịch và giải thích.</p></div></div>
  <div class="seg tabs" role="tablist" style="margin-bottom:18px"><button class="${tab === 'luyen' ? 'on' : ''}" data-tab="luyen" role="tab">Phần A · Luyện tập</button><button class="${tab === 'thi' ? 'on' : ''}" data-tab="thi" role="tab">Phần B · Thi thử</button></div>
  <div id="qz"></div>`;
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => location.hash = '#/trac-nghiem/' + b.dataset.tab);
  tab === 'luyen' ? practice() : mExam();
}

/* --- Luyện tập --- */
function prList(S) {
  return MCQ.filter(q => (!S.lesson || q.l === S.lesson) && (S.src === 'all' || q.s === S.src) &&
    (S.filter === 'all' || (S.filter === 'new' && P[q.id]?.r === undefined) || (S.filter === 'wrong' && P[q.id]?.r === 0) || (S.filter === 'mark' && P[q.id]?.m) || (S.filter === 'learn' && P[q.id]?.k !== 1)));
}
function practice() {
  const S = Object.assign({lesson: 0, src: 'all', filter: 'all', mode: 'pick', pos: 0}, LS.get('pr', {}));
  const list = prList(S); S.pos = Math.min(S.pos, Math.max(0, list.length - 1)); LS.set('pr', S);
  const q = list[S.pos], st = q ? P[q.id] || {} : {};
  const cnt = f => prList({...S, filter: f}).length;
  const box = $('#qz');
  box.innerHTML = `
  <div class="card" style="padding:18px 20px">
    <div class="row" style="margin-bottom:10px"><b class="small">Học theo bài</b></div>
    <div class="chips hscroll">${[[0, 'Tất cả']].concat(LESSONS.map(l => [l.id, 'Bài ' + l.id])).map(([v, t]) => `<button class="chip${S.lesson === v ? ' on' : ''}" data-lesson="${v}" title="${v ? esc(LESSONS[v - 1].title) : ''}">${t}<small>${MCQ.filter(x => !v || x.l === v).length}</small></button>`).join('')}</div>
    <div class="row" style="margin-top:14px;gap:14px">
      <div class="seg">${[['all', 'Tất cả'], ['TB', 'Ngân hàng'], ['DIEU', 'Đề 25-26'], ['LOI', 'Đề 22-23'], ['MID', 'Giữa kỳ']].map(([v, t]) => `<button class="${S.src === v ? 'on' : ''}" data-src="${v}">${t}</button>`).join('')}</div>
      <div class="seg">${[['all', 'Mọi câu'], ['new', 'Chưa làm'], ['wrong', 'Làm sai'], ['mark', 'Đánh dấu']].map(([v, t]) => `<button class="${S.filter === v ? 'on' : ''}" data-filter="${v}">${t} <span class="mute">${cnt(v)}</span></button>`).join('')}</div>
    </div>
  </div>
  <div class="row" style="margin:18px 0 12px">
    <div class="seg">${[['pick', 'Chọn đáp án'], ['flash', 'Lật thẻ ghi nhớ']].map(([v, t]) => `<button class="${S.mode === v ? 'on' : ''}" data-mode="${v}">${t}</button>`).join('')}</div>
    <span class="sp"></span>
    <label class="small mute" style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" data-vi ${viAlways() ? 'checked' : ''}> Luôn hiện tiếng Việt</label>
  </div>
  ${!q ? `<div class="card empty">${ic('check')}<p style="margin-top:8px">Không còn câu nào trong bộ lọc này. Chọn bộ lọc khác nhé.</p></div>` : `
  <div class="layout2">
    <div>
      <div class="qcard ${trBox(q.id)}" id="qc">
        <div class="qmeta"><span class="pill pri">Câu ${S.pos + 1} / ${list.length}</span><span class="pill tone-${LESSONS[q.l - 1].tone}">Bài ${q.l}</span><span class="pill">${esc(SRC[q.s])}</span><span class="sp"></span>
          <button class="btn sm ghost" data-mark title="Đánh dấu để xem lại">${ic('flag')}${st.m ? 'Bỏ đánh dấu' : 'Đánh dấu'}</button></div>
        <div class="qhead"><div class="qtext">${esc(q.q)}</div>${trBtn(q.id)}</div>
        ${viLine(q.v)}
        ${S.mode === 'pick' ? pickOpts(q, st.p) : flashBody(q, st)}
      </div>
      <div class="qnav"><button class="btn" data-nav="-1" ${S.pos ? '' : 'disabled'}>${ic('left')}Câu trước</button><span class="sp"></span><span class="small mute hide-m"><span class="kbd">1</span>–<span class="kbd">4</span> chọn · <span class="kbd">←</span><span class="kbd">→</span> chuyển · <span class="kbd">T</span> dịch</span><span class="sp"></span><button class="btn pri" data-nav="1" ${S.pos < list.length - 1 ? '' : 'disabled'}>Câu sau${ic('right')}</button></div>
    </div>
    <aside class="panel">
      <b class="small">Bảng câu hỏi</b>
      <div class="bar ok" style="margin-top:10px"><i style="width:${Math.round(list.filter(x => P[x.id]?.r === 1).length / list.length * 100)}%"></i></div>
      <p class="small mute" style="margin-top:6px">Đúng ${list.filter(x => P[x.id]?.r === 1).length} · Sai ${list.filter(x => P[x.id]?.r === 0).length} · Chưa làm ${list.filter(x => P[x.id]?.r === undefined).length}</p>
      <div class="dots">${list.map((x, i) => { const r = P[x.id]?.r; return `<button class="${r === 1 ? 'g' : r === 0 ? 'r' : ''}${i === S.pos ? ' cur' : ''}${P[x.id]?.m ? ' m' : ''}" data-go="${i}" aria-label="Câu ${i + 1}">${i + 1}</button>` }).join('')}</div>
      <button class="btn sm ghost" data-reset style="margin-top:14px;width:100%">${ic('redo')}Làm lại bộ câu này</button>
    </aside>
  </div>`}`;
  const set = o => { LS.set('pr', Object.assign(S, o)); rerender() };
  box.querySelectorAll('[data-lesson]').forEach(b => b.onclick = () => set({lesson: +b.dataset.lesson, pos: 0}));
  box.querySelectorAll('[data-src]').forEach(b => b.onclick = () => set({src: b.dataset.src, pos: 0}));
  box.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => set({filter: b.dataset.filter, pos: 0}));
  box.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => set({mode: b.dataset.mode}));
  box.querySelectorAll('[data-go]').forEach(b => b.onclick = () => set({pos: +b.dataset.go}));
  box.querySelectorAll('[data-nav]').forEach(b => b.onclick = () => set({pos: S.pos + +b.dataset.nav}));
  const vi = box.querySelector('[data-vi]'); if (vi) vi.onchange = () => { LS.set('vi', vi.checked); rerender() };
  if (!q) return;
  box.querySelector('[data-mark]').onclick = () => { P[q.id] = {...st, m: !st.m}; saveP(); rerender() };
  box.querySelector('[data-reset]').onclick = () => { if (confirm('Xóa kết quả của ' + list.length + ' câu đang lọc để làm lại?')) { list.forEach(x => { if (P[x.id]) { delete P[x.id].r; delete P[x.id].p } }); saveP(); set({pos: 0}) } };
  box.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => {
    if (st.p !== undefined) return;
    const k = +b.dataset.pick; P[q.id] = {...st, p: k, r: k === q.a ? 1 : 0}; saveP(); rerender();
  });
  const again = box.querySelector('[data-again]'); if (again) again.onclick = () => { delete P[q.id].p; saveP(); rerender() };
  const flip = box.querySelector('[data-flip]'); if (flip) flip.onclick = () => { box.querySelector('#qc').classList.add('flipped'); flip.remove(); box.querySelector('[data-back]').classList.remove('hide') };
  box.querySelectorAll('[data-know]').forEach(b => b.onclick = () => {
    const k = +b.dataset.know; P[q.id] = {...st, k, r: k}; saveP();
    if (S.pos < list.length - 1 && S.filter !== 'wrong') S.pos++; set({});
  });
}
const optText = (q, k, vi = true) => `<span class="t">${esc(q.o[k])}${vi && q.ov && q.ov[k] ? `<small class="vi-x">${esc(q.ov[k])}</small>` : ''}</span>`;
const monoQ = q => q.o.filter(isCode).length >= 3 ? ' mono-opt' : '';
function pickOpts(q, p) {
  const shown = p !== undefined;
  return `<div class="opts${monoQ(q)}">${q.o.map((_, k) => {
    const c = shown ? (k === q.a ? ' ok' : k === p ? ' no' : '') : '';
    return `<button class="opt${c}" data-pick="${k}" ${shown ? 'disabled' : ''}><span class="L">${L[k]}</span>${optText(q, k)}${ic(k === q.a ? 'check' : 'x', 'ic')}</button>`
  }).join('')}</div>
  ${shown ? `<div class="ex${p === q.a ? '' : ' bad'}"><b class="h">${ic(p === q.a ? 'check' : 'x')}${p === q.a ? 'Chính xác!' : 'Chưa đúng. Đáp án là ' + L[q.a]}</b>${esc(q.e)}</div>
  <div class="row" style="margin-top:12px"><button class="btn sm ghost" data-again>${ic('redo')}Làm lại câu này</button></div>` : ''}`;
}
function flashBody(q, st) {
  return `<div class="opts${monoQ(q)}">${q.o.map((_, k) => `<div class="opt" data-k="${k}"><span class="L">${L[k]}</span>${optText(q, k)}${ic('check', 'ic')}</div>`).join('')}</div>
  <button class="flip" data-flip type="button">${ic('eye')}&nbsp; Tự nghĩ đáp án, rồi bấm để lật thẻ</button>
  <div class="hide" data-back>
    <div class="ex"><b class="h">${ic('check')}Đáp án ${L[q.a]}</b>${esc(q.e)}</div>
    <div class="row" style="margin-top:14px"><button class="btn" data-know="0">${ic('x')}Chưa thuộc</button><button class="btn pri" data-know="1">${ic('check')}Đã thuộc</button>${st.k !== undefined ? `<span class="pill ${st.k ? 'ok' : 'bad'}">Lần trước: ${st.k ? 'đã thuộc' : 'chưa thuộc'}</span>` : ''}</div>
  </div>`;
}

/* --- Thi thử trắc nghiệm --- */
function mExam() {
  const box = $('#qz'); let X = LS.get('mx', null);
  const cfg = Object.assign({n: 15, scope: 'all', mode: 'end'}, LS.get('mxcfg', {}));
  if (!X) {
    const hist = LS.get('mxh', []);
    const pool = n => cfg.scope === 'wrong' ? MCQ.filter(q => P[q.id]?.r === 0).length : cfg.scope === 'all' ? MCQ.length : MCQ.filter(q => q.l === +cfg.scope).length;
    box.innerHTML = `
    <div class="card">
      <h2>Tạo đề trắc nghiệm</h2><p class="mute" style="margin-top:4px">Câu hỏi và thứ tự đáp án được xáo trộn mỗi lần. Thời gian: 1 phút mỗi câu.</p>
      <div style="margin-top:18px"><b class="small">Số câu</b><div class="chips" style="margin-top:8px">${[[15, '15 câu (như đề thật)'], [20, '20 câu (như ngân hàng)'], [30, '30 câu'], [50, '50 câu'], [999, 'Tất cả']].map(([v, t]) => `<button class="chip${cfg.n === v ? ' on' : ''}" data-n="${v}">${t}</button>`).join('')}</div></div>
      <div style="margin-top:16px"><b class="small">Phạm vi</b><div class="chips" style="margin-top:8px">${[['all', 'Toàn bộ'], ['wrong', 'Chỉ câu từng làm sai']].concat(LESSONS.map(l => [String(l.id), 'Bài ' + l.id])).map(([v, t]) => `<button class="chip${cfg.scope === v ? ' on' : ''}" data-scope="${v}">${t}</button>`).join('')}</div></div>
      <div style="margin-top:16px"><b class="small">Cách chấm</b><div class="chips" style="margin-top:8px">${[['end', 'Nộp bài mới hiện đáp án'], ['instant', 'Hiện đáp án ngay khi chọn']].map(([v, t]) => `<button class="chip${cfg.mode === v ? ' on' : ''}" data-mode="${v}">${t}</button>`).join('')}</div></div>
      <div class="row" style="margin-top:22px"><button class="btn pri lg" data-start ${pool() ? '' : 'disabled'}>${ic('play')}Bắt đầu ${Math.min(cfg.n, pool())} câu</button>${pool() ? '' : '<span class="mute small">Chưa có câu nào trong phạm vi này.</span>'}</div>
    </div>
    <div class="card"><h3>Lịch sử thi</h3>${hist.length ? `<div style="overflow-x:auto;margin-top:8px"><table class="t"><thead><tr><th>Lúc</th><th>Số câu</th><th>Đúng</th><th>Điểm /10</th><th>Thời gian</th></tr></thead><tbody>${hist.slice().reverse().slice(0, 12).map(h => `<tr><td>${esc(h.d)}</td><td>${h.n}</td><td>${h.c}</td><td><b>${(h.c / h.n * 10).toFixed(1)}</b></td><td>${mmss(h.t)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="mute small" style="margin-top:6px">Chưa có lần thi nào.</p>'}</div>`;
    const set = o => { LS.set('mxcfg', Object.assign(cfg, o)); rerender() };
    box.querySelectorAll('[data-n]').forEach(b => b.onclick = () => set({n: +b.dataset.n}));
    box.querySelectorAll('[data-scope]').forEach(b => b.onclick = () => set({scope: b.dataset.scope}));
    box.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => set({mode: b.dataset.mode}));
    box.querySelector('[data-start]').onclick = () => {
      const src = cfg.scope === 'wrong' ? MCQ.filter(q => P[q.id]?.r === 0) : cfg.scope === 'all' ? MCQ : MCQ.filter(q => q.l === +cfg.scope);
      startMx(shuffle(src).slice(0, cfg.n).map(q => q.id), cfg.mode);
    };
    return;
  }
  if (X.done) return mxResult(X);
  const left = () => X.dur - (Date.now() - X.start) / 1000;
  const it = X.qs[X.pos], q = MQ[it.id], a = X.ans[X.pos], inst = X.mode === 'instant' && a !== undefined;
  const answered = Object.keys(X.ans).length;
  box.innerHTML = `
  <div class="layout2">
    <div>
      <div class="qcard ${trBox(q.id)}">
        <div class="qmeta"><span class="pill pri">Câu ${X.pos + 1} / ${X.qs.length}</span><span class="pill">${esc(SRC[q.s])}</span></div>
        <div class="qhead"><div class="qtext">${esc(q.q)}</div>${trBtn(q.id)}</div>${viLine(q.v)}
        <div class="opts${monoQ(q)}">${it.o.map((k, j) => { const c = inst ? (k === q.a ? ' ok' : k === a ? ' no' : '') : (k === a ? ' sel' : ''); return `<button class="opt${c}" data-a="${k}" ${inst ? 'disabled' : ''}><span class="L">${L[j]}</span>${optText(q, k)}${ic(k === q.a ? 'check' : 'x', 'ic')}</button>` }).join('')}</div>
        ${inst ? `<div class="ex${a === q.a ? '' : ' bad'}"><b class="h">${ic(a === q.a ? 'check' : 'x')}${a === q.a ? 'Chính xác!' : 'Chưa đúng'}</b>${esc(q.e)}</div>` : ''}
      </div>
      <div class="qnav"><button class="btn" data-mv="-1" ${X.pos ? '' : 'disabled'}>${ic('left')}Câu trước</button><span class="sp"></span><button class="btn ${X.pos < X.qs.length - 1 ? 'pri' : ''}" data-mv="1" ${X.pos < X.qs.length - 1 ? '' : 'disabled'}>Câu sau${ic('right')}</button></div>
    </div>
    <aside class="panel">
      <div class="timer" id="tm">${ic('clock')}<span>${mmss(left())}</span></div>
      <p class="small mute">Đã làm ${answered}/${X.qs.length} câu</p>
      <div class="dots">${X.qs.map((t, p) => { const v = X.ans[p]; let c = ''; if (v !== undefined) c = X.mode === 'instant' ? (v === MQ[t.id].a ? 'g' : 'r') : 'a'; return `<button class="${c}${p === X.pos ? ' cur' : ''}" data-xgo="${p}">${p + 1}</button>` }).join('')}</div>
      <button class="btn pri" data-submit style="width:100%;margin-top:16px">${ic('check')}Nộp bài</button>
      <button class="btn sm ghost" data-quit style="width:100%;margin-top:8px">Hủy đề này</button>
    </aside>
  </div>`;
  const save = () => LS.set('mx', X);
  box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { X.ans[X.pos] = +b.dataset.a; save(); if (X.mode === 'end' && X.pos < X.qs.length - 1) X.pos++; save(); rerender() });
  box.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => { X.pos += +b.dataset.mv; save(); rerender() });
  box.querySelectorAll('[data-xgo]').forEach(b => b.onclick = () => { X.pos = +b.dataset.xgo; save(); rerender() });
  box.querySelector('[data-submit]').onclick = () => { const miss = X.qs.length - Object.keys(X.ans).length; if (!miss || confirm(`Còn ${miss} câu chưa làm. Vẫn nộp bài?`)) finishMx(X) };
  box.querySelector('[data-quit]').onclick = () => { if (confirm('Hủy đề đang làm?')) { LS.set('mx', null); rerender() } };
  const tick = () => { const s = left(), el = $('#tm'); if (!el) return clearInterval(timer); el.querySelector('span').textContent = mmss(s); el.classList.toggle('low', s < 60); if (s <= 0) finishMx(X) };
  timer = setInterval(tick, 1000);
}
function startMx(ids, mode) { LS.set('mx', {qs: ids.map(id => ({id, o: shuffle([0, 1, 2, 3])})), ans: {}, pos: 0, mode, start: Date.now(), dur: ids.length * 60, done: false}); rerender() }
function finishMx(X) {
  clearInterval(timer);
  X.done = true; X.used = Math.min(X.dur, (Date.now() - X.start) / 1000);
  X.qs.forEach((t, p) => { const q = MQ[t.id], a = X.ans[p]; if (a !== undefined) { P[q.id] = {...(P[q.id] || {}), r: a === q.a ? 1 : 0} } });
  saveP();
  const c = X.qs.filter((t, p) => X.ans[p] === MQ[t.id].a).length, d = new Date();
  const h = LS.get('mxh', []); h.push({d: d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', {hour: '2-digit', minute: '2-digit'}), n: X.qs.length, c, t: X.used}); LS.set('mxh', h.slice(-30));
  LS.set('mx', X); rerender();
}
function mxResult(X) {
  const box = $('#qz'), c = X.qs.filter((t, p) => X.ans[p] === MQ[t.id].a).length, sc = c / X.qs.length * 10;
  const wrong = X.qs.map((t, p) => ({t, p})).filter(({t, p}) => X.ans[p] !== MQ[t.id].a);
  box.innerHTML = `
  <div class="card"><div class="score">
    <div class="ring" style="--p:${c / X.qs.length * 100};--c:${sc >= 8 ? 'var(--ok)' : sc >= 5 ? 'var(--pri)' : 'var(--bad)'}"><div><div><b>${sc.toFixed(1)}</b><br><span>/ 10 điểm</span></div></div></div>
    <div class="sp"><h2>${sc >= 8 ? 'Xuất sắc! Bạn nắm chắc phần này' : sc >= 5 ? 'Khá ổn, ôn thêm các câu sai nhé' : 'Cần ôn lại kỹ hơn'}</h2>
      <p class="mute" style="margin-top:4px">Đúng ${c}/${X.qs.length} câu · Thời gian ${mmss(X.used)}${X.qs.length === 15 ? ` · Quy ra Phần 1: <b>${(c * 0.2).toFixed(1)}/3 điểm</b>` : ''}</p>
      <div class="row" style="margin-top:14px">${wrong.length ? `<button class="btn pri" data-retry>${ic('redo')}Làm lại ${wrong.length} câu sai</button>` : ''}<button class="btn" data-new>Tạo đề mới</button></div></div>
  </div></div>
  <div class="sec"><div class="sec-h"><h2>Xem lại bài làm</h2><p>Câu sai được xếp lên trước</p></div>
  ${X.qs.map((t, p) => ({t, p})).sort((x, y) => (X.ans[x.p] === MQ[x.t.id].a) - (X.ans[y.p] === MQ[y.t.id].a)).map(({t, p}) => { const q = MQ[t.id], a = X.ans[p], ok = a === q.a; return `
    <div class="qcard ${trBox(q.id)}" style="margin-bottom:12px">
      <div class="qmeta"><span class="pill ${ok ? 'ok' : 'bad'}">${ok ? ic('check') + 'Đúng' : a === undefined ? 'Bỏ trống' : ic('x') + 'Sai'}</span><span class="pill">Câu ${p + 1}</span><span class="pill">Bài ${q.l}</span></div>
      <div class="qhead"><div class="qtext" style="font-size:16px">${esc(q.q)}</div>${trBtn(q.id)}</div>${viLine(q.v)}
      <div class="opts${monoQ(q)}">${t.o.map((k, j) => `<div class="opt${k === q.a ? ' ok' : k === a ? ' no' : ''}"><span class="L">${L[j]}</span>${optText(q, k)}${ic(k === q.a ? 'check' : 'x', 'ic')}</div>`).join('')}</div>
      <div class="ex${ok ? '' : ' bad'}">${esc(q.e)}</div>
    </div>` }).join('')}</div>`;
  const r = box.querySelector('[data-retry]'); if (r) r.onclick = () => startMx(shuffle(wrong.map(w => w.t.id)), X.mode);
  box.querySelector('[data-new]').onclick = () => { LS.set('mx', null); rerender() };
}

/* ========== ĐIỀN KHUYẾT & TRẢ LỜI NGẮN ========== */
const norm = s => String(s || '').toUpperCase().replace(/\bAS\s+/g, '').replace(/\s+/g, '').replace(/;$/, '');
const fillOk = (v, acc) => acc.some(a => norm(a) === norm(v));
function schemaHtml(db, open = false) {
  const S = SCHEMAS[db];
  return `<details class="sch"${open ? ' open' : ''}><summary>${ic('db')}Lược đồ CSDL ${esc(S.name)} <span class="mute small">(${esc(S.from)})</span></summary>
  <div class="schema">${S.tables.map(([t, ...cols]) => `<div class="tbl"><b>${t}</b><ul>${cols.map(c => { const m = c.match(/^(\S+)\s*(.*)$/); const pk = /PK/.test(c), fk = /FK/.test(c); return `<li>${esc(m[1])}${pk ? '<em class="pk">PK</em>' : ''}${fk ? '<em class="fk">FK</em>' : ''}<span class="mute" style="font-size:11px">${esc(m[2].replace(/PK,?\s*|FK→\w+|,\s*$/g, '').trim())}</span></li>` }).join('')}</ul></div>`).join('')}</div></details>`;
}
function fillSql(it, setId, A, checked) {
  return `<pre class="code fill"><code>${it.sql.split(/(\[\d+\])/).map(part => {
    const m = part.match(/^\[(\d+)\]$/); if (!m) return hl(part);
    const n = m[1], v = A[n] || '', acc = it.blanks[n];
    const cls = checked ? (fillOk(v, acc) ? 'ok' : 'no') : '';
    return `<span class="blank"><input data-b="${n}" value="${esc(v)}" class="${cls}" placeholder="${n}" size="${Math.max(6, Math.min(24, (acc[0] || '').length + 1))}" autocomplete="off" spellcheck="false" aria-label="Ô ${n}: ${esc(it.hints[n])}"></span>`;
  }).join('')}</code></pre>`;
}
function fill(tab) {
  tab = tab === 'ngan' ? 'ngan' : 'dien';
  app.innerHTML = `
  <div class="ph"><div class="tile tone-violet">${ic('blank')}</div><div><h1>Điền khuyết & trả lời ngắn</h1><p>Phần 2 của đề: 10 ô × 0,3 điểm. Các đề cũ thì Phần 2 là trả lời ngắn.</p></div></div>
  <div class="seg" style="margin-bottom:18px"><button class="${tab === 'dien' ? 'on' : ''}" data-tab="dien">Điền khuyết (đề 25-26)</button><button class="${tab === 'ngan' ? 'on' : ''}" data-tab="ngan">Trả lời ngắn (đề cũ)</button></div>
  <div id="fz"></div>`;
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => location.hash = '#/dien-khuyet/' + (b.dataset.tab === 'ngan' ? 'ngan' : ''));
  tab === 'dien' ? fillSets() : shorts();
}
const fillShown = new Set();   // các câu đã bấm "Xem đáp án"
function fillItem(it, k, F, A, checked) {
  const show = checked || fillShown.has(F.id + k), T = FILL_TYPES[it.type];
  return `
  <div class="card ${trBox(it.sql)}" style="margin-top:14px">
    <div class="qmeta"><span class="pill pri">Câu ${k + 1} / ${F.items.length}</span><span class="pill tone-violet">${esc(T.name)}</span></div>
    <div class="qhead"><div class="qtext" style="font-size:16px">${esc(it.en)} Fill in the marked blanks to complete the task as requested.</div>${trBtn(it.sql)}</div>${viLine(it.vi + ' Điền vào các ô trống để hoàn thành yêu cầu.')}
    <div class="look">${ic('target')}<span><b>Nhận dạng:</b> ${esc(it.why)}</span></div>
    ${fillSql(it, F.id, A, checked)}
    <div class="need">
      ${Object.entries(it.blanks).map(([n, acc]) => { const st = checked ? (fillOk(A[n], acc) ? 'ok' : 'no') : ''; return `
      <div class="need-row ${st}"><span class="bn">${n}</span><span class="nh">${esc(it.hints[n])}</span>${show ? `<code class="na">${esc(acc[0])}</code>` : ''}${st ? ic(st === 'ok' ? 'check' : 'x', 'st') : ''}</div>` }).join('')}
    </div>
    ${checked ? '' : `<button class="btn sm ghost" data-show="${k}" style="margin-top:10px">${ic('eye')}${show ? 'Ẩn đáp án câu này' : 'Xem đáp án câu này'}</button>`}
  </div>`;
}
function fillSets() {
  const box = $('#fz'); const cur = LS.get('fset', 'F1'); const F = FILLS.find(f => f.id === cur) || FILLS[0];
  const ANS = LS.get('fans', {}); const A = ANS[F.id] || {}; const checked = LS.get('fchk', {})[F.id];
  const total = F.items.reduce((s, it) => s + Object.keys(it.blanks).length, 0);
  const right = F.items.reduce((s, it) => s + Object.entries(it.blanks).filter(([n, acc]) => fillOk(A[n], acc)).length, 0);
  box.innerHTML = `
  <div class="chips" style="margin-bottom:14px">${FILLS.map(f => `<button class="chip${f.id === F.id ? ' on' : ''}" data-set="${f.id}">${esc(f.title)}${f.real ? ' ★' : ''}</button>`).join('')}</div>
  <div class="types">${FILL_TYPES.map((t, i) => `<div class="type"><b>${esc(t.name)}</b><p>${esc(t.look)}</p></div>`).join('')}</div>
  <p class="small mute" style="margin-top:12px">Cách làm: đọc dòng <b>Nhận dạng</b>, xem danh sách <b>ô cần điền</b> bên dưới mỗi câu, gõ vào ô có số tương ứng trong câu lệnh, cuối trang bấm <b>Chấm bài</b>.</p>
  ${schemaHtml(F.db)}
  ${F.items.map((it, k) => fillItem(it, k, F, A, checked)).join('')}
  <div class="cta">${checked ? `<div class="ring" style="--p:${right / total * 100};width:76px;height:76px;--c:var(--ok)"><div style="width:58px;height:58px"><b style="font-size:18px">${right}/${total}</b></div></div>` : ic('target')}
    <div class="sp"><h3>${checked ? `Đúng ${right}/${total} ô · ${(right * 0.3).toFixed(1).replace('.', ',')}/3 điểm` : 'Điền xong thì bấm Chấm bài'}</h3><p class="mute small">Không phân biệt hoa thường và khoảng trắng; bí danh có hay không có AS đều được chấp nhận.</p></div>
    <button class="btn" data-clear>${ic('redo')}Làm lại</button><button class="btn pri" data-check>${ic('check')}Chấm bài</button></div>`;
  box.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { LS.set('fset', b.dataset.set); rerender() });
  box.querySelectorAll('[data-show]').forEach(b => b.onclick = () => { const key = F.id + b.dataset.show; fillShown.has(key) ? fillShown.delete(key) : fillShown.add(key); rerender() });
  box.querySelectorAll('input[data-b]').forEach(inp => inp.oninput = () => { const all = LS.get('fans', {}); all[F.id] = {...(all[F.id] || {}), [inp.dataset.b]: inp.value}; LS.set('fans', all); inp.classList.remove('ok', 'no') });
  box.querySelector('[data-check]').onclick = () => { const c = LS.get('fchk', {}); c[F.id] = 1; LS.set('fchk', c); rerender() };
  box.querySelector('[data-clear]').onclick = () => { const all = LS.get('fans', {}); delete all[F.id]; LS.set('fans', all); const c = LS.get('fchk', {}); delete c[F.id]; LS.set('fchk', c); [0, 1, 2].forEach(k => fillShown.delete(F.id + k)); rerender() };
}
function shortItem(s, i) {
  return `<div class="sa ${trBox(s.en)}">
    <div class="qmeta"><span class="pill">${esc(s.src)}</span><span class="pill tone-${LESSONS[s.lesson - 1].tone}">Bài ${s.lesson}</span></div>
    <div class="qhead"><div class="qtext" style="font-size:16px">${esc(s.en)}</div>${trBtn(s.en)}</div>${viLine(s.vi)}
    <details style="margin-top:12px"><summary class="btn sm soft" style="list-style:none;display:inline-flex">${ic('eye')}Xem đáp án mẫu</summary>
      ${s.sql ? codeBlock(s.sql) : `<p style="margin-top:12px;font-size:15px">${esc(s.ans)}</p><div class="vi" style="margin-top:10px"><span class="flag">VI</span><span>${esc(s.ansvi)}</span></div>`}
      ${s.note ? `<div class="note"><b>Lưu ý:</b> ${esc(s.note)}</div>` : ''}
    </details></div>`;
}
function shorts() {
  $('#fz').innerHTML = `<div class="why">${ic('spark')}<span><b>Cách làm:</b> trả lời bằng tiếng Anh, 2–3 câu đủ ý. Câu viết lệnh thì nhớ đúng từng từ khóa (WITH PASSWORD =, FOR LOGIN, ON ... TO / FROM).</span></div>
  <div class="card" style="margin-top:14px">${SHORTS.map(shortItem).join('')}</div>`;
}

/* ========== TỰ LUẬN ========== */
const PAT_ICON = {never: 'search', top: 'trophy', having: 'sigma', proc: 'code', trig: 'bolt', join: 'link', tran: 'shield'};
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const markKeys = (text, keys) => esc(text).replace(new RegExp('(' + keys.map(reEsc).join('|') + ')', 'gi'), '<mark>$1</mark>');
const flowHtml = p => `<div class="flow">${p.flow.map((s, i) => `<span class="step"><i>${i + 1}</i>${esc(s)}</span>`).join(`<span class="arr">${ic('right')}</span>`)}</div>`;
const demoHtml = p => `<div class="demo">${p.demo.map(d => d.op ? `<div class="op"><span>${esc(d.op)}</span>${ic('right')}</div>` : `
  <div class="mini${d.res ? ' res' : ''}"><b>${esc(d.t)}</b><table><tr>${d.h.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${d.r.map((r, i) => `<tr class="${(d.hl || []).includes(i) ? 'hl' : ''}">${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>`).join('')}</div>
  <p class="small mute" style="margin-top:8px">${ic('eye')} ${esc(p.note)}</p>`;
function essayItem(e) {
  const st = EP[e.id] || {}, p = PAT[e.pat], score = st.s ? st.s.filter(Boolean).length / e.rub.length * e.pts : null;
  return `<a class="eitem" href="#/tu-luan/${e.id}"><div class="tile tone-${p.tone}" style="width:40px;height:40px;border-radius:13px">${ic(PAT_ICON[e.pat])}</div>
    <div class="tx"><b>${markKeys(e.en, p.keys)}</b><span>${esc(SCHEMAS[e.db].name)} · ${esc(e.src)} · ${e.pts} điểm · Dạng ${p.n}</span></div>
    <div class="st">${st.done ? `<span class="pill ok">${ic('check')}${score !== null ? score.toFixed(2).replace(/\.?0+$/, '') + 'đ' : 'Đã làm'}</span>` : `<span class="pill">Chưa làm</span>`}</div></a>`;
}
function essays() {
  const tab = LS.get('etab2', 'pat');
  app.innerHTML = `
  <div class="ph"><div class="tile tone-pink">${ic('pen')}</div><div><h1>Tự luận SQL</h1><p>Phần 3 của đề: 4 câu × 1 điểm. Đọc đề → nhận ra dạng → lấy khung mẫu → thay tên bảng, cột. Mọi lời giải đã chạy thử trên SQL Server.</p></div></div>
  <div class="seg" style="margin-bottom:18px"><button class="${tab === 'pat' ? 'on' : ''}" data-et="pat">Học theo ${PATTERNS.length} dạng đề</button><button class="${tab === 'db' ? 'on' : ''}" data-et="db">${ESSAYS.length} bài theo CSDL</button></div>
  ${tab === 'pat' ? `
  <div class="why">${ic('spark')}<span><b>Đề cuối kỳ luôn có 4 câu:</b> Dạng 1 (chưa từng), Dạng 2 (top 3), Dạng 3 (trigger), Dạng 4 (procedure). Nắm chắc 4 dạng đầu là đã có 4 điểm; dạng 5–7 gặp ở đề cũ.</span></div>
  <div class="dangnav">${PATTERNS.map(p => `<a href="#d-${p.id}" class="chip" data-jump="${p.id}">Dạng ${p.n} · ${esc(p.name)}</a>`).join('')}</div>
  ${PATTERNS.map(p => { const list = ESSAYS.filter(e => e.pat === p.id); return `
  <section class="dang" id="d-${p.id}">
    <div class="dang-h"><div class="tile tone-${p.tone}">${ic(PAT_ICON[p.id])}</div><div><div class="k">DẠNG ${p.n}</div><h2>${esc(p.name)}</h2></div><span class="sp"></span><span class="pill">${list.length} bài</span></div>
    <div class="dang-b">
      <div>
        <h3 class="sm-h">Nhận ra khi đề có</h3>
        <div class="keys">${p.keys.map(k => `<mark>${esc(k)}</mark>`).join('')}</div>
        <p class="look-p">${esc(p.look)}</p>
        <h3 class="sm-h">Các bước viết</h3>${flowHtml(p)}
      </div>
      <div><h3 class="sm-h">Hình dung bằng dữ liệu</h3>${demoHtml(p)}</div>
    </div>
    <details class="tpl"><summary class="btn sm soft">${ic('code')}Xem khung mẫu</summary>${codeBlock(p.code)}</details>
    <h3 class="sm-h" style="margin-top:16px">Luyện dạng này</h3>
    <div class="elist">${list.map(essayItem).join('')}</div>
  </section>` }).join('')}` :
  Object.keys(SCHEMAS).map(db => `
  <div class="sec"><div class="sec-h"><h2>${esc(SCHEMAS[db].name)}</h2><p>${esc(SCHEMAS[db].from)}</p></div>
    ${schemaHtml(db)}<div class="elist" style="margin-top:12px">${ESSAYS.filter(e => e.db === db).map(essayItem).join('')}</div></div>`).join('')}`;
  app.querySelectorAll('[data-et]').forEach(b => b.onclick = () => { LS.set('etab2', b.dataset.et); rerender() });
  app.querySelectorAll('[data-jump]').forEach(a => a.onclick = ev => { ev.preventDefault(); document.getElementById('d-' + a.dataset.jump).scrollIntoView({behavior: 'smooth', block: 'start'}) });
}
function essay(id) {
  const e = ES[id]; if (!e) return essays();
  const st = EP[id] || {}, p = PAT[e.pat], i = ESSAYS.indexOf(e), prev = ESSAYS[i - 1], next = ESSAYS[i + 1];
  const ticks = st.s || e.rub.map(() => false), score = ticks.filter(Boolean).length / e.rub.length * e.pts;
  const found = p.keys.filter(k => e.en.toLowerCase().includes(k.toLowerCase()));
  const map = ESSAY_MAP[id] || [];
  app.innerHTML = `
  <div class="crumb"><a href="#/tu-luan">Tự luận SQL</a> › Dạng ${p.n} · ${esc(p.name)} › ${esc(SCHEMAS[e.db].name)}</div>
  <div class="qcard ${trBox(e.id)}">
    <div class="qmeta"><span class="pill">${esc(e.src)}</span><span class="pill pri">${e.pts} điểm</span></div>
    <div class="qhead"><div class="qtext">${markKeys(e.en, p.keys)}</div>${trBtn(e.id)}</div>${viLine(e.vi)}
    ${schemaHtml(e.db)}
  </div>
  <div class="card" style="margin-top:16px">
    <div class="stepno"><i>1</i><h3>Nhận dạng đề</h3></div>
    <div class="recog"><span>Thấy ${found.length ? found.map(k => `<mark>${esc(k)}</mark>`).join(' ') : 'yêu cầu này'}</span>${ic('right')}<span class="pill tone-${p.tone}" style="font-size:14px;padding:6px 14px">${ic(PAT_ICON[p.id])}Dạng ${p.n} · ${esc(p.name)}</span></div>
    <p class="look-p">${esc(p.look)}</p>
    <div class="dang-b" style="margin-top:6px"><div><h3 class="sm-h">Các bước viết</h3>${flowHtml(p)}</div><div><h3 class="sm-h">Hình dung bằng dữ liệu</h3>${demoHtml(p)}</div></div>
  </div>
  <div class="card" style="margin-top:16px">
    <div class="stepno"><i>2</i><h3>Lấy khung mẫu, thay vào cho bài này</h3></div>
    <div class="fitmap">
      <div><h3 class="sm-h">Khung mẫu Dạng ${p.n}</h3>${codeBlock(p.code)}</div>
      <div><h3 class="sm-h">Bài này điền gì vào khung</h3>
        <div class="slots">${map.map(([a, b]) => `<div class="slot"><span>${esc(a)}</span><code>${esc(b)}</code></div>`).join('')}</div>
      </div>
    </div>
    <h3 class="sm-h" style="margin-top:18px">Tự viết thử</h3>
    <textarea class="ans" data-draft spellcheck="false" placeholder="Viết câu SQL của bạn ở đây... (tự động lưu)">${esc(st.d || '')}</textarea>
  </div>
  <div class="card" style="margin-top:16px">
    <div class="row"><div class="stepno" style="margin:0"><i>3</i><h3>So với lời giải và tự chấm</h3></div><span class="sp"></span>${st.open ? '' : `<button class="btn pri" data-open>${ic('eye')}Xem lời giải</button>`}</div>
    ${st.open ? `${codeBlock(e.sql)}
      <h3 class="sm-h" style="margin-top:18px">Vì sao viết như vậy</h3><ul class="why-list">${e.why.map(w => `<li>${esc(w)}</li>`).join('')}</ul>
      <h3 class="sm-h" style="margin-top:18px">Tự chấm theo barem</h3><p class="small mute">Mỗi ý ${(e.pts / e.rub.length).toFixed(3).replace(/\.?0+$/, '')} điểm. Tích vào những ý bài của bạn đã làm đúng.</p>
      <div class="rub">${e.rub.map((r, k) => `<label class="${ticks[k] ? 'on' : ''}"><input type="checkbox" data-tick="${k}" ${ticks[k] ? 'checked' : ''}><span>${esc(r)}</span><em>+${(e.pts / e.rub.length).toFixed(3).replace(/\.?0+$/, '')}</em></label>`).join('')}</div>
      <div class="row" style="margin-top:14px"><span class="pill ${score === e.pts ? 'ok' : 'pri'}" style="font-size:14px;padding:6px 14px">Điểm tự chấm: ${score.toFixed(2).replace(/\.?0+$/, '') || 0} / ${e.pts}</span></div>` : `<p class="mute small" style="margin-top:6px">Tự viết trước rồi hãy mở lời giải: nhớ lâu hơn nhiều so với chỉ đọc.</p>`}
  </div>
  <div class="row" style="margin-top:22px">${prev ? `<a class="btn" href="#/tu-luan/${prev.id}">${ic('left')}Bài trước</a>` : ''}<span class="sp"></span>${next ? `<a class="btn soft" href="#/tu-luan/${next.id}">Bài tiếp${ic('right')}</a>` : ''}</div>`;
  const upd = o => { EP[id] = {...(EP[id] || {}), ...o}; saveE() };
  app.querySelector('[data-draft]').oninput = ev => upd({d: ev.target.value});
  const op = app.querySelector('[data-open]'); if (op) op.onclick = () => { upd({open: 1, done: 1}); rerender() };
  app.querySelectorAll('[data-tick]').forEach(c => c.onchange = () => { const t = (EP[id]?.s || e.rub.map(() => false)).slice(); t[+c.dataset.tick] = c.checked; upd({s: t}); rerender() });
}

/* ========== THI THỬ 75 PHÚT ========== */
const FULL_DBS = ['SALES', 'LIBRARY', 'GYM', 'COFFEE'];
function fullExam() {
  let F = LS.get('fx', null);
  if (!F) {
    const hist = LS.get('fxh', []);
    app.innerHTML = `
    <div class="ph"><div class="tile tone-orange">${ic('clock')}</div><div><h1>Thi thử 75 phút</h1><p>Mô phỏng đúng cấu trúc đề cuối kỳ 2025-2026. Bài làm được tự lưu, lỡ tải lại trang cũng không mất.</p></div></div>
    <div class="grid g3">
      <div class="card"><div class="tile tone-blue">${ic('quiz')}</div><h3 style="margin-top:12px">Phần 1 · 3 điểm</h3><p class="mute small">15 câu trắc nghiệm ngẫu nhiên trong ${MCQ.length} câu. Gợi ý: làm trong khoảng 15 phút.</p></div>
      <div class="card"><div class="tile tone-violet">${ic('blank')}</div><h3 style="margin-top:12px">Phần 2 · 3 điểm</h3><p class="mute small">10 ô điền khuyết. Gợi ý: khoảng 15 phút.</p></div>
      <div class="card"><div class="tile tone-pink">${ic('pen')}</div><h3 style="margin-top:12px">Phần 3 · 4 điểm</h3><p class="mute small">4 câu viết SQL trên một CSDL. Gợi ý: 40 phút, mỗi câu 10 phút.</p></div>
    </div>
    <div class="card" style="margin-top:16px">
      <h3>Chọn CSDL cho Phần 3</h3>
      <div class="chips" style="margin-top:10px">${[['rand', 'Ngẫu nhiên']].concat(FULL_DBS.map(d => [d, SCHEMAS[d].name])).map(([v, t], k) => `<button class="chip${k === 0 ? ' on' : ''}" data-db="${v}">${t}</button>`).join('')}</div>
      <div class="traps" style="margin-top:18px"><h3>${ic('spark')}Chiến thuật trong phòng thi</h3><ul>
        <li>Làm Phần 3 trước khi đầu óc còn tỉnh: 4 câu luôn theo 4 khuôn quen thuộc.</li>
        <li>Câu "chưa từng" viết NOT EXISTS; câu "top" nhớ đủ TOP, SUM, GROUP BY, ORDER BY DESC.</li>
        <li>Trigger: điều kiện viết cho dòng SAI, kết thúc bằng RAISERROR + ROLLBACK TRANSACTION.</li>
        <li>Còn thời gian thì soát lại GROUP BY đã đủ cột chưa và có dấu chấm phẩy chưa.</li></ul></div>
      <div class="row" style="margin-top:20px"><button class="btn pri lg" data-go>${ic('play')}Bắt đầu thi 75 phút</button></div>
    </div>
    ${hist.length ? `<div class="card"><h3>Lịch sử thi thử</h3><div style="overflow-x:auto;margin-top:8px"><table class="t"><thead><tr><th>Lúc</th><th>CSDL</th><th>P1</th><th>P2</th><th>P3</th><th>Tổng</th></tr></thead><tbody>${hist.slice().reverse().map(h => `<tr><td>${esc(h.d)}</td><td>${esc(SCHEMAS[h.db].name)}</td><td>${h.p1}</td><td>${h.p2}</td><td>${h.p3}</td><td><b>${h.t}</b></td></tr>`).join('')}</tbody></table></div></div>` : ''}`;
    let db = 'rand';
    app.querySelectorAll('[data-db]').forEach(b => b.onclick = () => { db = b.dataset.db; app.querySelectorAll('[data-db]').forEach(x => x.classList.toggle('on', x === b)) });
    app.querySelector('[data-go]').onclick = () => {
      const d = db === 'rand' ? FULL_DBS[Math.floor(Math.random() * 4)] : db;
      LS.set('fx', {db: d, fill: FILLS[Math.floor(Math.random() * FILLS.length)].id, mcq: shuffle(MCQ).slice(0, 15).map(q => ({id: q.id, o: shuffle([0, 1, 2, 3])})), ans: {}, fa: {}, ea: {}, tick: {}, part: 1, start: Date.now(), dur: 75 * 60, done: false});
      rerender();
    };
    return;
  }
  const es = ESSAYS.filter(e => e.db === F.db), FS = FILLS.find(f => f.id === F.fill);
  const save = () => LS.set('fx', F);
  const p1 = () => F.mcq.filter((t, i) => F.ans[i] === MQ[t.id].a).length * 0.2;
  const p2 = () => FS.items.reduce((s, it) => s + Object.entries(it.blanks).filter(([n, acc]) => fillOk(F.fa[n], acc)).length, 0) * 0.3;
  const p3 = () => es.reduce((s, e) => s + (F.tick[e.id] || []).filter(Boolean).length / e.rub.length * e.pts, 0);
  const left = () => F.dur - (Date.now() - F.start) / 1000;
  const r1 = x => (Math.round(x * 100) / 100).toString();
  const done = F.done;
  const head = `<div class="xhead">
    ${done ? `<b>Kết quả: ${r1(p1() + p2() + p3())} / 10</b>` : `<div class="timer" id="ftm">${ic('clock')}<span>${mmss(left())}</span></div>`}
    <div class="seg">${[[1, 'Phần 1'], [2, 'Phần 2'], [3, 'Phần 3']].map(([v, t]) => `<button class="${F.part === v ? 'on' : ''}" data-part="${v}">${t}${done ? ` · ${r1([0, p1(), p2(), p3()][v])}đ` : ''}</button>`).join('')}</div>
    <span class="sp"></span>${done ? `<button class="btn" data-again>${ic('redo')}Đề mới</button>` : `<button class="btn pri" data-submit>${ic('check')}Nộp bài</button>`}</div>`;
  let body = '';
  if (F.part === 1) body = F.mcq.map((t, i) => { const q = MQ[t.id], a = F.ans[i]; return `
    <div class="qcard ${trBox(q.id)}" style="margin-bottom:12px"><div class="qmeta"><span class="pill pri">Câu ${i + 1}</span>${done ? `<span class="pill ${a === q.a ? 'ok' : 'bad'}">${a === q.a ? 'Đúng' : a === undefined ? 'Bỏ trống' : 'Sai'}</span>` : ''}</div>
      <div class="qhead"><div class="qtext" style="font-size:16px">${esc(q.q)}</div>${trBtn(q.id)}</div>${viLine(q.v)}
      <div class="opts${monoQ(q)}">${t.o.map((k, j) => `<button class="opt${done ? (k === q.a ? ' ok' : k === a ? ' no' : '') : (k === a ? ' sel' : '')}" data-fa="${i}:${k}" ${done ? 'disabled' : ''}><span class="L">${L[j]}</span>${optText(q, k)}${ic(k === q.a ? 'check' : 'x', 'ic')}</button>`).join('')}</div>
      ${done ? `<div class="ex${a === q.a ? '' : ' bad'}">${esc(q.e)}</div>` : ''}</div>` }).join('');
  if (F.part === 2) body = `${schemaHtml(FS.db, true)}${FS.items.map(it => `<div class="card ${trBox(it.sql)}" style="margin-top:14px"><div class="qhead"><div class="qtext" style="font-size:16px">${esc(it.en)}</div>${trBtn(it.sql)}</div>${viLine(it.vi)}${fillSql(it, FS.id, F.fa, done)}${done ? `<div class="keyrow">${Object.entries(it.blanks).map(([n, acc]) => `<span class="${fillOk(F.fa[n], acc) ? '' : 'no'}">[${n}] ${esc(acc[0])}</span>`).join('')}</div>` : ''}</div>`).join('')}`;
  if (F.part === 3) body = `${schemaHtml(F.db, true)}${es.map((e, k) => { const tk = F.tick[e.id] || e.rub.map(() => false); return `
    <div class="card ${trBox(e.id)}" style="margin-top:14px"><div class="qmeta"><span class="pill pri">Câu 26${'abcd'[k]}</span><span class="pill">${e.pts} điểm</span></div>
      <div class="qhead"><div class="qtext" style="font-size:16px">${esc(e.en)}</div>${trBtn(e.id)}</div>${viLine(e.vi)}
      <textarea class="ans" data-ea="${e.id}" spellcheck="false" placeholder="Viết câu SQL..." ${done ? 'readonly' : ''}>${esc(F.ea[e.id] || '')}</textarea>
      ${done ? `<h3 style="margin-top:16px">Lời giải</h3>${codeBlock(e.sql)}<h3 style="margin-top:16px">Tự chấm theo barem</h3><div class="rub">${e.rub.map((r, j) => `<label class="${tk[j] ? 'on' : ''}"><input type="checkbox" data-ft="${e.id}:${j}" ${tk[j] ? 'checked' : ''}><span>${esc(r)}</span><em>+${e.pts / e.rub.length}</em></label>`).join('')}</div>` : ''}</div>` }).join('')}`;
  app.innerHTML = head + (done ? `<div class="card" style="margin-bottom:16px"><div class="score"><div class="ring" style="--p:${(p1() + p2() + p3()) * 10};--c:var(--ok)"><div><div><b>${r1(p1() + p2() + p3())}</b><br><span>/ 10</span></div></div></div><div><h2>Đã nộp bài</h2><p class="mute" style="margin-top:4px">Phần 1: ${r1(p1())}/3 · Phần 2: ${r1(p2())}/3 · Phần 3 (tự chấm): ${r1(p3())}/4</p><p class="small mute" style="margin-top:6px">Mở Phần 3, so bài làm với lời giải rồi tích barem để có điểm tổng.</p></div></div></div>` : '') + body +
    `<div class="row" style="margin-top:18px">${F.part > 1 ? `<button class="btn" data-part="${F.part - 1}">${ic('left')}Phần ${F.part - 1}</button>` : ''}<span class="sp"></span>${F.part < 3 ? `<button class="btn soft" data-part="${F.part + 1}">Phần ${F.part + 1}${ic('right')}</button>` : ''}</div>`;
  app.querySelectorAll('[data-part]').forEach(b => b.onclick = () => { F.part = +b.dataset.part; save(); route() });
  app.querySelectorAll('[data-fa]').forEach(b => b.onclick = () => { const [i, k] = b.dataset.fa.split(':').map(Number); F.ans[i] = k; save(); b.parentNode.querySelectorAll('.opt').forEach(o => o.classList.toggle('sel', o === b)) });
  app.querySelectorAll('input[data-b]').forEach(inp => inp.oninput = () => { F.fa[inp.dataset.b] = inp.value; save() });
  app.querySelectorAll('[data-ea]').forEach(t => t.oninput = () => { F.ea[t.dataset.ea] = t.value; save() });
  app.querySelectorAll('[data-ft]').forEach(c => c.onchange = () => { const [id, j] = c.dataset.ft.split(':'); const e = ES[id]; const t = (F.tick[id] || e.rub.map(() => false)).slice(); t[+j] = c.checked; F.tick[id] = t; save(); logFx(F, p1, p2, p3); rerender() });
  const sub = app.querySelector('[data-submit]'); if (sub) sub.onclick = () => { if (confirm('Nộp bài thi thử?')) submitFx() };
  const ag = app.querySelector('[data-again]'); if (ag) ag.onclick = () => { if (confirm('Tạo đề thi thử mới? Kết quả hiện tại đã được lưu vào lịch sử.')) { LS.set('fx', null); rerender() } };
  function submitFx() { clearInterval(timer); F.done = true; F.part = 3; F.mcq.forEach((t, i) => { const q = MQ[t.id]; if (F.ans[i] !== undefined) P[q.id] = {...(P[q.id] || {}), r: F.ans[i] === q.a ? 1 : 0} }); saveP(); save(); logFx(F, p1, p2, p3); rerender() }
  if (!done) timer = setInterval(() => { const el = $('#ftm'); if (!el) return clearInterval(timer); const s = left(); el.querySelector('span').textContent = mmss(s); el.classList.toggle('low', s < 300); if (s <= 0) { toast('Hết giờ! Bài đã được nộp.'); submitFx() } }, 1000);
}
function logFx(F, p1, p2, p3) {
  const h = LS.get('fxh', []), d = new Date(F.start), r = x => Math.round(x * 100) / 100;
  const rec = {k: F.start, d: d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', {hour: '2-digit', minute: '2-digit'}), db: F.db, p1: r(p1()), p2: r(p2()), p3: r(p3()), t: r(p1() + p2() + p3())};
  const i = h.findIndex(x => x.k === F.start); i >= 0 ? h[i] = rec : h.push(rec); LS.set('fxh', h.slice(-20));
}

/* ---------- sự kiện chung ---------- */
document.addEventListener('click', e => {
  const tr = e.target.closest('[data-tr]');
  if (tr) { const box = tr.closest('.trbox'), on = box.classList.toggle('show-vi'); tr.classList.toggle('on', on); on ? trOpen.add(box.dataset.k) : trOpen.delete(box.dataset.k); return }
  const cp = e.target.closest('[data-copy]');
  if (cp) { navigator.clipboard?.writeText(cp.parentNode.querySelector('code').innerText).then(() => toast('Đã chép câu SQL')); return }
  if (e.target.closest('[data-theme-toggle]')) { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; LS.set('theme', t); localStorage.setItem('is401.theme', t); rerender() }
});
document.addEventListener('keydown', e => {
  if (e.target.matches('input,textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === 't') { const b = app.querySelector('.qcard [data-tr]'); if (b) b.click(); return }
  const idx = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k);
  if (idx >= 0) { const opts = app.querySelectorAll('.qcard .opt[data-pick], .qcard .opt[data-a]'); if (opts[idx] && !opts[idx].disabled) opts[idx].click(); return }
  if (k === 'arrowright') { const b = app.querySelector('[data-nav="1"],[data-mv="1"]'); if (b && !b.disabled) b.click() }
  if (k === 'arrowleft') { const b = app.querySelector('[data-nav="-1"],[data-mv="-1"]'); if (b && !b.disabled) b.click() }
  if (k === ' ' && app.querySelector('[data-flip]')) { e.preventDefault(); app.querySelector('[data-flip]').click() }
});
route();
