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

/* ---------- song ngữ ---------- */
const trOpen = new Set();   // câu nào đã bấm Dịch thì giữ nguyên khi vẽ lại
const trShown = k => viAlways() || trOpen.has(k);
const trBtn = k => `<button class="tr${trShown(k) ? ' on' : ''}" data-tr type="button" title="Xem bản dịch tiếng Việt (phím T)" aria-label="Dịch sang tiếng Việt">${ic('tr')}<span>Dịch</span></button>`;
const trBox = k => `trbox${trShown(k) ? ' show-vi' : ''}" data-k="${esc(k)}`;
const viLine = t => t ? `<div class="vi vi-x"><span class="flag">VI</span><span>${esc(t)}</span></div>` : '';

/* ---------- khung trang ---------- */
const TOPIC = {1: 'Khái niệm', 2: 'Truy vấn 1 bảng', 3: 'Gộp nhóm', 4: 'JOIN & truy vấn con', 5: 'Tạo bảng & ràng buộc', 6: 'View & Procedure', 7: 'Trigger', 8: 'Transaction & Index', 9: 'Bảo mật'};
const CORE = ['never', 'top', 'trig', 'proc'];
/* Điểm dự kiến từng phần, tính từ những gì đã làm đúng */
function ready() {
  const ok = MCQ.filter(q => P[q.id]?.r === 1).length;
  const chk = LS.get('fchk', {}), ans = LS.get('fans', {});
  const fillAcc = FILLS.map(F => { if (!chk[F.id]) return 0; const A = ans[F.id] || {}; let n = 0, r = 0; F.items.forEach(it => Object.entries(it.blanks).forEach(([k, acc]) => { n++; if (fillOk(A[k], acc)) r++ })); return r / n });
  const pat = CORE.map(id => Math.max(0, ...patList(id).map(e => (essayScore(e) ?? 0) / e.pts)));
  const p1 = ok / MCQ.length * 3, p2 = fillAcc.reduce((a, b) => a + b, 0) / FILLS.length * 3, p3 = pat.reduce((a, b) => a + b, 0);
  return {p1, p2, p3, total: p1 + p2 + p3, ok, fillAcc, pat};
}
const NAV = [
  ['', 'home', 'Tổng quan'],
  ['trac-nghiem', 'quiz', 'Trắc nghiệm', 1, 3],
  ['dien-khuyet', 'blank', 'Điền khuyết', 2, 3],
  ['tu-luan', 'pen', 'Tự luận SQL', 3, 4],
  ['thi-thu', 'clock', 'Thi thử 75 phút']
];
function shell(cur) {
  const theme = document.documentElement.dataset.theme, R = ready();
  $('#side').innerHTML = `
    <a class="brand" href="#/"><div class="logo">SQL</div><div><b>Ôn thi IS401</b><span>Information System Applications</span></div></a>
    <nav class="nav" aria-label="Mục lục">
      ${NAV.map(([r, i, t, part, max]) => { const v = part ? R['p' + part] : 0; return `<a href="#/${r}" class="${cur === r ? 'on' : ''}">${ic(i)}<span class="nt">${t}${part ? `<small>Phần ${part} · ${pts(v)}/${max} điểm</small><span class="nbar"><i style="width:${v / max * 100}%"></i></span>` : ''}</span></a>` }).join('')}
    </nav>
    <div class="side-score"><span>Điểm dự kiến</span><b>${pts(R.total)}<small>/10</small></b></div>
    <div class="foot">
      <button class="btn sm ghost" data-theme-toggle type="button">${ic(theme === 'dark' ? 'sun' : 'moon')}${theme === 'dark' ? 'Giao diện sáng' : 'Giao diện tối'}</button>
    </div>`;
  $('#top').innerHTML = `<a href="#/" class="logo" aria-label="Tổng quan">SQL</a><b>Ôn thi IS401</b><span class="sp"></span><span class="pill pri">${pts(R.total)}/10</span>
    <button class="icon-btn" data-theme-toggle type="button" aria-label="Đổi giao diện sáng/tối">${ic(theme === 'dark' ? 'sun' : 'moon')}</button>`;
  $('#bnav').innerHTML = [['', 'home', 'Tổng quan'], ['trac-nghiem', 'quiz', 'Trắc nghiệm'], ['dien-khuyet', 'blank', 'Điền khuyết'], ['tu-luan', 'pen', 'Tự luận'], ['thi-thu', 'clock', 'Thi thử']]
    .map(([r, i, t]) => `<a href="#/${r}" class="${cur === r ? 'on' : ''}">${ic(i)}<span>${t}</span></a>`).join('');
}

