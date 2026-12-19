/* Tự sinh đề điền khuyết theo đúng khung đề thật: 3 câu lệnh (Dạng A, B, C), 10 ô đánh số [16]–[25].
   4 CSDL dùng chung một khung: Người (P) → Phiếu (H) → Chi tiết (D) → Món (I). */
(function () {
  const DB = {
    SALES: {P: {t: 'Customers', a: 'C', id: 'CustomerID', name: 'LastName', en: 'customers', vi: 'khách hàng'},
      H: {t: 'Orders', a: 'O', id: 'OrderID', date: 'OrderDate', date2: 'ShippedDate', en: 'orders', vi: 'đơn hàng', d2en: 'have not been shipped', d2vi: 'chưa được giao'},
      D: {t: 'OrderItems', a: 'OI', qty: 'Quantity', qen: 'quantity sold', qvi: 'số lượng bán'},
      I: {t: 'Products', a: 'P', id: 'ProductID', name: 'ProductName', en: 'products', vi: 'sản phẩm', year: 'ModelYear', yen: 'manufactured', yvi: 'sản xuất'}},
    LIBRARY: {P: {t: 'Readers', a: 'R', id: 'ReaderID', name: 'FullName', en: 'readers', vi: 'độc giả'},
      H: {t: 'Loans', a: 'L', id: 'LoanID', date: 'LoanDate', date2: 'ReturnDate', en: 'loans', vi: 'lượt mượn', d2en: 'have not been returned', d2vi: 'chưa trả sách'},
      D: {t: 'LoanDetails', a: 'LD'},
      I: {t: 'Books', a: 'B', id: 'BookID', name: 'Title', en: 'books', vi: 'sách', year: 'PublishYear', yen: 'published', yvi: 'xuất bản'}},
    GYM: {P: {t: 'Members', a: 'M', id: 'MemberID', name: 'FullName', en: 'members', vi: 'hội viên', date: 'JoinDate', den: 'joined', dvi: 'tham gia'},
      H: {t: 'Subscriptions', a: 'S', id: 'SubscriptionID', date: 'StartDate', date2: 'EndDate', en: 'subscriptions', vi: 'gói đăng ký', d2en: 'have no end date', d2vi: 'chưa có ngày kết thúc'},
      D: {t: 'SubscriptionDetails', a: 'SD', qty: 'Sessions', qen: 'number of sessions sold', qvi: 'số buổi đã bán'},
      I: {t: 'Classes', a: 'C', id: 'ClassID', name: 'ClassName', en: 'classes', vi: 'lớp'}},
    COFFEE: {P: {t: 'Customers', a: 'C', id: 'CustomerID', name: 'FullName', en: 'customers', vi: 'khách hàng'},
      H: {t: 'Orders', a: 'O', id: 'OrderID', date: 'OrderDate', date2: 'PickupDate', en: 'orders', vi: 'đơn hàng', d2en: 'have not been picked up', d2vi: 'chưa được lấy'},
      D: {t: 'OrderDetails', a: 'OD', qty: 'Quantity', qen: 'quantity sold', qvi: 'số lượng bán'},
      I: {t: 'Drinks', a: 'D', id: 'DrinkID', name: 'DrinkName', en: 'drinks', vi: 'đồ uống'}}
  };
  const join = (x, y, col) => [`${x}.${col} = ${y}.${col}`, `${y}.${col} = ${x}.${col}`];

  /* Mỗi mẫu trả về {en, vi, sql, blanks, hints, why}; ô viết {a},{b}... rồi đánh số lại theo thứ tự xuất hiện. */
  const A = [
    // tổng số lượng theo món
    (d, n, r) => d.D.qty && (({P, H, D, I}) => { const itemBlank = r() < .5; return {
      en: `The following SQL statement is used to list ${I.en} with a total ${D.qen} greater than ${n}.`,
      vi: `Câu lệnh sau liệt kê các ${I.vi} có tổng ${D.qvi} lớn hơn ${n}.`,
      sql: `SELECT ${I.a}.${I.id}, ${I.a}.${I.name}, SUM(${D.a}.${D.qty}) AS Total${D.qty}\nFROM ${itemBlank ? '{a}' : `${I.t} ${I.a}`} JOIN ${itemBlank ? `${D.t} ${D.a}` : '{a}'} ON {b}\nGROUP BY ${I.a}.${I.id}, ${I.a}.${I.name} HAVING {c};`,
      blanks: {a: [itemBlank ? `${I.t} ${I.a}` : `${D.t} ${D.a}`], b: join(I.a, D.a, I.id), c: [`SUM(${D.a}.${D.qty}) > ${n}`, `SUM(${D.qty}) > ${n}`]},
      hints: {a: itemBlank ? `Bảng có ${I.name}, kèm bí danh ${I.a}` : `Bảng chi tiết có ${D.qty}, kèm bí danh ${D.a}`, b: `Điều kiện nối: cột mã chung của ${I.a} và ${D.a}`, c: `Điều kiện trên nhóm: tổng ${D.qty} > ${n}`},
      why: `"total ${D.qen} greater than ${n}" là điều kiện trên TỔNG của từng ${I.vi} → HAVING SUM(...) > ${n}, không dùng WHERE.`} })(d),
    // số lần món xuất hiện
    (d, n, r) => (({H, D, I}) => { const itemBlank = r() < .5; return {
      en: `The following SQL statement is used to list ${I.en} that appear in more than ${n} ${H.en}.`,
      vi: `Câu lệnh sau liệt kê các ${I.vi} xuất hiện trong hơn ${n} ${H.vi}.`,
      sql: `SELECT ${I.a}.${I.id}, ${I.a}.${I.name}, COUNT(*) AS Times\nFROM ${itemBlank ? '{a}' : `${I.t} ${I.a}`} JOIN ${itemBlank ? `${D.t} ${D.a}` : '{a}'} ON {b}\nGROUP BY ${I.a}.${I.id}, ${I.a}.${I.name} HAVING {c};`,
      blanks: {a: [itemBlank ? `${I.t} ${I.a}` : `${D.t} ${D.a}`], b: join(I.a, D.a, I.id), c: [`COUNT(*) > ${n}`, `COUNT(${D.a}.${H.id}) > ${n}`, `COUNT(${H.id}) > ${n}`]},
      hints: {a: itemBlank ? `Bảng có ${I.name}, kèm bí danh ${I.a}` : `Bảng chi tiết nối ${H.en} với ${I.en}, bí danh ${D.a}`, b: `Điều kiện nối: cột mã chung của ${I.a} và ${D.a}`, c: `Điều kiện trên nhóm: số dòng > ${n}`},
      why: `"appear in more than ${n} ${H.en}" là đếm số lần của từng ${I.vi} → HAVING COUNT(*) > ${n}.`} })(d),
    // số phiếu theo người
    (d, n, r) => (({P, H}) => { const pBlank = r() < .5; return {
      en: `The following SQL statement is used to list ${P.en} who have more than ${n} ${H.en}.`,
      vi: `Câu lệnh sau liệt kê các ${P.vi} có hơn ${n} ${H.vi}.`,
      sql: `SELECT ${P.a}.${P.id}, ${P.a}.${P.name}, COUNT(${H.a}.${H.id}) AS Num${H.t}\nFROM ${pBlank ? '{a}' : `${P.t} ${P.a}`} JOIN ${pBlank ? `${H.t} ${H.a}` : '{a}'} ON {b}\nGROUP BY ${P.a}.${P.id}, ${P.a}.${P.name} HAVING {c};`,
      blanks: {a: [pBlank ? `${P.t} ${P.a}` : `${H.t} ${H.a}`], b: join(P.a, H.a, P.id), c: [`COUNT(${H.a}.${H.id}) > ${n}`, `COUNT(*) > ${n}`, `COUNT(${H.id}) > ${n}`]},
      hints: {a: pBlank ? `Bảng có ${P.name} của ${P.vi}, bí danh ${P.a}` : `Bảng ${H.vi}, bí danh ${H.a}`, b: `Điều kiện nối: cột mã chung của ${P.a} và ${H.a}`, c: `Điều kiện trên nhóm: số ${H.vi} > ${n}`},
      why: `"more than ${n} ${H.en}" là điều kiện trên SỐ ${H.vi} của từng ${P.vi} → HAVING COUNT(...) > ${n}.`} })(d)
  ];
  const UNIT = [['DAY', 'days', 'ngày', [7, 30, 60, 90]], ['MONTH', 'months', 'tháng', [3, 6, 12]], ['YEAR', 'years', 'năm', [1, 2, 3]]];
  const B = [
    (d, n) => d.I.year && (({I}) => ({
      en: `The following SQL statement is used to list all ${I.en} ${I.yen} more than ${n} years ago.`,
      vi: `Câu lệnh sau liệt kê các ${I.vi} ${I.yvi} cách đây hơn ${n} năm.`,
      sql: `SELECT ${I.id}, ${I.name}, ${I.year}\nFROM {a}\nWHERE {b} < YEAR(GETDATE()) - {c};`,
      blanks: {a: [I.t], b: [I.year], c: [String(n)]},
      hints: {a: `Bảng có cột ${I.year}`, b: `Cột năm ${I.yvi}`, c: 'Số năm đề cho'},
      why: `"${I.yen} more than ${n} years ago" → năm ${I.yvi} nhỏ hơn (năm nay − ${n}).`}))(d),
    (d, n, r) => (({P, H}) => { const [U, uen, uvi, ns] = UNIT[Math.floor(r() * 3)]; n = ns[Math.floor(r() * ns.length)]; return {
      en: `The following SQL statement is used to list all ${H.en} made more than ${n} ${uen} ago.`,
      vi: `Câu lệnh sau liệt kê các ${H.vi} lập cách đây hơn ${n} ${uvi}.`,
      sql: `SELECT ${H.id}, ${P.id}, ${H.date}\nFROM {a}\nWHERE {b} < DATEADD(${U}, -{c}, GETDATE());`,
      blanks: {a: [H.t], b: [H.date], c: [String(n)]},
      hints: {a: `Bảng có cột ${H.date}`, b: `Cột ngày lập ${H.vi}`, c: `Số ${uvi} đề cho`},
      why: `"more than ${n} ${uen} ago" → ngày nhỏ hơn (hôm nay lùi ${n} ${uvi}) = DATEADD(${U}, -${n}, GETDATE()).`} })(d),
    (d, n, r) => (({P, H}) => { n = [7, 14, 30][Math.floor(r() * 3)]; return {
      en: `The following SQL statement is used to list all ${H.en} made more than ${n} days ago that ${H.d2en}.`,
      vi: `Câu lệnh sau liệt kê các ${H.vi} lập cách đây hơn ${n} ngày mà ${H.d2vi}.`,
      sql: `SELECT ${H.id}, ${P.id}, ${H.date}\nFROM {a}\nWHERE ${H.date} < DATEADD(DAY, -{b}, GETDATE()) AND {c};`,
      blanks: {a: [H.t], b: [String(n)], c: [`${H.date2} IS NULL`]},
      hints: {a: `Bảng có cột ${H.date} và ${H.date2}`, b: 'Số ngày đề cho', c: `"${H.d2en}" → cột ${H.date2} chưa có giá trị`},
      why: `"${H.d2en}" nghĩa là cột ${H.date2} còn trống → ${H.date2} IS NULL (không viết = NULL).`} })(d),
    (d, n) => d.P.date && (({P}) => ({
      en: `The following SQL statement is used to list all ${P.en} who ${P.den} more than ${n} years ago.`,
      vi: `Câu lệnh sau liệt kê các ${P.vi} ${P.dvi} cách đây hơn ${n} năm.`,
      sql: `SELECT ${P.id}, ${P.name}, ${P.date}\nFROM {a}\nWHERE {b} < DATEADD(YEAR, -{c}, GETDATE());`,
      blanks: {a: [P.t], b: [P.date], c: [String(n)]},
      hints: {a: `Bảng có cột ${P.date}`, b: `Cột ngày ${P.dvi}`, c: 'Số năm đề cho'},
      why: `"${P.den} more than ${n} years ago" → ngày ${P.dvi} nhỏ hơn DATEADD(YEAR, -${n}, GETDATE()).`}))(d)
  ];
  const C = [
    (d, n, r) => (({P, H}) => cnt(r, `${P.en} who have more than ${n} ${H.en}`, `${P.vi} có hơn ${n} ${H.vi}`, P.t, P.id, H.t,
      [`COUNT(${H.id}) > ${n}`, `COUNT(*) > ${n}`], `số ${H.vi} của mỗi ${P.vi} > ${n}`, `Bảng chứa các ${H.vi}`, `mỗi ${P.vi} có hơn ${n} ${H.vi}`))(d),
    (d, n, r) => (({H, D, I}) => cnt(r, `${I.en} that appear in more than ${n} ${H.en}`, `${I.vi} xuất hiện trong hơn ${n} ${H.vi}`, I.t, I.id, D.t,
      [`COUNT(*) > ${n}`, `COUNT(${H.id}) > ${n}`], `số lần mỗi ${I.vi} xuất hiện > ${n}`, `Bảng chi tiết có cột ${I.id}`, `mỗi ${I.vi} xuất hiện hơn ${n} lần`))(d),
    (d, n, r) => d.D.qty && (({D, I}) => cnt(r, `${I.en} with a total ${D.qen} greater than ${n}`, `${I.vi} có tổng ${D.qvi} lớn hơn ${n}`, I.t, I.id, D.t,
      [`SUM(${D.qty}) > ${n}`], `tổng ${D.qty} của mỗi ${I.vi} > ${n}`, `Bảng chi tiết có cột ${D.qty}`, `mỗi ${I.vi} có tổng ${D.qty} > ${n}`))(d)
  ];
  function cnt(r, en, vi, outT, key, fromT, cond, condHint, fromHint, rowMeaning) {
    const gbBlank = r() < .4;  // đôi khi ô là GROUP BY thay vì HAVING
    return {
      en: `The following SQL statement is used to count the number of ${en}.`, vi: `Câu lệnh sau đếm số ${vi}.`,
      sql: `SELECT {a} AS NumberOf${outT}\nFROM ( SELECT ${key} FROM {b} ${gbBlank ? `{c} ${key} HAVING` : `GROUP BY ${key}\n       {c}`} {d} ) AS T;`,
      blanks: {a: ['COUNT(*)', `COUNT(${key})`], b: [fromT], c: [gbBlank ? 'GROUP BY' : 'HAVING'], d: cond},
      hints: {a: 'Hàm đếm số dòng của T', b: fromHint, c: gbBlank ? 'Từ khóa gom nhóm' : 'Từ khóa lọc nhóm (đi sau GROUP BY)', d: `Điều kiện: ${condHint}`},
      why: `Bảng con T: ${rowMeaning} là 1 dòng. Câu ngoài chỉ việc đếm số dòng của T bằng COUNT(*).`};
  }

  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  // Sinh 1 câu: thử các mẫu theo thứ tự ngẫu nhiên tới khi gặp mẫu hợp với CSDL
  function one(r, list, d, nums) { const order = list.map((f, i) => [r(), f]).sort((x, y) => x[0] - y[0]); for (const [, f] of order) { const it = f(d, pick(r, nums), r); if (it) return it } }
  function renumber(it, start, type) {
    const map = {}; let k = start;
    const sql = it.sql.replace(/\{(\w)\}/g, (_, s) => { map[s] = k; return `[${k++}]` });
    const re = o => Object.fromEntries(Object.entries(o).map(([s, v]) => [map[s], v]));
    return {...it, sql, blanks: re(it.blanks), hints: re(it.hints), type, n: k};
  }
  window.GEN_DBS = Object.keys(DB);
  window.genFill = function (seed, dbKey) {
    const r = rng(seed), db = dbKey || pick(r, Object.keys(DB)), d = DB[db];
    const a = renumber(one(r, A, d, [5, 10, 20, 50, 100]), 16, 0), b = renumber(one(r, B, d, [2, 3, 5, 10]), a.n, 1), c = renumber(one(r, C, d, [1, 2, 3, 5, 10]), b.n, 2);
    return {id: 'G', gen: true, seed, db, title: 'Đề tự sinh', items: [a, b, c].map(({n, ...x}) => x)};
  };
})();
