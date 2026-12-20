/* Bài học "Học cách làm" Phần 2 điền khuyết: đi từng ô của đề thật, tô sáng chỗ lấy đáp án.
   Cú pháp: {{khoá|chữ}} là chỗ có thể tô sáng; [16] là ô trống. Khoá t:/c: trỏ vào bảng/cột của sơ đồ. */
window.LEARN = [
  {name: 'Khuôn 1 · Nối 2 bảng rồi lọc theo tổng', short: 'Nối bảng + HAVING', tone: 'violet',
   en: 'The following SQL statement is used to list items with a {{w1|sales quantity}} {{w2|greater than}} {{n|100}}.',
   vi: 'Liệt kê các sản phẩm có {{w1|tổng số lượng bán}} {{w2|lớn hơn}} {{n|100}}.',
   sql: 'SELECT {{a1|P.}}ProductID, {{a1|P.}}ProductName, {{f|SUM(OI.Quantity)}} AS TotalQuantity\nFROM [16] JOIN OrderItems {{a2|OI}} ON [17]\nGROUP BY P.ProductID, P.ProductName HAVING [18];',
   steps: {
     16: {kind: 'map', src: ['a1', 't:Products', 'c:Products.ProductName'], ans: 'Products P',
       how: 'Dòng SELECT có chữ <b>P.</b> nhưng chưa có bảng nào tên P. Cột ProductName nằm ở bảng <b>Products</b> trong sơ đồ.',
       rule: 'Ô sau FROM = tên bảng + chữ viết tắt (bí danh) đang dùng ở SELECT.'},
     17: {kind: 'map', src: ['a1', 'a2', 'c:Products.ProductID', 'c:OrderItems.ProductID'], ans: 'P.ProductID = OI.ProductID',
       how: 'Hai bảng P và OI cùng có cột <b>ProductID</b> (đường nối 1–N trong sơ đồ). Ghép chúng bằng dấu =.',
       rule: 'Ô sau ON = cột mã giống nhau ở 2 bảng: <code>A.Mã = B.Mã</code>.'},
     18: {kind: 'copy', src: ['f', 'w2', 'n'], ans: 'SUM(OI.Quantity) > 100',
       how: 'Chép nguyên hàm <b>SUM(OI.Quantity)</b> ở dòng SELECT, thêm dấu <b>&gt;</b> (vì "greater than") và số <b>100</b> trong đề.',
       rule: 'Ô sau HAVING = hàm ở SELECT + dấu so sánh + con số trong đề.'}}},
  {name: 'Khuôn 2 · So với năm / ngày hiện tại', short: 'So với ngày hiện tại', tone: 'blue',
   en: 'The following SQL statement is used to list all products that were manufactured {{w2|more than}} {{n|5}} {{w3|years ago}}.',
   vi: 'Liệt kê các sản phẩm được sản xuất {{w3|cách đây}} {{w2|hơn}} {{n|5}} {{w3|năm}}.',
   sql: 'SELECT {{cols|ProductID, ProductName, ModelYear}}\nFROM [19]\nWHERE [20] < YEAR(GETDATE()) – [21];',
   steps: {
     19: {kind: 'map', src: ['cols', 't:Products', 'c:Products.ModelYear'], ans: 'Products',
       how: 'Ba cột ở dòng SELECT (ProductID, ProductName, ModelYear) đều nằm ở bảng <b>Products</b>.',
       rule: 'Ô sau FROM = bảng chứa các cột ở dòng SELECT.'},
     20: {kind: 'copy', src: ['cols', 'w3'], ans: 'ModelYear',
       how: 'Đề nói về <b>năm</b> ("years ago") → lấy cột năm có sẵn ở dòng SELECT: <b>ModelYear</b>.',
       rule: 'Ô trước dấu &lt; = cột năm/ngày ở dòng SELECT (thường là cột cuối).'},
     21: {kind: 'copy', src: ['n'], ans: '5',
       how: 'Chép con số trong câu đề: <b>5</b>.',
       rule: 'Ô sau dấu trừ = con số trong đề.'}}},
  {name: 'Khuôn 3 · Đếm bằng truy vấn con', short: 'Đếm bằng truy vấn con', tone: 'green',
   en: 'The following SQL statement is used to {{w4|count the number of}} customers who have placed {{w2|more than}} {{n|5}} {{w5|orders}}.',
   vi: '{{w4|Đếm số}} khách hàng đã đặt {{w2|hơn}} {{n|5}} {{w5|đơn hàng}}.',
   sql: 'SELECT [22] AS NumberOfCustomers\nFROM ( SELECT {{k|CustomerID}} FROM [23] {{g|GROUP BY}} CustomerID\n       [24] [25] ) AS T;',
   steps: {
     22: {kind: 'fixed', src: ['w4'], ans: 'COUNT(*)',
       how: '"count the number of" = đếm số. Bảng T bên trong có mỗi khách 1 dòng → đếm số dòng của T.',
       rule: 'Ô này <b>luôn luôn</b> là <code>COUNT(*)</code>.'},
     23: {kind: 'map', src: ['k', 'w5', 't:Orders', 'c:Orders.CustomerID'], ans: 'Orders',
       how: 'Thứ được đếm là đơn hàng ("orders"), và bảng có cột CustomerID để gom nhóm là <b>Orders</b>.',
       rule: 'Ô sau FROM bên trong = bảng chứa thứ được đếm (đơn hàng, lượt mượn, gói…).'},
     24: {kind: 'fixed', src: ['g'], ans: 'HAVING',
       how: 'Ngay sau GROUP BY mà còn điều kiện trên nhóm → dùng <b>HAVING</b>.',
       rule: 'Ô này <b>luôn luôn</b> là <code>HAVING</code>.'},
     25: {kind: 'copy', src: ['w2', 'n'], ans: 'COUNT(*) > 5',
       how: '"more than 5 orders" → số đơn của mỗi khách lớn hơn 5: <b>COUNT(*) &gt; 5</b>.',
       rule: 'Ô cuối = <code>COUNT(*)</code> + dấu so sánh + con số trong đề.'}}}
];
window.LEARN_KIND = {fixed: ['Luôn cố định', 'ok'], copy: ['Chép từ đề', 'pri'], map: ['Tra sơ đồ', 'vio']};
window.LEARN_WORDS = [
  ['greater than · more than · over', 'lớn hơn', '>'],
  ['less than · fewer than · under', 'nhỏ hơn', '<'],
  ['at least', 'ít nhất', '>='],
  ['at most', 'nhiều nhất là', '<='],
  ['total · sum · quantity sold', 'tổng', 'SUM(...)'],
  ['count · number of · how many', 'đếm, số lượng', 'COUNT(*)'],
  ['years ago', 'cách đây … năm', 'YEAR(GETDATE()) - N'],
  ['days ago · months ago', 'cách đây … ngày / tháng', 'DATEADD(DAY, -N, GETDATE())'],
  ['have not been … · has no …', 'chưa được …', 'cột IS NULL'],
  ['list · show · display', 'liệt kê', 'SELECT'],
  ['customers · orders · products', 'khách hàng · đơn hàng · sản phẩm', 'tên bảng'],
  ['items · order items', 'món trong đơn (chi tiết đơn)', 'OrderItems'],
  ['manufactured · published · joined', 'sản xuất · xuất bản · tham gia', 'cột năm/ngày'],
  ['each', 'mỗi, từng', 'GROUP BY'],
  ['top 3 · highest', '3 cái cao nhất', 'TOP 3 … ORDER BY … DESC']
];