/* ---------- định tuyến ---------- */
let timer = null;
function route() {
  clearInterval(timer);
  const [a = '', b, c] = location.hash.replace(/^#\/?/, '').split('/');
  shell(a);
  const r = {'': home, 'trac-nghiem': () => quiz(b), 'dien-khuyet': () => b === 'hoc' ? fillLearn() : fill(), 'tu-luan': () => b === 'dang' ? dang(c) : b ? essay(b) : essays(), 'thi-thu': fullExam}[a] || home;
  r();
  if (!route.keepScroll) window.scrollTo(0, 0);
  route.keepScroll = false;
}
const rerender = () => { route.keepScroll = true; const y = scrollY; route(); window.scrollTo(0, y) };
addEventListener('hashchange', route);

/* ========== TỔNG QUAN ========== */
function nextTasks(R) {
  const t = [], wrong = MCQ.filter(q => P[q.id]?.r === 0).length, fresh = MCQ.filter(q => P[q.id]?.r === undefined).length;
  // Phần 3: dạng còn thiếu điểm nhiều nhất
  const weak = CORE.map((id, i) => ({p: PAT[id], v: R.pat[i]})).filter(x => x.v < 1).sort((a, b) => a.v - b.v)[0];
  if (weak) { const e = patList(weak.p.id).find(e => !EP[e.id]?.done) || patList(weak.p.id)[0]; t.push({gain: 1 - weak.v, part: 3, icon: PAT_ICON[weak.p.id], tone: weak.p.tone, title: `Luyện Dạng ${weak.p.n}: ${weak.p.name}`, sub: `${EXAM_Q[weak.p.id]} trong đề · làm bài và tự chấm theo barem`, href: '#/tu-luan/' + e.id, go: 'Làm bài'}) }
  // Phần 1
  if (wrong) t.push({gain: wrong / MCQ.length * 3, part: 1, icon: 'redo', tone: 'pink', title: `Ôn lại ${wrong} câu trắc nghiệm đang sai`, sub: 'Làm đúng lại thì câu được tính là đã thuộc', href: '#/trac-nghiem/luyen', set: {lesson: 0, filter: 'wrong', pos: 0}, go: 'Ôn câu sai'});
  if (fresh) t.push({gain: fresh / MCQ.length * 3, part: 1, icon: 'quiz', tone: 'blue', title: `Làm tiếp ${fresh} câu trắc nghiệm chưa làm`, sub: 'Có nút dịch và giải thích ở mỗi câu', href: '#/trac-nghiem/luyen', set: {lesson: 0, filter: 'new', pos: 0}, go: 'Làm tiếp'});
  // Phần 2
  const fi = R.fillAcc.findIndex(a => a < 1);
  if (fi >= 0) t.push({gain: (1 - R.fillAcc[fi]) / FILLS.length * 3, part: 2, icon: 'blank', tone: 'violet', title: `Làm bộ điền khuyết "${FILLS[fi].title}"`, sub: R.fillAcc[fi] ? `Lần trước đúng ${Math.round(R.fillAcc[fi] * 10)}/10 ô` : '10 ô, có gợi ý từng ô', href: '#/dien-khuyet', fset: FILLS[fi].id, go: 'Làm bộ này'});
  return t.sort((a, b) => b.gain - a.gain).slice(0, 3);
}
function home() {
  const R = ready(), tasks = nextTasks(R), hist = LS.get('fxh', []), last = hist[hist.length - 1];
  const parts = [
    {n: 1, max: 3, v: R.p1, href: '#/trac-nghiem', icon: 'quiz', tone: 'blue', name: 'Trắc nghiệm', what: '15 câu × 0,2 điểm', how: `Đã thuộc ${R.ok}/${MCQ.length} câu`},
    {n: 2, max: 3, v: R.p2, href: '#/dien-khuyet', icon: 'blank', tone: 'violet', name: 'Điền khuyết', what: '10 ô × 0,3 điểm', how: `Đã chấm ${R.fillAcc.filter(Boolean).length}/${FILLS.length} bộ`},
    {n: 3, max: 4, v: R.p3, href: '#/tu-luan', icon: 'pen', tone: 'pink', name: 'Tự luận SQL', what: '4 câu × 1 điểm', how: `Đã vững ${R.pat.filter(x => x >= 1).length}/4 dạng`}];
  const msg = R.total >= 9.5 ? 'Bạn đã sẵn sàng. Thi thử một lần nữa để giữ phong độ.' : R.total >= 7 ? 'Sắp tới đích rồi. Làm nốt các việc bên dưới để chạm 10 điểm.' : R.total > 0 ? 'Mỗi việc bên dưới đều cộng điểm trực tiếp. Làm lần lượt từ trên xuống.' : 'Bắt đầu từ việc đầu tiên bên dưới. Điểm dự kiến sẽ tăng sau mỗi câu bạn làm đúng.';
  app.innerHTML = `
  <section class="hero hero2">
    <div class="hero-l">
      <div class="eyebrow">CMU-IS 401 · Thi cuối kỳ 75 phút</div>
      <h1>Mục tiêu 10 điểm</h1>
      <p>${msg}</p>
      <div class="hparts">${parts.map(x => `<a href="${x.href}"><span>Phần ${x.n} · ${x.name}</span><b>${pts(x.v)}<small>/${x.max}</small></b><span class="hbar"><i style="width:${x.v / x.max * 100}%"></i></span></a>`).join('')}</div>
    </div>
    <div class="hero-r"><div class="big-ring" style="--p:${R.total * 10}"><div><b>${pts(R.total)}</b><span>điểm dự kiến / 10</span></div></div></div>
  </section>

  <div class="sec"><div class="sec-h"><h2>Việc nên làm tiếp</h2><p>Xếp theo số điểm sẽ được cộng thêm</p></div>
    ${tasks.length ? `<div class="tasks">${tasks.map((t, i) => `
      <a class="task" href="${t.href}" data-task="${i}"><span class="tile tone-${t.tone}">${ic(t.icon)}</span>
        <span class="task-t"><b>${esc(t.title)}</b><small>${esc(t.sub)}</small></span>
        <span class="gain">+${pts(Math.max(.01, t.gain))} điểm</span><span class="btn sm ${i ? 'soft' : 'pri'}">${t.go}</span></a>`).join('')}</div>` :
      `<div class="card done-card"><span class="tile tone-green">${ic('trophy')}</span><div><h3>Bạn đã làm đủ cả 3 phần</h3><p class="mute small">Vào thi thử 75 phút để kiểm tra lại tốc độ và độ chắc tay.</p></div><a class="btn pri" href="#/thi-thu">Thi thử</a></div>`}
  </div>

  <div class="sec"><div class="sec-h"><h2>Ôn theo 3 phần của đề</h2></div>
    <div class="parts">${parts.map(x => `
      <a class="part" href="${x.href}"><div class="part-h"><div class="tile tone-${x.tone}">${ic(x.icon)}</div><div class="mini-ring" style="--p:${x.v / x.max * 100}"><i>${Math.round(x.v / x.max * 100)}%</i></div></div>
        <div class="pts">Phần ${x.n} · ${x.max} điểm · ${x.what}</div><h3>${x.name}</h3><p>${x.how}</p></a>`).join('')}</div>
  </div>

  <div class="final" style="margin-top:22px"><div class="tile tone-orange">${ic('trophy')}</div><div class="sp"><h3>Thi thử 75 phút</h3><p class="mute small">${last ? `Lần gần nhất: ${pts(last.t)}/10 điểm (${esc(last.d)}).` : 'Đủ 3 phần như đề thật, có bấm giờ. Nên thi khi điểm dự kiến trên 8.'}</p></div><a class="btn pri" href="#/thi-thu">${ic('play')}Vào thi</a></div>
  <p class="small mute" style="margin-top:16px">Cách tính điểm dự kiến: Phần 1 theo số câu trắc nghiệm bạn đang trả lời đúng; Phần 2 theo kết quả chấm của 4 bộ điền khuyết; Phần 3 lấy điểm tự chấm cao nhất của mỗi dạng 26a–26d.</p>`;
  app.querySelectorAll('[data-task]').forEach(a => a.onclick = () => { const t = tasks[+a.dataset.task]; if (t.set) LS.set('pr', {...LS.get('pr', {}), ...t.set}); if (t.fset) LS.set('fset', t.fset) });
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
  return MCQ.filter(q => (!S.lesson || q.l === S.lesson) && 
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
    <div class="row" style="margin-bottom:10px"><b class="small">Chủ đề</b></div>
    <div class="chips hscroll">${[[0, 'Tất cả']].concat(LESSONS.map(l => [l.id, TOPIC[l.id]])).map(([v, t]) => `<button class="chip${S.lesson === v ? ' on' : ''}" data-lesson="${v}" title="${v ? esc(LESSONS[v - 1].title) : ''}">${t}<small>${MCQ.filter(x => !v || x.l === v).length}</small></button>`).join('')}</div>
    <div class="row" style="margin-top:14px;gap:14px">
      <div class="seg">${[['all', 'Mọi câu'], ['new', 'Chưa làm'], ['wrong', 'Làm sai'], ['mark', 'Đánh dấu']].map(([v, t]) => `<button class="${S.filter === v ? 'on' : ''}" data-filter="${v}">${t} <span class="mute">${cnt(v)}</span></button>`).join('')}</div>
    </div>
    ${S.lesson ? `<details class="memo"><summary>${ic('warn')}Ghi nhớ nhanh: bẫy hay gặp ở chủ đề ${TOPIC[S.lesson]}</summary><ul>${LESSONS[S.lesson - 1].traps.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>` : ''}
  </div>
  <div class="row" style="margin:18px 0 12px">
    <div class="seg">${[['pick', 'Chọn rồi mới hiện'], ['show', 'Hiện sẵn đáp án'], ['flash', 'Lật thẻ ghi nhớ']].map(([v, t]) => `<button class="${S.mode === v ? 'on' : ''}" data-mode="${v}">${t}</button>`).join('')}</div>
    <span class="sp"></span>
    <label class="small mute" style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" data-vi ${viAlways() ? 'checked' : ''}> Luôn hiện tiếng Việt</label>
  </div>
  ${!q ? `<div class="card empty">${ic('check')}<p style="margin-top:8px">Không còn câu nào trong bộ lọc này. Chọn bộ lọc khác nhé.</p></div>` : `
  <div class="layout2">
    <div>
      <div class="qcard ${trBox(q.id)}" id="qc">
        <div class="qmeta"><span class="pill pri">Câu ${S.pos + 1} / ${list.length}</span><span class="pill tone-${LESSONS[q.l - 1].tone}">${TOPIC[q.l]}</span><span class="sp"></span>
          <button class="btn sm ghost" data-mark title="Đánh dấu để xem lại">${ic('flag')}${st.m ? 'Bỏ đánh dấu' : 'Đánh dấu'}</button></div>
        <div class="qhead"><div class="qtext">${esc(q.q)}</div>${trBtn(q.id)}</div>
        ${viLine(q.v)}
        ${S.mode === 'pick' ? pickOpts(q, st.p) : S.mode === 'show' ? showOpts(q) : flashBody(q, st)}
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
function showOpts(q) {
  return `<div class="opts${monoQ(q)}">${q.o.map((_, k) => `<div class="opt${k === q.a ? ' ok' : ' dim'}"><span class="L">${L[k]}</span>${optText(q, k)}${k === q.a ? ic('check', 'ic') : ''}</div>`).join('')}</div>
  <div class="ex"><b class="h">${ic('check')}Đáp án ${L[q.a]}</b>${esc(q.e)}</div>`;
}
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
      <div style="margin-top:16px"><b class="small">Phạm vi</b><div class="chips" style="margin-top:8px">${[['all', 'Toàn bộ'], ['wrong', 'Chỉ câu từng làm sai']].concat(LESSONS.map(l => [String(l.id), TOPIC[l.id]])).map(([v, t]) => `<button class="chip${cfg.scope === v ? ' on' : ''}" data-scope="${v}">${t}</button>`).join('')}</div></div>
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
        <div class="qmeta"><span class="pill pri">Câu ${X.pos + 1} / ${X.qs.length}</span></div>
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
      <div class="qmeta"><span class="pill ${ok ? 'ok' : 'bad'}">${ok ? ic('check') + 'Đúng' : a === undefined ? 'Bỏ trống' : ic('x') + 'Sai'}</span><span class="pill">Câu ${p + 1}</span><span class="pill">${TOPIC[q.l]}</span></div>
      <div class="qhead"><div class="qtext" style="font-size:16px">${esc(q.q)}</div>${trBtn(q.id)}</div>${viLine(q.v)}
      <div class="opts${monoQ(q)}">${t.o.map((k, j) => `<div class="opt${k === q.a ? ' ok' : k === a ? ' no' : ''}"><span class="L">${L[j]}</span>${optText(q, k)}${ic(k === q.a ? 'check' : 'x', 'ic')}</div>`).join('')}</div>
      <div class="ex${ok ? '' : ' bad'}">${esc(q.e)}</div>
    </div>` }).join('')}</div>`;
  const r = box.querySelector('[data-retry]'); if (r) r.onclick = () => startMx(shuffle(wrong.map(w => w.t.id)), X.mode);
  box.querySelector('[data-new]').onclick = () => { LS.set('mx', null); rerender() };
}

/* ========== ĐIỀN KHUYẾT ========== */
const norm = s => String(s || '').toUpperCase().replace(/\bAS\s+/g, '').replace(/\s+/g, '').replace(/;$/, '');
const fillOk = (v, acc) => acc.some(a => norm(a) === norm(v));
function schemaHtml(db, open = false) {
  const S = SCHEMAS[db];
  return `<details class="sch"${open ? ' open' : ''}><summary>${ic('db')}Lược đồ CSDL ${esc(S.name)} <span class="mute small">(${esc(S.from)})</span></summary>
  <div class="schema">${S.tables.map(([t, ...cols]) => `<div class="tbl"><b>${t}</b><ul>${cols.map(c => { const m = c.match(/^(\S+)\s*(.*)$/); const pk = /PK/.test(c), fk = /FK/.test(c); return `<li>${esc(m[1])}${pk ? '<em class="pk">PK</em>' : ''}${fk ? '<em class="fk">FK</em>' : ''}<span class="mute" style="font-size:11px">${esc(m[2].replace(/PK,?\s*|FK→\w+|,\s*$/g, '').trim())}</span></li>` }).join('')}</ul></div>`).join('')}</div></details>`;
}
/* Sơ đồ quan hệ giống đề thi: 4 bảng Người → Phiếu → Chi tiết → Món, nối 1–N */
const ER_TONE = ['blue', 'green', 'violet', 'amber'], ER_POS = ['p', 'h', 'd', 'i'];
function erHtml(db, lead = 'Questions 16 to 25 are based on the relational schema shown below:') {
  const S = SCHEMAS[db];
  if (S.tables.length !== 4) return schemaHtml(db, true);
  return `<section class="er-wrap"><p class="er-lead">${esc(lead)}</p><div class="er" data-er>
    ${S.tables.map(([t, ...cols], i) => `<div class="er-t er-${ER_POS[i]} tone-${ER_TONE[i]}"><b>${t}</b><table>${cols.map(c => {
      const [name, type = ''] = c.split(/\s+/), pk = /\bPK\b/.test(c), fk = /FK/.test(c);
      const k = pk && fk ? 'PK, FK' : pk ? 'PK' : fk ? 'FK' : /\bNULL$/.test(c) ? 'NULL' : 'NOT NULL';
      return `<tr class="${pk ? 'pk' : ''}"><td>${pk || fk ? `<i class="${pk ? 'kp' : 'kf'}">${ic('key')}</i>` : ''}${esc(name)}</td><td>${esc(/INT|CHAR|DATE|DEC/.test(type) ? type : '')}</td><td>${k}</td></tr>` }).join('')}</table></div>`).join('')}
    <div class="er-leg"><b>Chú thích</b><span><i class="kp">${ic('key')}</i>PK: khóa chính</span><span><i class="kf">${ic('key')}</i>FK: khóa ngoại</span><span>1 – N: một – nhiều</span></div>
    <svg class="er-svg" aria-hidden="true"></svg></div></section>`;
}
function drawER() {
  document.querySelectorAll('[data-er]').forEach(root => {
    const svg = root.querySelector('.er-svg'), R = root.getBoundingClientRect(), box = s => { const r = root.querySelector('.er-' + s).getBoundingClientRect(); return {l: r.left - R.left, r: r.right - R.left, t: r.top - R.top, b: r.bottom - R.top} };
    svg.setAttribute('width', R.width); svg.setAttribute('height', R.height);
    let out = '';
    for (const [a, b] of [['p', 'h'], ['h', 'd'], ['i', 'd']]) {  // đầu "1" ở a, đầu "N" ở b
      const A = box(a), B = box(b); let x1, y1, x2, y2;
      if (B.l >= A.r - 2 || A.l >= B.r - 2) { const y = (Math.max(A.t, B.t) + Math.min(A.b, B.b)) / 2, right = B.l >= A.r - 2; [x1, y1, x2, y2] = right ? [A.r, y, B.l, y] : [A.l, y, B.r, y] }
      else { const x = (Math.max(A.l, B.l) + Math.min(A.r, B.r)) / 2, down = B.t >= A.b - 2; [x1, y1, x2, y2] = down ? [x, A.b, x, B.t] : [x, A.t, x, B.b] }
      const len = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / len, uy = (y2 - y1) / len, px = -uy, py = ux;
      out += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
      // "1": vạch ngang gần a; "N": chân chim ở b
      out += `<line x1="${x1 + ux * 10 + px * 6}" y1="${y1 + uy * 10 + py * 6}" x2="${x1 + ux * 10 - px * 6}" y2="${y1 + uy * 10 - py * 6}"/>`;
      out += `<line x1="${x2 - ux * 12}" y1="${y2 - uy * 12}" x2="${x2 + px * 7}" y2="${y2 + py * 7}"/><line x1="${x2 - ux * 12}" y1="${y2 - uy * 12}" x2="${x2 - px * 7}" y2="${y2 - py * 7}"/>`;
      out += `<text x="${x1 + ux * 18 + px * 10}" y="${y1 + uy * 18 + py * 10 + 4}">1</text><text x="${x2 - ux * 20 + px * 12}" y="${y2 - uy * 20 + py * 12 + 4}">N</text>`;
    }
    svg.innerHTML = out;
  });
}
addEventListener('resize', () => requestAnimationFrame(drawER));

/* Một câu điền khuyết trình bày như đề thi: câu lệnh có [16]…, dưới là từng câu "Provide the missing words for blank [n]" */
const fillShown = new Set(), hintOpen = new Set();
function fillQ(it, k, F, A, checked, prac) {
  const ns = Object.keys(it.blanks), show = checked || fillShown.has(F.id + k), hint = prac && !checked && hintOpen.has(F.id + k);
  const code = it.sql.split(/(\[\d+\])/).map(part => {
    const m = part.match(/^\[(\d+)\]$/); if (!m) return hl(part);
    const n = m[1], v = A[n] || '', st = checked ? (fillOk(v, it.blanks[n]) ? ' ok' : ' no') : v ? ' has' : '';
    return `<label class="bk${st}"><b>${n}</b><input data-b="${n}" value="${esc(v)}" size="${Math.max(8, Math.min(checked ? 34 : 18, v.length + 1))}" autocomplete="off" spellcheck="false" ${checked ? 'readonly' : ''} aria-label="Ô ${n}"></label>` }).join('');
  return `
  <article class="fq ${trBox(it.sql)}">
    <div class="fq-h"><span class="fq-n">Câu ${ns[0]}–${ns[ns.length - 1]}</span>${prac ? `<span class="fq-t">${esc(FILL_TYPES[it.type].name.replace(/^Dạng \w · /, ''))}</span>` : ''}<span class="sp"></span>${trBtn(it.sql)}</div>
    <p class="fq-q"><b>${ns[0]}–${ns[ns.length - 1]}. (0,3 điểm mỗi ô)</b> ${esc(it.en)} Fill in the marked blanks to complete the task as requested:</p>${viLine(it.vi + ' Điền vào các chỗ trống được đánh dấu để hoàn thành yêu cầu.')}
    <pre class="code fill"><code>${code}</code></pre>
    ${hint || show ? `<ul class="fneed">${ns.map(n => { const acc = it.blanks[n], st = checked ? (fillOk(A[n], acc) ? 'ok' : 'no') : '';
      return `<li class="${st}"><b>${n}</b><span>${hint || (prac && !checked) ? esc(it.hints[n]) : st === 'ok' ? 'Đúng' : 'Đáp án đúng'}</span>${show ? `<code>${esc(acc[0])}</code>` : ''}${st ? ic(st === 'ok' ? 'check' : 'x', 'st') : ''}</li>` }).join('')}</ul>` : ''}
    ${prac ? `<div class="fq-act">${checked ? '' : `<button class="btn sm ghost" data-hint="${k}">${ic('spark')}${hint ? 'Ẩn gợi ý' : 'Gợi ý từng ô'}</button><button class="btn sm ghost" data-show="${k}">${ic('eye')}${show ? 'Ẩn đáp án' : 'Xem đáp án'}</button>`}
      <details class="fq-why"><summary>${ic('target')}Mẹo nhận dạng câu này</summary><p>${esc(it.why)}</p></details></div>` : ''}
  </article>`;
}
/* Nối ô trong câu lệnh với ô trả lời */
function bindFillInputs(box, save) {
  box.querySelectorAll('input[data-b]').forEach(inp => {
    inp.oninput = () => { save(inp.dataset.b, inp.value); inp.size = Math.max(8, Math.min(34, inp.value.length + 1)); inp.parentNode.classList.toggle('has', !!inp.value) };
    inp.onkeydown = e => { if (e.key === 'Enter') { const all = [...box.querySelectorAll('input[data-b]')], i = all.indexOf(inp); all[i + 1]?.focus() } };
  });
  requestAnimationFrame(drawER);
}
const fillSet = id => id === 'G' ? genFill(LS.get('gseed', 1)) : FILLS.find(f => f.id === id) || FILLS[0];
const fillStat = F => { const A = LS.get('fans', {})[F.id] || {}; let n = 0, f = 0, r = 0; F.items.forEach(it => Object.entries(it.blanks).forEach(([k, acc]) => { n++; if (A[k]) f++; if (fillOk(A[k], acc)) r++ })); return {n, f, r, chk: !!LS.get('fchk', {})[F.id]} };
function fill() {
  app.innerHTML = `
  <div class="ph"><div class="tile tone-violet">${ic('blank')}</div><div><h1>Điền khuyết</h1><p>Phần 2 của đề: 3 câu lệnh, 10 ô, mỗi ô 0,3 điểm. Chọn một bộ, gõ vào các ô có số, rồi bấm Chấm bài.</p></div></div>
  <div id="fz"></div>`;
  fillSets();
}
function fillSets() {
  const box = $('#fz'), F = fillSet(LS.get('fset', 'F1'));
  const A = (LS.get('fans', {})[F.id]) || {}, st = fillStat(F), checked = st.chk;
  const sets = FILLS.concat([{id: 'G', title: 'Đề tự sinh', gen: true}]);
  box.innerHTML = `
  <a class="learn-cta" href="#/dien-khuyet/hoc"><span class="tile tone-amber">${ic('book')}</span><span><b>Mới bắt đầu? Học cách làm 3 khuôn của đề</b><small>Bấm từng ô để thấy đáp án lấy ở đâu: câu đề, câu lệnh hay sơ đồ bảng. Kèm 15 từ tiếng Anh cần biết.</small></span><span class="btn sm pri">Học ngay${ic('right')}</span></a>
  <div class="fsets hscroll">${sets.map(f => { const s = f.gen ? fillStat(fillSet('G')) : fillStat(f); return `
    <button class="fset${f.id === F.id ? ' on' : ''}${f.gen ? ' gen' : ''}" data-set="${f.id}">
      <span class="fs-k">${f.real ? 'Đề thi thật' : f.gen ? 'Mỗi lần một đề mới' : 'Luyện thêm'}</span>
      <b>${f.gen ? ic('spark') + 'Đề tự sinh' : esc(f.title.replace(/^Luyện thêm: |^Đề thật /, ''))}</b>
      <span class="fs-s">${s.chk ? `Đúng ${s.r}/${s.n} ô` : s.f ? `Đã điền ${s.f}/${s.n}` : 'Chưa làm'}</span></button>` }).join('')}</div>
  ${F.gen ? `<div class="gen-note">${ic('spark')}<div><b>Đề tự sinh trên CSDL ${esc(SCHEMAS[F.db].name)}</b><p>Đúng khung đề thật: câu 1 nối bảng + HAVING, câu 2 so ngày/năm, câu 3 đếm bằng truy vấn con. Các câu lệnh mẫu đã chạy thử trên SQL Server.</p></div><button class="btn sm pri" data-new>${ic('redo')}Tạo đề khác</button></div>` : ''}
  ${erHtml(F.db)}
  <div class="fmain">${F.items.map((it, k) => fillQ(it, k, F, A, checked, true)).join('')}</div>
  <div class="fbar${checked ? ' done' : ''}">
    ${checked ? `<div class="ring" style="--p:${st.r / st.n * 100};width:58px;height:58px;--c:${st.r === st.n ? 'var(--ok)' : 'var(--pri)'}"><div style="width:44px;height:44px"><b style="font-size:14px">${st.r}/${st.n}</b></div></div>
      <div class="sp"><b>${pts(st.r * .3)} / 3 điểm</b><small>${st.r === st.n ? 'Tuyệt đối. Thử thêm một đề tự sinh cho chắc tay.' : 'Ô đỏ là ô sai, đáp án đúng hiện ngay dưới câu.'}</small></div>` :
      `<div class="sp"><b>Đã điền ${st.f}/${st.n} ô</b><div class="bar"><i style="width:${st.f / st.n * 100}%"></i></div><small>Không phân biệt hoa thường, khoảng trắng; có hay không có AS đều được.</small></div>`}
    <button class="btn ghost" data-clear>${ic('redo')}Làm lại</button>${checked ? (F.gen ? `<button class="btn pri" data-new>${ic('spark')}Tạo đề khác</button>` : '') : `<button class="btn pri" data-check>${ic('check')}Chấm bài</button>`}
  </div>`;
  box.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { LS.set('fset', b.dataset.set); rerender() });
  box.querySelectorAll('[data-show]').forEach(b => b.onclick = () => { const key = F.id + b.dataset.show; fillShown.has(key) ? fillShown.delete(key) : fillShown.add(key); rerender() });
  bindFillInputs(box, (n, v) => { const all = LS.get('fans', {}); all[F.id] = {...(all[F.id] || {}), [n]: v}; LS.set('fans', all); const bar = box.querySelector('.fbar b'); if (bar && !checked) bar.textContent = `Đã điền ${fillStat(F).f}/${st.n} ô` });
  box.querySelectorAll('[data-hint]').forEach(b => b.onclick = () => { const key = F.id + b.dataset.hint; hintOpen.has(key) ? hintOpen.delete(key) : hintOpen.add(key); rerender() });
  const clear = () => { const all = LS.get('fans', {}); delete all[F.id]; LS.set('fans', all); const c = LS.get('fchk', {}); delete c[F.id]; LS.set('fchk', c); [0, 1, 2].forEach(k => fillShown.delete(F.id + k)); hintOpen.clear() };
  box.querySelector('[data-check]')?.addEventListener('click', () => { const c = LS.get('fchk', {}); c[F.id] = 1; LS.set('fchk', c); if (F.gen) { const s2 = fillStat(F); LS.set('gstreak', s2.r === s2.n ? LS.get('gstreak', 0) + 1 : 0) } route.keepScroll = true; route(); window.scrollTo(0, 0) });
  box.querySelector('[data-clear]').onclick = () => { clear(); rerender() };
  box.querySelectorAll('[data-new]').forEach(b => b.onclick = () => { clear(); LS.set('gseed', Math.floor(Math.random() * 1e9)); route() });
}

/* ========== TỰ LUẬN ========== */
const PAT_ICON = {never: 'search', top: 'trophy', having: 'sigma', proc: 'code', trig: 'bolt', join: 'link', tran: 'shield'};
const EXAM_Q = {never: 'Câu 26a', top: 'Câu 26b', trig: 'Câu 26c', proc: 'Câu 26d'};
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const markKeys = (text, keys) => esc(text).replace(new RegExp('(' + keys.map(reEsc).join('|') + ')', 'gi'), '<mark>$1</mark>');
const pts = x => (Math.round(x * 100) / 100).toString().replace('.', ',');
const flowHtml = p => `<ol class="flow">${p.flow.map((s, i) => `<li><i>${i + 1}</i><span>${esc(s)}</span></li>`).join('')}</ol>`;
const demoHtml = p => `<div class="demo">${p.demo.map(d => d.op ? `<div class="op"><span>${esc(d.op)}</span>${ic('right')}</div>` : `
  <div class="mini${d.res ? ' res' : ''}"><b>${esc(d.t)}</b><table><tr>${d.h.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${d.r.map((r, i) => `<tr class="${(d.hl || []).includes(i) ? 'hl' : ''}">${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>`).join('')}</div>
  <p class="demo-note">${esc(p.note)}</p>`;
const patList = id => ESSAYS.filter(e => e.pat === id);
const essayScore = e => { const t = EP[e.id]?.s; return t ? t.filter(Boolean).length / e.rub.length * e.pts : null };
function essayItem(e) {
  const st = EP[e.id] || {}, p = PAT[e.pat], sc = essayScore(e);
  return `<a class="erow" href="#/tu-luan/${e.id}">
    <span class="erow-ic tone-${p.tone}">${ic(PAT_ICON[e.pat])}</span>
    <span class="erow-t"><b>${esc(e.vi)}</b><small>${esc(SCHEMAS[e.db].name)} · ${esc(e.src)} · ${pts(e.pts)} điểm</small></span>
    ${st.done ? `<span class="pill ok">${ic('check')}${sc !== null ? pts(sc) + '/' + pts(e.pts) + 'đ' : 'Đã làm'}</span>` : `<span class="erow-go">Làm bài${ic('right')}</span>`}
  </a>`;
}
function dcard(p) {
  const list = patList(p.id), done = list.filter(e => EP[e.id]?.done).length;
  return `<a class="dcard tone-${p.tone}" href="#/tu-luan/dang/${p.id}">
    <span class="dnum" aria-hidden="true">${p.n}</span>
    <span class="dq">${EXAM_Q[p.id] ? EXAM_Q[p.id] + ' trong đề' : 'Đề cũ'}</span>
    <h3>${esc(p.name)}</h3>
    <span class="dkeys">${p.keys.slice(0, 3).map(k => `<code>${esc(k)}</code>`).join('')}</span>
    <span class="dprog"><span class="dbar"><i style="width:${done / list.length * 100}%"></i></span>${done}/${list.length} bài</span>
  </a>`;
}
function essays() {
  const core = PATTERNS.filter(p => EXAM_Q[p.id]), old = PATTERNS.filter(p => !EXAM_Q[p.id]);
  app.innerHTML = `
  <div class="ph"><div class="tile tone-pink">${ic('pen')}</div><div><h1>Tự luận SQL</h1><p>Phần 3 của đề có 4 câu, mỗi câu luôn là một dạng cố định. Chọn một dạng để học cách nhận ra và cách viết, rồi luyện các bài có lời giải.</p></div></div>
  <div class="dgrid">${core.map(dcard).join('')}</div>
  <div class="sec-h" style="margin-top:34px"><h2>Dạng gặp ở đề cũ</h2><p>Nên xem qua nếu còn thời gian</p></div>
  <div class="dgrid three">${old.map(dcard).join('')}</div>`;
}
function dang(id) {
  const p = PAT[id]; if (!p) return essays();
  const list = patList(id), i = PATTERNS.indexOf(p), prev = PATTERNS[i - 1], next = PATTERNS[i + 1];
  const todo = list.find(e => !EP[e.id]?.done) || list[0];
  app.innerHTML = `
  <div class="crumb"><a href="#/tu-luan">Tự luận SQL</a> › Dạng ${p.n}</div>
  <section class="dhero tone-${p.tone}">
    <span class="dnum" aria-hidden="true">${p.n}</span>
    <span class="dq">${EXAM_Q[p.id] ? EXAM_Q[p.id] + ' trong đề cuối kỳ' : 'Gặp ở đề cũ'}</span>
    <h1>${esc(p.name)}</h1>
    <p>${esc(p.look)}</p>
    <div class="dkeys"><span>Nhận ra khi đề có</span>${p.keys.map(k => `<code>${esc(k)}</code>`).join('')}</div>
    <a class="btn pri" href="#/tu-luan/${todo.id}">${ic('play')}Luyện ngay bài ${list.indexOf(todo) + 1}/${list.length}</a>
  </section>
  <div class="dsec"><h2>Các bước viết</h2>${flowHtml(p)}</div>
  <div class="dsec"><h2>Hình dung bằng dữ liệu</h2><div class="card">${demoHtml(p)}</div></div>
  <div class="dsec"><h2>Khung mẫu</h2><p class="dsub">Chép khung này, rồi thay phần trong dấu &lt; &gt; bằng tên bảng và cột của đề.</p>${codeBlock(p.code)}</div>
  <div class="dsec"><h2>Luyện ${list.length} bài</h2><div class="elist">${list.map(essayItem).join('')}</div></div>
  <div class="row" style="margin-top:26px">${prev ? `<a class="btn" href="#/tu-luan/dang/${prev.id}">${ic('left')}Dạng ${prev.n}</a>` : ''}<span class="sp"></span>${next ? `<a class="btn soft" href="#/tu-luan/dang/${next.id}">Dạng ${next.n}: ${esc(next.name)}${ic('right')}</a>` : ''}</div>`;
}
const STEPS = ['Đọc đề', 'Tự viết', 'Đối chiếu'];
function essay(id) {
  const e = ES[id]; if (!e) return essays();
  const st = EP[id] || {}, p = PAT[e.pat], step = st.step || 0, h = st.h || 0;
  const same = patList(e.pat), k = same.indexOf(e), nextSame = same[k + 1];
  const found = p.keys.filter(x => e.en.toLowerCase().includes(x.toLowerCase()));
  const ticks = st.s || e.rub.map(() => false), score = ticks.filter(Boolean).length / e.rub.length * e.pts, each = e.pts / e.rub.length;
  const hint = (n, title, body) => `<div class="hint${h >= n ? ' open' : ''}">
    ${h >= n ? `<b class="hint-t"><i>${n}</i>${title}</b>${body}` : `<button class="hint-btn" data-h="${n}" ${n > h + 1 ? 'disabled' : ''}><i>${n}</i>${title}<span class="sp"></span>${n > h + 1 ? 'Mở gợi ý ' + (n - 1) + ' trước' : 'Mở'}</button>`}</div>`;
  let body = '';
  if (step === 0) body = `
    <div class="qcard ${trBox(e.id)}">
      <div class="qmeta"><span class="pill">${esc(e.src)}</span><span class="pill pri">${pts(e.pts)} điểm</span><span class="pill">${esc(SCHEMAS[e.db].name)}</span></div>
      <div class="qhead"><div class="qtext">${markKeys(e.en, p.keys)}</div>${trBtn(e.id)}</div>${viLine(e.vi)}
    </div>
    <div class="recog tone-${p.tone}"><span class="recog-ic">${ic(PAT_ICON[p.id])}</span><div>
      <b>Đây là Dạng ${p.n}: ${esc(p.name)}</b>
      <p>${found.length ? `Vì đề có ${found.map(x => `<code>${esc(x)}</code>`).join(' và ')}. ` : ''}${esc(p.look)}</p>
      <a href="#/tu-luan/dang/${p.id}">Xem lại cách làm Dạng ${p.n}${ic('right')}</a></div></div>
    <div class="card" style="margin-top:14px;padding:16px 20px">${schemaHtml(e.db, innerWidth > 860)}</div>
    <div class="pnav"><span class="sp"></span><button class="btn pri lg" data-step="1">Bắt đầu viết${ic('right')}</button></div>`;
  if (step === 1) body = `
    <div class="qmini ${trBox(e.id)}"><div class="qhead"><div class="qtext">${markKeys(e.en, p.keys)}</div>${trBtn(e.id)}</div>${viLine(e.vi)}</div>
    <div class="write">
      <div class="editor"><div class="ed-h"><span class="ed-dots"><i></i><i></i><i></i></span><span>Bài làm của bạn</span><span class="sp"></span><small data-saved>${st.d ? 'Đã lưu' : 'Tự động lưu'}</small></div>
        <textarea data-draft spellcheck="false" placeholder="-- Viết câu SQL ở đây&#10;SELECT ...">${esc(st.d || '')}</textarea></div>
      <aside class="hints"><h3>Bí thì mở gợi ý</h3><p>Mở lần lượt từng cái, cố tự nghĩ trước khi mở cái tiếp theo.</p>
        ${hint(1, 'Các bước viết', flowHtml(p))}
        ${hint(2, 'Khung mẫu Dạng ' + p.n, codeBlock(p.code))}
        ${hint(3, 'Bài này điền gì vào khung', `<div class="slots">${(ESSAY_MAP[id] || []).map(([a, b]) => `<div class="slot"><span>${esc(a)}</span><code>${esc(b)}</code></div>`).join('')}</div>`)}
      </aside>
    </div>
    <div class="pnav"><button class="btn" data-step="0">${ic('left')}Đọc lại đề</button><span class="sp"></span><button class="btn pri lg" data-step="2">${ic('eye')}Xem lời giải</button></div>`;
  if (step === 2) body = `
    <div class="cmp${st.d ? ' two' : ''}">
      ${st.d ? `<div><h3 class="sm-h">Bài của bạn</h3><pre class="code mine"><code>${hl(st.d)}</code></pre></div>` : ''}
      <div><h3 class="sm-h">Lời giải đã chạy thử trên SQL Server</h3>${codeBlock(e.sql)}</div>
    </div>
    <div class="card" style="margin-top:16px"><h3>Vì sao viết như vậy</h3><ul class="why-list">${e.why.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div>
    <div class="card grade" style="margin-top:16px">
      <div class="grade-h"><div class="ring" style="--p:${score / e.pts * 100};--c:${score === e.pts ? 'var(--ok)' : 'var(--pri)'};width:84px;height:84px"><div style="width:66px;height:66px"><b style="font-size:19px">${pts(score)}</b></div></div>
        <div><h3>Tự chấm theo barem</h3><p class="mute small">Tích những ý bài của bạn đã làm đúng. Mỗi ý ${pts(each)} điểm, tối đa ${pts(e.pts)} điểm.</p></div></div>
      <div class="rub">${e.rub.map((r, j) => `<label class="${ticks[j] ? 'on' : ''}"><input type="checkbox" data-tick="${j}" ${ticks[j] ? 'checked' : ''}><span>${esc(r)}</span><em>+${pts(each)}</em></label>`).join('')}</div>
    </div>
    <div class="pnav"><button class="btn" data-step="1">${ic('left')}Sửa bài</button><span class="sp"></span>${nextSame ? `<a class="btn pri lg" href="#/tu-luan/${nextSame.id}">Bài tiếp cùng dạng${ic('right')}</a>` : `<a class="btn pri lg" href="#/tu-luan">Chọn dạng khác${ic('right')}</a>`}</div>`;
  app.innerHTML = `
  <div class="crumb"><a href="#/tu-luan">Tự luận SQL</a> › <a href="#/tu-luan/dang/${p.id}">Dạng ${p.n} · ${esc(p.name)}</a> › Bài ${k + 1}/${same.length}</div>
  <nav class="stepper" aria-label="Các bước làm bài">${STEPS.map((s, j) => `<button class="${j === step ? 'on' : ''}${j < step ? ' done' : ''}" data-step="${j}" ${j === step ? 'aria-current="step"' : ''}><i>${j < step ? ic('check') : j + 1}</i><span>${s}</span></button>`).join('<span class="sline" aria-hidden="true"></span>')}</nav>
  ${body}`;
  const upd = o => { EP[id] = {...(EP[id] || {}), ...o}; saveE() };
  app.querySelectorAll('[data-step]').forEach(b => b.onclick = () => { const s = +b.dataset.step; upd(s === 2 ? {step: s, done: 1, open: 1} : {step: s}); route() });
  app.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { upd({h: +b.dataset.h}); rerender() });
  const dr = app.querySelector('[data-draft]'); if (dr) dr.oninput = () => { upd({d: dr.value}); app.querySelector('[data-saved]').textContent = 'Đã lưu' };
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
      LS.set('fx', {db: d, fseed: Math.floor(Math.random() * 1e9), mcq: shuffle(MCQ).slice(0, 15).map(q => ({id: q.id, o: shuffle([0, 1, 2, 3])})), ans: {}, fa: {}, ea: {}, tick: {}, part: 1, start: Date.now(), dur: 75 * 60, done: false});
      rerender();
    };
    return;
  }
  const es = ESSAYS.filter(e => e.db === F.db), FS = F.fseed ? genFill(F.fseed, F.db) : FILLS.find(f => f.id === F.fill);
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
  if (F.part === 2) body = `${erHtml(FS.db)}<div class="fmain">${FS.items.map((it, k) => fillQ(it, k, FS, F.fa, done, false)).join('')}</div>`;
  if (F.part === 3) body = `${erHtml(F.db, 'Question 26 is based on the relational schema shown below:')}${es.map((e, k) => { const tk = F.tick[e.id] || e.rub.map(() => false); return `
    <div class="card ${trBox(e.id)}" style="margin-top:14px"><div class="qmeta"><span class="pill pri">Câu 26${'abcd'[k]}</span><span class="pill">${e.pts} điểm</span></div>
      <div class="qhead"><div class="qtext" style="font-size:16px">${esc(e.en)}</div>${trBtn(e.id)}</div>${viLine(e.vi)}
      <textarea class="ans" data-ea="${e.id}" spellcheck="false" placeholder="Viết câu SQL..." ${done ? 'readonly' : ''}>${esc(F.ea[e.id] || '')}</textarea>
      ${done ? `<h3 style="margin-top:16px">Lời giải</h3>${codeBlock(e.sql)}<h3 style="margin-top:16px">Tự chấm theo barem</h3><div class="rub">${e.rub.map((r, j) => `<label class="${tk[j] ? 'on' : ''}"><input type="checkbox" data-ft="${e.id}:${j}" ${tk[j] ? 'checked' : ''}><span>${esc(r)}</span><em>+${e.pts / e.rub.length}</em></label>`).join('')}</div>` : ''}</div>` }).join('')}`;
  app.innerHTML = head + (done ? `<div class="card" style="margin-bottom:16px"><div class="score"><div class="ring" style="--p:${(p1() + p2() + p3()) * 10};--c:var(--ok)"><div><div><b>${r1(p1() + p2() + p3())}</b><br><span>/ 10</span></div></div></div><div><h2>Đã nộp bài</h2><p class="mute" style="margin-top:4px">Phần 1: ${r1(p1())}/3 · Phần 2: ${r1(p2())}/3 · Phần 3 (tự chấm): ${r1(p3())}/4</p><p class="small mute" style="margin-top:6px">Mở Phần 3, so bài làm với lời giải rồi tích barem để có điểm tổng.</p></div></div></div>` : '') + body +
    `<div class="row" style="margin-top:18px">${F.part > 1 ? `<button class="btn" data-part="${F.part - 1}">${ic('left')}Phần ${F.part - 1}</button>` : ''}<span class="sp"></span>${F.part < 3 ? `<button class="btn soft" data-part="${F.part + 1}">Phần ${F.part + 1}${ic('right')}</button>` : ''}</div>`;
  app.querySelectorAll('[data-part]').forEach(b => b.onclick = () => { F.part = +b.dataset.part; save(); route() });
  app.querySelectorAll('[data-fa]').forEach(b => b.onclick = () => { const [i, k] = b.dataset.fa.split(':').map(Number); F.ans[i] = k; save(); b.parentNode.querySelectorAll('.opt').forEach(o => o.classList.toggle('sel', o === b)) });
  if (F.part === 2) bindFillInputs(app, (n, v) => { F.fa[n] = v; save() });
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