const learnSel = {};   // khuôn i đang xem ô nào
function learnMark(src, isSql, i, solved) {
  return src.split(/(\{\{[^}]+\}\}|\[\d+\])/).map(p => {
    let m = p.match(/^\{\{([^|]+)\|(.+)\}\}$/);
    if (m) return `<mark class="ls" data-k="${m[1]}">${isSql ? hl(m[2]) : esc(m[2])}</mark>`;
    m = p.match(/^\[(\d+)\]$/);
    if (m) { const n = m[1], st = LEARN[i].steps[n], on = learnSel[i] == n, done = solved.has(+n);
      return `<button type="button" class="lb${on ? ' on' : ''}${done ? ' done' : ''}" data-ls="${i}:${n}"><b>${n}</b>${done ? esc(st.ans) : '?'}</button>` }
    return isSql ? hl(p) : esc(p);
  }).join('');
}
function learnSchema() {
  return `<div class="lsch">${SCHEMAS.SALES.tables.map(([t, ...cols]) => `<div class="lt"><mark class="ls" data-k="t:${t}">${t}</mark>${cols.map(c => { const n = c.split(/\s+/)[0]; return `<mark class="ls lc" data-k="c:${t}.${n}">${n}${/PK/.test(c) ? ' <i>PK</i>' : /FK/.test(c) ? ' <i>FK</i>' : ''}</mark>` }).join('')}</div>`).join('')}</div>`;
}
function fillLearn() {
  const solved = new Set(LS.get('lsolved', []));
  const F1 = fillStat(FILLS[0]), streak = LS.get('gstreak', 0);
  const road = [
    ['Xem hết 10 ô ở bài học này', solved.size >= 10, `${solved.size}/10 ô`],
    ['Làm bộ đề thật 2025-2026 được 10/10', F1.chk && F1.r === F1.n, F1.chk ? `Lần gần nhất ${F1.r}/10` : 'Chưa làm'],
    ['Làm 3 bộ luyện thêm, mỗi bộ 10/10', FILLS.slice(1).every(f => { const s = fillStat(f); return s.chk && s.r === s.n }), FILLS.slice(1).map(f => { const s = fillStat(f); return s.chk ? s.r : '–' }).join(' · ') + ' /10'],
    ['5 đề tự sinh liên tiếp đều 10/10', streak >= 5, `Đang liên tiếp ${streak}/5`]];
  app.innerHTML = `
  <div class="crumb"><a href="#/dien-khuyet">Điền khuyết</a> › Học cách làm</div>
  <section class="lhero">
    <div><h1>Điền khuyết: 3 khuôn, 10 ô, 3 điểm</h1>
      <p>Không cần giỏi tiếng Anh. Đề luôn có 3 câu lệnh theo 3 khuôn cố định, và đáp án của mỗi ô đều nằm sẵn ở một trong ba chỗ: <b>câu đề</b>, <b>câu lệnh</b> hoặc <b>sơ đồ bảng</b>.</p></div>
    <div class="l10">${[16, 17, 18, 19, 20, 21, 22, 23, 24, 25].map(n => { const st = LEARN.flatMap(x => Object.entries(x.steps)).find(([k]) => k == n)[1]; return `<span class="k-${LEARN_KIND[st.kind][1]}">${n}</span>` }).join('')}
      <div class="lkey">${Object.values(LEARN_KIND).map(([t, c]) => `<span><i class="k-${c}"></i>${t}</span>`).join('')}</div></div>
  </section>

  ${LEARN.map((L, i) => { const ns = Object.keys(L.steps), cur = learnSel[i] ?? null, st = cur ? L.steps[cur] : null; return `
  <section class="lcard tone-line-${L.tone}" data-li="${i}">
    <div class="lc-h"><span class="lnum tone-${L.tone}">${i + 1}</span><div><h2>${esc(L.name)}</h2><p class="mute small">Câu ${ns[0]}–${ns[ns.length - 1]} trong đề · bấm lần lượt từng ô để xem lấy đáp án ở đâu</p></div></div>
    <div class="lrow"><span class="ltag">Đề hỏi</span><p class="len">${learnMark(L.en, false, i, solved)}</p></div>
    <div class="lrow"><span class="ltag">Nghĩa là</span><p class="lvi">${learnMark(L.vi, false, i, solved)}</p></div>
    <pre class="code lsql"><code>${learnMark(L.sql, true, i, solved)}</code></pre>
    <div class="lsteps">${ns.map(n => `<button type="button" class="lstep${cur == n ? ' on' : ''}${solved.has(+n) ? ' done' : ''}" data-ls="${i}:${n}"><b>${n}</b>${LEARN_KIND[L.steps[n].kind][0]}</button>`).join('')}</div>
    ${st ? `<div class="lexp"><div class="lx-h"><span class="kp2 k-${LEARN_KIND[st.kind][1]}">${LEARN_KIND[st.kind][0]}</span><b>Ô [${cur}]</b></div>
      <p><b>Tìm ở đâu:</b> ${st.how}</p><p class="lans">Đáp án: <code>${esc(st.ans)}</code></p><p class="lrule">${ic('target')}<span>${st.rule}</span></p>
      ${st.kind === 'map' ? `<div class="lsch-w"><span class="mute small">Sơ đồ bảng (chỗ tô màu là chỗ lấy đáp án)</span>${learnSchema()}</div>` : ''}
      <div class="row" style="margin-top:12px">${ns.indexOf(cur) < ns.length - 1 ? `<button class="btn pri sm" data-ls="${i}:${ns[ns.indexOf(cur) + 1]}">Ô tiếp theo [${ns[ns.indexOf(cur) + 1]}]${ic('right')}</button>` : i < 2 ? `<button class="btn pri sm" data-ls="${i + 1}:${Object.keys(LEARN[i + 1].steps)[0]}">Sang khuôn ${i + 2}${ic('right')}</button>` : `<a class="btn pri sm" href="#/dien-khuyet" data-go-real>Làm thử đề thật${ic('right')}</a>`}</div></div>` :
      `<button class="btn soft" data-ls="${i}:${ns[0]}">${ic('play')}Bắt đầu từ ô [${ns[0]}]</button>`}
  </section>` }).join('')}

  <section class="lcard"><div class="lc-h"><span class="lnum tone-amber">${ic('tr')}</span><div><h2>15 từ tiếng Anh là đủ</h2><p class="mute small">Đọc câu đề chỉ cần dò con số và các từ dưới đây</p></div></div>
    <div class="ldict"><div class="ld-h"><span>Đề viết</span><span>Nghĩa</span><span>Viết trong SQL</span></div>${LEARN_WORDS.map(([e, v, s]) => `<div><span>${esc(e)}</span><span>${esc(v)}</span><code>${esc(s)}</code></div>`).join('')}</div>
  </section>

  <section class="lcard"><div class="lc-h"><span class="lnum tone-pink">${ic('pen')}</span><div><h2>Điểm chung với tự luận câu 26b</h2><p class="mute small">Đề ghi "Questions 16 to 26": Phần 2 và câu 26 dùng chung một sơ đồ. Khuôn 1 chỉ cần sửa 3 chỗ là thành câu 26b.</p></div></div>
    <div class="cmp two"><div><b class="small">Khuôn 1 (câu 16–18)</b>${codeBlock('SELECT P.ProductID, P.ProductName, SUM(OI.Quantity) AS TotalQuantity\nFROM Products P JOIN OrderItems OI ON P.ProductID = OI.ProductID\nGROUP BY P.ProductID, P.ProductName\nHAVING SUM(OI.Quantity) > 100;')}</div>
      <div><b class="small">Câu 26b: top 3 sản phẩm bán nhiều nhất</b><pre class="code"><code>${hl('SELECT ')}<mark class="add">TOP 3</mark>${hl(' P.ProductID, P.ProductName, SUM(OI.Quantity) AS TotalQuantity\nFROM Products P JOIN OrderItems OI ON P.ProductID = OI.ProductID\nGROUP BY P.ProductID, P.ProductName\n')}<mark class="add">${hl('ORDER BY TotalQuantity DESC')}</mark>;</code></pre></div></div>
    <p class="small" style="margin-top:10px">Khác nhau: thêm <b>TOP 3</b> sau SELECT, bỏ dòng HAVING, thêm <b>ORDER BY … DESC</b> (xếp giảm dần để lấy cao nhất).</p>
  </section>

  <section class="lcard"><div class="lc-h"><span class="lnum tone-green">${ic('trophy')}</span><div><h2>Lộ trình để chắc 10/10</h2><p class="mute small">Xong 4 bước này là sẵn sàng cho Phần 2</p></div></div>
    <ol class="road">${road.map(([t, ok, s], k) => `<li class="${ok ? 'ok' : ''}"><span class="rn">${ok ? ic('check') : k + 1}</span><span class="rt"><b>${t}</b><small>${s}</small></span>${k === 1 ? `<a class="btn sm soft" href="#/dien-khuyet" data-go-real>Làm</a>` : k === 2 ? `<a class="btn sm soft" href="#/dien-khuyet" data-go="F2">Làm</a>` : k === 3 ? `<a class="btn sm soft" href="#/dien-khuyet" data-go="G">Làm</a>` : ''}</li>`).join('')}</ol>
  </section>`;
  app.querySelectorAll('[data-ls]').forEach(b => b.onclick = () => {
    const [i, n] = b.dataset.ls.split(':'); learnSel[i] = n; solved.add(+n); LS.set('lsolved', [...solved]);
    const y = app.querySelector(`[data-li="${i}"]`).getBoundingClientRect().top;
    route.keepScroll = true; const sy = scrollY; route(); const ny = app.querySelector(`[data-li="${i}"]`).getBoundingClientRect().top; window.scrollTo(0, sy + ny - y);
  });
  // tô sáng chỗ lấy đáp án của ô đang chọn
  LEARN.forEach((L, i) => { const st = learnSel[i] && L.steps[learnSel[i]]; if (st) app.querySelectorAll(`[data-li="${i}"] .ls`).forEach(m => m.classList.toggle('hot', st.src.includes(m.dataset.k))) });
  app.querySelectorAll('[data-go-real]').forEach(a => a.onclick = () => LS.set('fset', 'F1'));
  app.querySelectorAll('[data-go]').forEach(a => a.onclick = () => LS.set('fset', a.dataset.go));
}
