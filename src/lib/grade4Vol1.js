// Kho sinh bài tập động phân hóa 3 mục tiêu (Khám phá · Hoạt động · Luyện tập)
// chuẩn SGK Toán 4 – Kết nối tri thức với cuộc sống (Tập 1: Chủ đề 1–7, Bài 1–37).
import { makeRng } from './rng'
import { uid } from './id'
import { fmtVN, readNumberVi, toRomanCentury } from './math'

const mk = (type, prompt, extra = {}) => ({ id: uid(), type, prompt, icon: null, style: {}, ...extra })
const eq = (left, ans, unit = '') => ({ k: 'eq', left, ans: String(ans), unit })
const eq2 = (pre, post, ans) => ({ k: 'eq2', pre, post, ans: String(ans) })
const cells = (vals, blanks, line = false) => ({
  k: 'cells',
  line,
  cells: vals.map((v, i) => (blanks.includes(i) ? { a: String(v) } : { t: String(v) })),
})

function shuffleMcq(rng, prompt, question, correctText, wrongTexts, shape) {
  const uniqWrongs = []
  for (const w of wrongTexts) {
    const s = String(w)
    if (s !== String(correctText) && !uniqWrongs.includes(s)) uniqWrongs.push(s)
  }
  const pool = [{ text: String(correctText), ok: true }, ...uniqWrongs.slice(0, 3).map((t) => ({ text: t, ok: false }))]
  const shuffled = rng.shuffle(pool)
  const keys = ['A', 'B', 'C', 'D']
  return mk('mcq', prompt || 'Khoanh tròn vào chữ đặt trước đáp án đúng:', {
    shape: shape || rng.pick(['cloud', 'star', 'leaf']),
    question,
    options: shuffled.map((o, i) => ({ key: keys[i], text: o.text })),
    correct: shuffled.findIndex((o) => o.ok),
  })
}

function makeMatch(rng, prompt, pairs, leftIcons = ['star', 'flower', 'bee', 'apple'], rightIcons = ['sun', 'leaf', 'carrot', 'fish']) {
  const order = rng.shuffle(pairs.map((_, i) => i))
  const left = pairs.map((p, i) => ({ icon: leftIcons[i % leftIcons.length], label: String(p[0]) }))
  const right = order.map((idx, i) => ({ icon: rightIcons[i % rightIcons.length], label: String(pairs[idx][1]) }))
  const map = pairs.map((_, i) => order.indexOf(i))
  return mk('match', prompt, { left, right, map, useMap: true })
}

function word1Step(prompt, text, sum, s1, c1, finalAnswer, extra = {}) {
  return mk('word', prompt || 'Giải bài toán sau:', {
    steps: 1,
    lines: 4,
    text,
    sum,
    solutionStatement: s1,
    calculation: c1,
    finalAnswer,
    ...extra,
  })
}

function word2Step(prompt, text, sum, s1, c1, s2, c2, finalAnswer, extra = {}) {
  return mk('word', prompt || 'Giải bài toán sau:', {
    steps: 2,
    lines: 6,
    text,
    sum,
    solutionStatement: s1,
    calculation: c1,
    solutionStatement2: s2,
    calculation2: c2,
    finalAnswer,
    ...extra,
  })
}

function word3Step(prompt, text, sum, s1, c1, s2, c2, s3, c3, finalAnswer, extra = {}) {
  return mk('word', prompt || 'Giải bài toán có ba bước tính:', {
    steps: 3,
    lines: 8,
    text,
    sum,
    solutionStatement: s1,
    calculation: c1,
    solutionStatement2: s2,
    calculation2: c2,
    solutionStatement3: s3,
    calculation3: c3,
    finalAnswer,
    ...extra,
  })
}

function makeWordSumDiff(rng, hiddenMode = false) {
  if (hiddenMode) {
    const halfPeri = rng.int(42, 88)
    const diff = rng.int(4, 16) * 2
    const safeHalf = halfPeri % 2 === diff % 2 ? halfPeri : halfPeri + 1
    const peri = safeHalf * 2
    const len = (safeHalf + diff) / 2
    const wid = safeHalf - len
    const area = len * wid
    return word3Step(
      'Giải bài toán vận dụng (Tổng – Hiệu ẩn qua chu vi hình chữ nhật):',
      `Một mảnh vườn hình chữ nhật có chu vi là ${peri} m. Chiều dài hơn chiều rộng ${diff} m. Tính diện tích mảnh vườn hình chữ nhật đó.`,
      [`Chu vi: ${peri} m`, `Dài hơn rộng: ${diff} m`, 'Diện tích: ? m²'],
      'Nửa chu vi (tổng chiều dài và chiều rộng) mảnh vườn là:',
      `${peri} : 2 = ${safeHalf} (m)`,
      'Chiều dài mảnh vườn là:',
      `(${safeHalf} + ${diff}) : 2 = ${len} (m)`,
      `Chiều rộng là ${safeHalf} − ${len} = ${wid} (m). Diện tích mảnh vườn là:`,
      `${len} × ${wid} = ${fmtVN(area)} (m²)`,
      `Đáp số: ${fmtVN(area)} m².`,
      { showDiagram: true, diagram: { mode: 'sumdiff', label1: 'Chiều dài', label2: 'Chiều rộng', val1: String(safeHalf), val2: String(diff), unit: 'm', showTotal: true } },
    )
  }

  const small = rng.int(18, 85)
  const diff = rng.int(6, 36) * 2
  const big = small + diff
  const sum = small + big
  const contexts = [
    ['Lớp 4A và lớp 4B quyên góp được tất cả', 'quyển vở', 'Lớp 4A quyên góp nhiều hơn lớp 4B là', 'Lớp 4A', 'Lớp 4B', 'quyển'],
    ['Hai thửa ruộng thu hoạch được tất cả', 'kg thóc', 'Thửa ruộng thứ nhất thu hoạch nhiều hơn thửa ruộng thứ hai là', 'Thửa 1', 'Thửa 2', 'kg'],
    ['Hai tổ trồng được tất cả', 'cây xanh', 'Tổ 1 trồng được nhiều hơn Tổ 2 là', 'Tổ 1', 'Tổ 2', 'cây'],
  ]
  const [c0, uFull, c1, l1, l2, uShort] = rng.pick(contexts)
  return word2Step(
    'Giải bài toán tìm hai số biết tổng và hiệu:',
    `${c0} ${sum} ${uFull}. ${c1} ${diff} ${uFull}. Hỏi mỗi phần có bao nhiêu ${uFull}?`,
    [`Tổng: ${sum} ${uShort}`, `Hiệu: ${diff} ${uShort}`, `${l1}: ? ${uShort} · ${l2}: ? ${uShort}`],
    `Số ${uFull} của ${l1} là:`,
    `(${sum} + ${diff}) : 2 = ${big} (${uShort})`,
    `Số ${uFull} của ${l2} là:`,
    `${sum} − ${big} = ${small} (${uShort})`,
    `Đáp số: ${l1}: ${big} ${uShort}; ${l2}: ${small} ${uShort}.`,
    { showDiagram: true, diagram: { mode: 'sumdiff', label1: l1, label2: l2, val1: String(sum), val2: String(diff), unit: uShort, showTotal: true } },
  )
}

function makeWord3Step(rng, variant = 'retail') {
  if (variant === 'school') {
    const qty1 = rng.int(4, 9), p1 = rng.int(8, 16) * 1000
    const qty2 = rng.int(3, 7), p2 = rng.int(5, 12) * 1000
    const s1 = qty1 * p1, s2 = qty2 * p2, tot = s1 + s2
    return word3Step(
      'Giải bài toán vận dụng thực tế (3 bước tính):',
      `Mẹ mua ${qty1} quyển vở giá ${fmtVN(p1)} đồng một quyển và ${qty2} chiếc bút giá ${fmtVN(p2)} đồng một chiếc. Hỏi mẹ mua hết tất cả bao nhiêu tiền?`,
      [`${qty1} quyển vở: ${fmtVN(p1)} đ/quyển`, `${qty2} chiếc bút: ${fmtVN(p2)} đ/chiếc`, 'Tổng số tiền: ? đồng'],
      `Số tiền mẹ mua ${qty1} quyển vở là:`,
      `${fmtVN(p1)} × ${qty1} = ${fmtVN(s1)} (đồng)`,
      `Số tiền mẹ mua ${qty2} chiếc bút là:`,
      `${fmtVN(p2)} × ${qty2} = ${fmtVN(s2)} (đồng)`,
      'Tổng số tiền mẹ phải trả là:',
      `${fmtVN(s1)} + ${fmtVN(s2)} = ${fmtVN(tot)} (đồng)`,
      `Đáp số: ${fmtVN(tot)} đồng.`,
    )
  }
  const n1 = rng.int(14, 34)
  const k = rng.int(2, 4)
  const n2 = n1 * k
  const extra = rng.int(8, 24)
  const n3 = n2 + extra
  const total = n1 + n2 + n3
  return word3Step(
    'Giải bài toán có ba bước tính:',
    `Ngày thứ nhất cửa hàng bán được ${n1} kg gạo. Ngày thứ hai bán được gấp ${k} lần ngày thứ nhất. Ngày thứ ba bán được nhiều hơn ngày thứ hai ${extra} kg gạo. Hỏi cả ba ngày cửa hàng bán được tất cả bao nhiêu ki-lô-gam gạo?`,
    [`Ngày 1: ${n1} kg`, `Ngày 2: gấp ${k} lần ngày 1`, `Ngày 3: nhiều hơn ngày 2 là ${extra} kg`, 'Cả 3 ngày: ? kg'],
    'Số ki-lô-gam gạo ngày thứ hai bán được là:',
    `${n1} × ${k} = ${n2} (kg)`,
    'Số ki-lô-gam gạo ngày thứ ba bán được là:',
    `${n2} + ${extra} = ${n3} (kg)`,
    'Số ki-lô-gam gạo cả ba ngày bán được là:',
    `${n1} + ${n2} + ${n3} = ${total} (kg)`,
    `Đáp số: ${total} kg gạo.`,
  )
}

export function generateGrade4Vol1(kind, goal = 'lt', seed = 7) {
  const rng = makeRng(seed)

  // =========================================================================
  // CHỦ ĐỀ 1: ÔN TẬP VÀ BỔ SUNG (BÀI 1–6)
  // =========================================================================
  if (kind === 'g4_rev_num100k') {
    const n1 = rng.int(12, 85) * 1000 + rng.int(105, 985)
    const n2 = rng.int(21, 94) * 1000 + rng.int(15, 945)
    const n3 = rng.int(3, 8) * 10000 + rng.int(2, 9) * 100 + rng.int(1, 9)
    const base = rng.int(20, 70) * 1000
    const d1 = Math.floor(n1 / 10000), d2 = Math.floor((n1 % 10000) / 1000), d3 = Math.floor((n1 % 1000) / 100), d4 = Math.floor((n1 % 100) / 10), d5 = n1 % 10

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Quan sát mẫu phân tích số có năm chữ số:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: `Cấu tạo thập phân của số ${fmtVN(n1)}`,
          steps: [
            `Số ${fmtVN(n1)} gồm: ${d1} chục nghìn, ${d2} nghìn, ${d3} trăm, ${d4} chục và ${d5} đơn vị.`,
            `Viết thành tổng: ${fmtVN(n1)} = ${fmtVN(d1 * 10000)} + ${fmtVN(d2 * 1000)} + ${d3 * 100} + ${d4 * 10} + ${d5}.`,
            `Đọc số: ${readNumberVi(n1)}.`,
          ],
          formula: 'Khi đọc số có năm chữ số, ta đọc lần lượt từ hàng cao nhất (chục nghìn) đến hàng thấp nhất (đơn vị).',
          blanks: [
            { pre: `Chữ số ${d2} trong số ${fmtVN(n1)} thuộc hàng nghìn và có giá trị là:`, post: '', ans: fmtVN(d2 * 1000) },
          ],
        }),
        mk('placevalue', 'Hoàn thành bảng cấu tạo số (trong phạm vi 100 000):', {
          rows: [
            { num: String(n1), hide: 'read', read: readNumberVi(n1) },
            { num: String(n2), hide: 'num', read: readNumberVi(n2) },
            { num: String(n3), hide: 'digits', read: readNumberVi(n3) },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: `Số ${fmtVN(n1)} có chữ số hàng chục nghìn là ${d1}.`, v: true },
            { text: `Số liền sau của số 99 999 là 100 000.`, v: true },
            { text: `Số ${fmtVN(n3)} có chữ số hàng nghìn là ${Math.floor((n3 % 10000) / 1000) + 1}.`, v: false },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      const m1 = rng.int(12, 45) * 1000, m2 = rng.int(20, 48) * 1000
      const r1 = rng.int(32, 86) * 1000 + rng.int(150, 890)
      const r2 = rng.int(14, 65) * 1000 + rng.int(100, 750)
      return [
        mk('fill', 'Tính nhẩm nhanh các số tròn nghìn, tròn chục nghìn:', {
          items: [
            eq(`${fmtVN(m1)} + ${fmtVN(m2)}`, fmtVN(m1 + m2)),
            eq(`${fmtVN(m1 + m2)} − ${fmtVN(m1)}`, fmtVN(m2)),
            eq(`${fmtVN(rng.int(11, 24) * 1000)} × 3`, ''),
            eq(`${fmtVN(rng.int(12, 32) * 2000)} : 2`, ''),
          ].map((it) => {
            if (it.ans) return it
            const nums = it.left.replace(/\s+/g, '').match(/\d+/g).map(Number)
            const res = it.left.includes('×') ? nums[0] * nums[1] : nums[0] / nums[1]
            return { ...it, ans: fmtVN(res) }
          }),
        }),
        mk('fill', 'Điền số thích hợp vào tia số (tăng đều 1 000 đơn vị):', {
          items: [
            cells([fmtVN(base), fmtVN(base + 1000), fmtVN(base + 2000), fmtVN(base + 3000), fmtVN(base + 4000)], [2, 4], true),
          ],
        }),
        mk('roundmachine', 'Thực hành làm tròn số đến hàng nghìn, hàng chục nghìn:', {
          items: [
            { input: r1, unit: 1000, label: 'Làm tròn hàng nghìn' },
            { input: r2, unit: 10000, label: 'Làm tròn chục nghìn' },
          ],
        }),
        word1Step(
          'Giải bài toán cơ bản về số đến 100 000:',
          `Thư viện trường có ${fmtVN(m1)} quyển sách giáo khoa và ${fmtVN(m2)} quyển truyện thiếu nhi. Hỏi thư viện trường có tất cả bao nhiêu quyển sách và truyện?`,
          [`Sách GK: ${fmtVN(m1)} quyển`, `Truyện: ${fmtVN(m2)} quyển`, 'Tất cả: ? quyển'],
          'Tổng số quyển sách và truyện của thư viện là:',
          `${fmtVN(m1)} + ${fmtVN(m2)} = ${fmtVN(m1 + m2)} (quyển)`,
          `Đáp số: ${fmtVN(m1 + m2)} quyển.`,
        ),
      ]
    }

    // lt
    const cA = rng.int(35000, 75000), cB = rng.int(35000, 75000)
    const digs = rng.shuffle([2, 4, 7, 8, 9])
    const max5 = Number([...digs].sort((x, y) => y - x).join(''))
    const min5 = Number([...digs].sort((x, y) => x - y).join(''))
    return [
      mk('compare', 'So sánh các số và biểu thức (điền >, <, =):', {
        items: [
          { l: fmtVN(cA), r: fmtVN(cB) },
          { l: fmtVN(n3), r: `${Math.floor(n3 / 1000) * 1000} + ${n3 % 1000}` },
          { l: `${fmtVN(base + 5000)}`, r: `${fmtVN(base)} + 4 900` },
          { l: '99 999', r: '100 000 − 1' },
        ],
      }),
      makeMatch(rng, 'Nối cách viết tổng với số tương ứng:', [
        [`${d1 * 10000} + ${d2 * 1000} + ${d3 * 100} + ${d5}`, fmtVN(d1 * 10000 + d2 * 1000 + d3 * 100 + d5)],
        [`${Math.floor(n2 / 10000) * 10000} + ${n2 % 10000}`, fmtVN(n2)],
        [`${Math.floor(n3 / 1000) * 1000} + ${n3 % 1000}`, fmtVN(n3)],
      ]),
      mk('g4_invoice', 'Vận dụng thực tế — Hoàn thành hóa đơn mua sắm đồ dùng học tập:', {
        paid: 100000,
        items: [
          { name: 'Bộ sách Toán 4 KNTT', qty: 2, price: 18000 },
          { name: 'Hộp bút sáp màu', qty: 1, price: 24000 },
          { name: 'Thước đo góc & Ê ke', qty: 2, price: 12000 },
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Lập số từ 5 thẻ chữ số):', {
        question: `Từ 5 thẻ chữ số ${digs.join(', ')}, hãy lập số lớn nhất có 5 chữ số khác nhau và số bé nhất có 5 chữ số khác nhau. Tính hiệu của hai số đó.`,
        answer: `Số lớn nhất: ${fmtVN(max5)}; Số bé nhất: ${fmtVN(min5)}; Hiệu: ${fmtVN(max5 - min5)}.`,
      }),
    ]
  }

  if (kind === 'g4_rev_ops100k') {
    const a1 = rng.int(15240, 44800), b1 = rng.int(12350, 42100)
    const a2 = rng.int(54200, 92800), b2 = rng.int(16400, 46300)
    const m1 = rng.int(1240, 6450), k1 = rng.int(3, 7)
    const q1 = rng.int(1200, 5200), d1 = q1 * 4
    const remDiv = rng.int(1100, 4200) * 6 + rng.int(1, 5)

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Ôn lại quy tắc đặt tính và thứ tự thực hiện phép tính:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: `Mẫu cộng & tính biểu thức trong phạm vi 100 000`,
          steps: [
            `Đặt tính cộng/trừ: viết các chữ số cùng hàng thẳng cột nhau, tính từ phải sang trái (chú ý nhớ/mượn).`,
            `Thứ tự tính biểu thức: Trong ngoặc (…) trước → Nhân, chia trước → Cộng, trừ sau.`,
            `Ví dụ: 12 000 + 3 500 × 2 = 12 000 + 7 000 = 19 000.`,
          ],
          formula: 'Trong phép chia có dư, số dư luôn bé hơn số chia.',
          blanks: [
            { pre: 'Tính theo mẫu: (4 000 + 2 000) × 3 =', post: '', ans: '18 000' },
          ],
        }),
        mk('fill', 'Điền số thích hợp vào ô trống (quan hệ phép tính):', {
          items: [
            eq2(`${fmtVN(a1)} + `, ` = ${fmtVN(a1 + 3000)}`, '3 000'),
            eq2(`48 000 − `, ' = 25 000', '23 000'),
            eq2(`${fmtVN(m1)} × 1 = `, '', fmtVN(m1)),
            eq2('0 : 9 850 = ', '', '0'),
          ],
        }),
        mk('truefalse', 'Kiểm tra nhanh quy tắc — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: 'Khi tính 25 000 + 1 500 × 4, ta thực hiện phép nhân 1 500 × 4 trước.', v: true },
            { text: 'Trong phép chia cho 6, số dư lớn nhất có thể là 6.', v: false },
            { text: 'Khi đặt tính trừ, ta trừ từ hàng đơn vị sang trái.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('vertical', 'Đặt tính rồi tính (cộng, trừ, nhân):', {
          items: [
            { a: String(a1), b: String(b1), op: '+' },
            { a: String(a2), b: String(b2), op: '−' },
            { a: String(m1), b: String(k1), op: '×' },
          ],
        }),
        mk('longdiv', 'Đặt tính rồi tính (phép chia hết và chia có dư):', {
          items: [
            { dividend: String(d1), divisor: '4' },
            { dividend: String(remDiv), divisor: '6' },
            { dividend: String(rng.int(2100, 8200) * 5), divisor: '5' },
          ],
        }),
        word2Step(
          'Giải bài toán 2 bước tính cơ bản:',
          `Kho thứ nhất chứa ${fmtVN(m1)} kg gạo. Kho thứ hai chứa gấp ${k1} lần kho thứ nhất. Hỏi cả hai kho chứa tất cả bao nhiêu ki-lô-gam gạo?`,
          [`Kho 1: ${fmtVN(m1)} kg`, `Kho 2: gấp ${k1} lần kho 1`, 'Cả 2 kho: ? kg'],
          'Số ki-lô-gam gạo kho thứ hai chứa là:',
          `${fmtVN(m1)} × ${k1} = ${fmtVN(m1 * k1)} (kg)`,
          'Số ki-lô-gam gạo cả hai kho chứa là:',
          `${fmtVN(m1)} + ${fmtVN(m1 * k1)} = ${fmtVN(m1 + m1 * k1)} (kg)`,
          `Đáp số: ${fmtVN(m1 + m1 * k1)} kg gạo.`,
        ),
      ]
    }

    // lt
    const stStart = rng.int(12, 28) * 100
    const exprA = rng.int(1400, 3200), exprB = rng.int(300, 650), exprC = rng.int(3, 6)
    const sA = rng.int(1450, 2950), sB = rng.int(1280, 2650)
    return [
      mk('expr', 'Tính giá trị các biểu thức phức hợp:', {
        items: [
          { label: 'a)', expr: `${exprA} + ${exprB} × ${exprC}` },
          { label: 'b)', expr: `(8 400 − 2 400) : 5 + 1 250` },
          { label: 'c)', expr: `45 000 − 1 250 × 4` },
          { label: 'd)', expr: `(12 500 + 7 500) : 4` },
        ],
      }),
      mk('chain', 'Hoàn thành chuỗi phép tính nhiều chặng:', {
        chainStyle: 'train',
        start: String(stStart),
        steps: [{ op: '× 4' }, { op: '+ 2 400' }, { op: ': 2' }],
      }),
      mk('spotfix', 'Phát hiện và sửa lỗi sai giúp Rô-bốt:', {
        items: [
          { a: String(sA), b: String(sB), op: '+', shown: String(sA + sB - 100), misaligned: false },
          { a: String(sA + 2500), b: String(sB), op: '−', shown: String(sA + 2500 - sB), misaligned: false },
          { a: String(sA + 400), b: '350', op: '+', shown: String(sA + 400 + 3500), misaligned: true },
        ],
      }),
      mk('g4_crossword', 'Trò chơi giải ô chữ — Tìm tên thành phố di sản:', {
        items: [
          { letter: 'H', expr: '1 200 × 3', ans: '3 600' },
          { letter: 'Ộ', expr: '8 400 : 4', ans: '2 100' },
          { letter: 'I', expr: '5 000 − 1 800', ans: '3 200' },
          { letter: 'A', expr: '2 500 × 2', ans: '5 000' },
          { letter: 'N', expr: '9 000 : 3', ans: '3 000' },
        ],
      }),
    ]
  }

  if (kind === 'g4_even_odd') {
    const e1 = rng.int(12, 48) * 2, o1 = rng.int(12, 48) * 2 + 1
    const sampleNums = [rng.int(10, 49) * 2, rng.int(10, 49) * 2 + 1, rng.int(100, 499) * 2, rng.int(100, 499) * 2 + 1]
    const mixNums = [sampleNums[0], sampleNums[1], sampleNums[2], sampleNums[3], rng.int(50, 99) * 2]
    const evenCount = mixNums.filter((x) => x % 2 === 0).length

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Dấu hiệu nhận biết số chẵn và số lẻ:', {
          badge: 'KHÁM PHÁ',
          exampleTitle: 'Quan sát chữ số tận cùng của số chẵn và số lẻ',
          steps: [
            'Các số chia hết cho 2 là số chẵn (có chữ số tận cùng là 0, 2, 4, 6 hoặc 8). Ví dụ: 12; 240; 3 568.',
            'Các số không chia hết cho 2 là số lẻ (có chữ số tận cùng là 1, 3, 5, 7 hoặc 9). Ví dụ: 15; 407; 8 921.',
            'Hai số chẵn liên tiếp (hoặc hai số lẻ liên tiếp) hơn kém nhau đúng 2 đơn vị.',
          ],
          formula: 'Số chẵn tận cùng: 0, 2, 4, 6, 8  |  Số lẻ tận cùng: 1, 3, 5, 7, 9',
          blanks: [
            { pre: `Trong dãy ${sampleNums.join('; ')}, các số chẵn là:`, post: '', ans: `${sampleNums[0]}; ${sampleNums[2]}` },
          ],
        }),
        mk('fill', 'Điền tiếp số chẵn, số lẻ liên tiếp trên tia số:', {
          items: [
            cells([e1, e1 + 2, e1 + 4, e1 + 6, e1 + 8], [2, 3, 4], true),
            cells([o1, o1 + 2, o1 + 4, o1 + 6, o1 + 8], [1, 3, 4], true),
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: `Số ${sampleNums[0]} là số chẵn vì có chữ số tận cùng là ${sampleNums[0] % 10}.`, v: true },
            { text: `Số ${sampleNums[3]} là số chẵn.`, v: false },
            { text: 'Tổng của hai số chẵn bất kì luôn là một số chẵn.', v: true },
            { text: 'Hai số lẻ liên tiếp hơn kém nhau 1 đơn vị.', v: false },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      const houseStart = rng.int(10, 35) * 2
      const evenA = rng.int(120, 480) * 2
      const oddB = rng.int(120, 480) * 2 + 1
      return [
        mk('fill', 'Viết số chẵn hoặc số lẻ thích hợp vào ô trống:', {
          items: [
            eq2(`Số chẵn liền sau số ${evenA} là:`, '', evenA + 2),
            eq2(`Số lẻ liền trước số ${oddB} là:`, '', oddB - 2),
            eq2('Số chẵn lớn nhất có 4 chữ số là:', '', '9 998'),
            eq2('Số lẻ bé nhất có 4 chữ số là:', '', '1 001'),
          ],
        }),
        shuffleMcq(
          rng,
          'Thực hành phân loại nhanh:',
          `Trong 5 số: ${mixNums.join('; ')}, có bao nhiêu số chẵn?`,
          `${evenCount} số chẵn`,
          [`${evenCount - 1} số chẵn`, `${evenCount + 1} số chẵn`, '5 số chẵn'],
        ),
        word2Step(
          'Bài toán thực tế về số nhà chẵn – lẻ:',
          `Trên một dãy phố, bên trái đánh số nhà bằng các số chẵn liên tiếp bắt đầu từ số ${houseStart}. Em hãy cho biết ngôi nhà thứ 5 mang số mấy và tính tổng số nhà của ngôi nhà đầu tiên với ngôi nhà thứ 5.`,
          [`Nhà 1: số ${houseStart}`, 'Quy luật: mỗi nhà tăng 2', 'Nhà 5: ? · Tổng: ?'],
          'Số nhà của ngôi nhà thứ 5 trên dãy phố là:',
          `${houseStart} + 2 × 4 = ${houseStart + 8}`,
          'Tổng số nhà của ngôi nhà thứ nhất và thứ năm là:',
          `${houseStart} + ${houseStart + 8} = ${houseStart * 2 + 8}`,
          `Đáp số: Số ${houseStart + 8}; tổng bằng ${houseStart * 2 + 8}.`,
        ),
      ]
    }

    // lt
    const evenBig = rng.int(12, 36) * 2
    const consecSum = evenBig + (evenBig + 2)
    return [
      mk('g4_maze4', 'Trò chơi Mê cung Số Chẵn — Tô đường đi qua các ô chứa SỐ CHẴN từ Ô 1 về đích:', {
        cols: 4,
        cells: [
          { text: '248', ok: true }, { text: '1 356', ok: true }, { text: '741', ok: false }, { text: '905', ok: false },
          { text: '519', ok: false }, { text: '4 020', ok: true }, { text: '8 642', ok: true }, { text: '317', ok: false },
          { text: '603', ok: false }, { text: '2 111', ok: false }, { text: '5 784', ok: true }, { text: '6 990', ok: true },
        ],
      }),
      mk('compare', 'So sánh tổng, hiệu của số chẵn và số lẻ (điền >, <, =):', {
        items: [
          { l: `${e1} + ${e1 + 2}`, r: `${e1 + 1} × 2` },
          { l: `${o1} + ${o1 + 4}`, r: `${o1 + 2} × 2` },
          { l: '9 998 − 1 000', r: '8 999' },
          { l: '1 001 + 999', r: '2 000' },
        ],
      }),
      word2Step(
        'Bài toán nâng cao — Tìm hai số chẵn liên tiếp biết tổng:',
        `Tổng của hai số chẵn liên tiếp là ${consecSum}. Biết hiệu của hai số chẵn liên tiếp luôn bằng 2, hãy tìm hai số chẵn đó.`,
        [`Tổng: ${consecSum}`, 'Hiệu hai số chẵn liên tiếp: 2', 'Hai số chẵn: ?'],
        'Số chẵn bé hơn là:',
        `(${consecSum} − 2) : 2 = ${evenBig}`,
        'Số chẵn lớn hơn là:',
        `${evenBig} + 2 = ${evenBig + 2}`,
        `Đáp số: ${evenBig} và ${evenBig + 2}.`,
      ),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tư duy chẵn – lẻ):', {
        question: 'Không cần tính kết quả cụ thể, em hãy cho biết tổng 1 235 + 4 679 + 2 468 là số chẵn hay số lẻ? Giải thích ngắn gọn.',
        answer: 'Là số chẵn (vì lẻ + lẻ = chẵn; chẵn + chẵn = chẵn).',
      }),
    ]
  }

  if (kind === 'g4_letter_expr') {
    const a = rng.int(12, 36), b = rng.int(10, 28), c = rng.int(3, 7)
    const m = rng.int(18, 52), n = rng.int(8, 24)
    const wWid = Math.max(8, a - rng.int(4, 10))
    const pRect = (a + wWid) * 2
    const sRect = a * wWid

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Biểu thức chứa chữ và cách tính giá trị:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: `Tính giá trị biểu thức a + b × 2 với a = ${a}, b = ${b}`,
          steps: [
            `Bước 1 (Thay chữ bằng số): Với a = ${a}, b = ${b} thì a + b × 2 = ${a} + ${b} × 2.`,
            `Bước 2 (Tính đúng thứ tự): Thực hiện phép nhân trước: ${a} + ${b * 2} = ${a + b * 2}.`,
            `Mỗi lần thay chữ bằng một số, ta tính được một giá trị của biểu thức.`,
          ],
          formula: 'Chu vi hình chữ nhật: P = (a + b) × 2  |  Diện tích hình chữ nhật: S = a × b',
          blanks: [
            { pre: `Với a = ${a}, b = ${b} thì a + b =`, post: '', ans: String(a + b) },
            { pre: `Với c = ${c} thì c × 10 =`, post: '', ans: String(c * 10) },
          ],
        }),
        mk('statstable', 'Hoàn thành bảng tính giá trị biểu thức chứa 1 chữ:', {
          headers: ['a', String(a), String(a + 5), String(a + 10), String(a + 20)],
          rows: [['a × 3', String(a * 3), String((a + 5) * 3), String((a + 10) * 3), String((a + 20) * 3)]],
          questions: [
            { q: `Khi a = ${a + 10}, giá trị của biểu thức a × 3 + 15 là bao nhiêu?`, ans: String((a + 10) * 3 + 15) },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: `Với m = 10, giá trị của biểu thức 25 + m × 3 là 55.`, v: true },
            { text: `Với a = 8, b = 4, giá trị của (a + b) × 2 là 16.`, v: false },
            { text: 'Biểu thức a + b − c là biểu thức có chứa ba chữ.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('convenient', 'Tính giá trị của biểu thức chứa chữ (trình bày từng bước):', {
          items: [
            {
              label: 'a)',
              expr: '(a + b) × c',
              given: `Với a = ${a}, b = ${b}, c = ${c}`,
              step1: `(${a} + ${b}) × ${c}`,
              step2: `${a + b} × ${c}`,
              step3: String((a + b) * c),
            },
            {
              label: 'b)',
              expr: 'm × 4 − n',
              given: `Với m = ${m}, n = ${n}`,
              step1: `${m} × 4 − ${n}`,
              step2: `${m * 4} − ${n}`,
              step3: String(m * 4 - n),
            },
          ],
        }),
        mk('fill', 'Tính nhẩm nhanh giá trị biểu thức với x = 12, y = 4:', {
          items: [
            eq('12 + 4 × 5', 32),
            eq('(12 + 4) × 5', 80),
            eq('12 : 4 + 27', 30),
            eq('100 − 12 × 4', 52),
          ],
        }),
        word2Step(
          'Áp dụng công thức chữ P = (a + b) × 2 và S = a × b:',
          `Một mảnh vườn hình chữ nhật có chiều dài a = ${a} m, chiều rộng b = ${wWid} m. Tính chu vi và diện tích mảnh vườn đó.`,
          [`Chiều dài a = ${a} m`, `Chiều rộng b = ${wWid} m`, 'Chu vi P = ? m · Diện tích S = ? m²'],
          'Chu vi mảnh vườn hình chữ nhật là:',
          `(${a} + ${wWid}) × 2 = ${pRect} (m)`,
          'Diện tích mảnh vườn hình chữ nhật là:',
          `${a} × ${wWid} = ${sRect} (m²)`,
          `Đáp số: Chu vi ${pRect} m; Diện tích ${sRect} m².`,
        ),
      ]
    }

    // lt
    const sqSide = rng.int(12, 25)
    return [
      mk('compare', `So sánh giá trị hai biểu thức khi a = ${a}, b = ${b}, c = ${c} (điền >, <, =):`, {
        items: [
          { l: `${a} + ${b} × ${c}`, r: `(${a} + ${b}) × ${c}` },
          { l: `${a} × ${c} + ${b} × ${c}`, r: `(${a} + ${b}) × ${c}` },
          { l: `${m} × 2 + ${n}`, r: `${m} + ${n} × 2` },
          { l: `${sqSide} × 4`, r: `${sqSide} × ${sqSide}` },
        ],
      }),
      makeMatch(rng, 'Nối biểu thức chữ (với a = 20, b = 5) với giá trị đúng:', [
        ['a + b × 4', '40'],
        ['(a + b) × 4', '100'],
        ['a × b − 30', '70'],
        ['(a − b) : 3', '5'],
      ]),
      mk('chain', 'Tìm số điền vào chuỗi tính biểu thức (bắt đầu từ a = 15):', {
        chainStyle: 'lotus',
        start: '15',
        steps: [{ op: '× 4' }, { op: '+ 20' }, { op: ': 5' }],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tìm chữ ẩn):', {
        question: `Biết chu vi hình vuông là P = a × 4 = ${sqSide * 4} cm. Hãy tìm độ dài cạnh a và tính diện tích S = a × a của hình vuông đó.`,
        answer: `Cạnh a = ${sqSide} cm; Diện tích S = ${sqSide * sqSide} cm².`,
      }),
    ]
  }

  if (kind === 'g4_word_3step' || kind === 'g4_ch1_rev') {
    const a = rng.int(22, 58), b = rng.int(14, 38), c = rng.int(3, 6)
    const p1 = rng.int(12, 24), p2 = p1 * 2, p3 = p2 - rng.int(4, 10)

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Phân tích sơ đồ bài toán có ba bước tính:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: 'Quy trình 3 bước giải bài toán nhiều bước tính',
          steps: [
            `Ví dụ: Tổ 1 trồng ${p1} cây. Tổ 2 trồng gấp đôi Tổ 1. Tổ 3 trồng ít hơn Tổ 2 là ${p2 - p3} cây. Hỏi cả 3 tổ trồng bao nhiêu cây?`,
            `Bước 1: Tìm số cây Tổ 2 = ${p1} × 2 = ${p2} (cây).`,
            `Bước 2: Tìm số cây Tổ 3 = ${p2} − ${p2 - p3} = ${p3} (cây).`,
            `Bước 3: Tìm tổng số cây cả 3 tổ = ${p1} + ${p2} + ${p3} = ${p1 + p2 + p3} (cây).`,
          ],
          formula: 'Mẹo giải: Đọc kĩ đề → Vẽ tóm tắt → Tìm từng đại lượng trung gian → Tính kết quả câu hỏi cuối.',
          blanks: [
            { pre: `Trong ví dụ trên, nếu Tổ 1 trồng thêm 5 cây thì tổng cả 3 tổ tăng thêm:`, post: 'cây', ans: '5' },
          ],
        }),
        mk('word', 'Thực hành có gợi ý mờ — Giải bài toán theo sơ đồ mẫu:', {
          steps: 2,
          lines: 6,
          displayMode: 'hint',
          showDiagram: true,
          diagram: { mode: 'times', label1: 'Thùng 1', label2: 'Thùng 2', val1: String(p1), val2: '3', unit: 'l', factor: 3, showTotal: true },
          text: `Thùng thứ nhất đựng ${p1} l dầu. Thùng thứ hai đựng gấp 3 lần thùng thứ nhất. Hỏi cả hai thùng đựng bao nhiêu lít dầu?`,
          sum: [`Thùng 1: ${p1} l`, 'Thùng 2: gấp 3 lần thùng 1', 'Cả hai thùng: ? l'],
          solutionStatement: 'Số lít dầu thùng thứ hai đựng là:',
          calculation: `${p1} × 3 = ${p1 * 3} (l)`,
          solutionStatement2: 'Số lít dầu cả hai thùng đựng là:',
          calculation2: `${p1} + ${p1 * 3} = ${p1 * 4} (l)`,
          finalAnswer: `Đáp số: ${p1 * 4} l dầu.`,
        }),
        shuffleMcq(
          rng,
          'Nhận diện nhanh bước tính đầu tiên:',
          'An mua 3 quyển vở giá 9 000 đồng/quyển và 2 chiếc bút giá 6 000 đồng/chiếc. Để tìm tổng số tiền An trả, bước 1 cần tính gì?',
          'Tính số tiền mua 3 quyển vở (9 000 × 3)',
          ['Cộng 3 + 2 rồi nhân với 9 000', 'Lấy 9 000 − 6 000', 'Chia 9 000 cho 3'],
        ),
      ]
    }

    if (goal === 'hd') {
      return [
        makeWord3Step(rng, 'retail'),
        mk('convenient', 'Tính giá trị biểu thức chữ:', {
          items: [
            { label: 'a)', expr: 'a + b × c', given: `Với a = ${a}, b = ${b}, c = ${c}`, step1: `${a} + ${b} × ${c}`, step2: `${a} + ${b * c}`, step3: String(a + b * c) },
            { label: 'b)', expr: '(a + b) × c', given: `Với a = ${a}, b = ${b}, c = ${c}`, step1: `(${a} + ${b}) × ${c}`, step2: `${a + b} × ${c}`, step3: String((a + b) * c) },
          ],
        }),
        mk('vertical', 'Đặt tính rồi tính:', {
          items: [
            { a: String(rng.int(24500, 48500)), b: String(rng.int(15200, 38400)), op: '+' },
            { a: String(rng.int(58400, 92600)), b: String(rng.int(18500, 44200)), op: '−' },
            { a: String(rng.int(1340, 4280)), b: String(rng.int(4, 8)), op: '×' },
          ],
        }),
      ]
    }

    // lt
    return [
      makeWord3Step(rng, 'school'),
      mk('g4_invoice', 'Hoàn thành phiếu mua hàng tại nhà sách (3 mặt hàng):', {
        paid: 200000,
        items: [
          { name: 'Truyện tranh khoa học', qty: 3, price: 25000 },
          { name: 'Vở ô li 96 trang', qty: 5, price: 12000 },
          { name: 'Bút máy nét thanh', qty: 2, price: 22000 },
        ],
      }),
      mk('chain', 'Hoàn thành chuỗi tính ngược – xuôi:', {
        chainStyle: 'sprout',
        start: String(a),
        steps: [{ op: `× ${c}` }, { op: `+ ${b}` }, { op: '− 20' }],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tư duy ngược):', {
        question: `Một số tự nhiên nhân với 4, rồi cộng thêm 28 thì được 100. Hỏi số tự nhiên ban đầu là số nào?`,
        answer: `(100 − 28) : 4 = 18.`,
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 2: GÓC VÀ ĐƠN VỊ ĐO GÓC (BÀI 7–9)
  // =========================================================================
  if (kind === 'g4_angle_deg' || kind === 'g4_angle_types' || kind === 'g4_ch2_rev') {
    const degs = rng.shuffle([30, 45, 60, 90, 120, 150, 180]).slice(0, 3)
    const classify = (d) => (d < 90 ? 'Góc nhọn' : d === 90 ? 'Góc vuông' : d < 180 ? 'Góc tù' : 'Góc bẹt')

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Đơn vị đo góc (độ °) và phân loại 4 loại góc:', {
          badge: 'KHÁM PHÁ',
          exampleTitle: 'Cách dùng thước đo góc và nhận diện góc nhọn, vuông, tù, bẹt',
          steps: [
            'Đơn vị đo góc là độ, kí hiệu là °. Đặt tâm thước trùng đỉnh góc, một cạnh góc nằm trên vạch 0°.',
            'Góc nhọn: bé hơn góc vuông (< 90°).  |  Góc vuông: bằng 90°.',
            'Góc tù: lớn hơn góc vuông và bé hơn góc bẹt (90° < góc < 180°).  |  Góc bẹt: bằng 180° (bằng 2 góc vuông).',
          ],
          formula: 'Góc nhọn (< 90°)  <  Góc vuông (= 90°)  <  Góc tù (90° – 180°)  <  Góc bẹt (= 180°)',
          blanks: [
            { pre: 'Góc bẹt có số đo bằng:', post: 'độ (°) và bằng 2 góc vuông.', ans: '180' },
          ],
        }),
        mk('vizrow', 'Quan sát thước đo góc, đọc số đo độ (°) và gọi tên từng góc:', {
          items: degs.map((d, idx) => ({
            vizType: 'protractor',
            h: 132,
            params: { deg: d, showProtractor: true, vertex: ['O', 'M', 'A'][idx], ray1: 'x', ray2: 'y' },
          })),
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: `Góc có số đo ${degs[0]}° là ${classify(degs[0]).toLowerCase()}.`, v: true },
            { text: 'Góc tù bé hơn góc vuông.', v: false },
            { text: 'Góc bẹt có số đo bằng 180°.', v: true },
            { text: 'Góc có số đo 60° là góc nhọn.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      const clockQs = [
        ['Lúc 3 giờ đúng, kim giờ và kim phút tạo thành góc có số đo', 'độ (°)', '90'],
        ['Lúc 6 giờ đúng, kim giờ và kim phút tạo thành góc bẹt có số đo', 'độ (°)', '180'],
        ['Lúc 2 giờ đúng, kim giờ và kim phút tạo thành góc nhọn có số đo', 'độ (°)', '60'],
        ['Lúc 4 giờ đúng, kim giờ và kim phút tạo thành góc tù có số đo', 'độ (°)', '120'],
      ]
      return [
        mk('vizrow', 'Thực hành đo góc (đọc số đo không cần chữ gợi ý) và phân loại:', {
          items: rng.shuffle([45, 60, 120, 150]).slice(0, 3).map((d, idx) => ({
            vizType: 'protractor',
            h: 132,
            params: { deg: d, showProtractor: true, vertex: ['B', 'C', 'D'][idx], ray1: 'a', ray2: 'b' },
          })),
        }),
        mk('fill', 'Điền số đo độ thích hợp vào ô trống (góc tạo bởi kim đồng hồ):', {
          items: clockQs.map(([pre, post, ans]) => eq2(pre, post, ans)),
        }),
        shuffleMcq(
          rng,
          'Thực hành phân loại góc:',
          'Góc nào dưới đây là góc tù?',
          'Góc có số đo 135°',
          ['Góc có số đo 45°', 'Góc có số đo 90°', 'Góc có số đo 180°'],
        ),
      ]
    }

    // lt
    return [
      makeMatch(rng, 'Nối số đo góc với tên gọi tương ứng:', [
        ['45°', 'Góc nhọn'],
        ['90°', 'Góc vuông'],
        ['135°', 'Góc tù'],
        ['180°', 'Góc bẹt'],
      ]),
      mk('compare', 'So sánh tổng số đo các góc (điền >, <, =):', {
        items: [
          { l: '45 + 45', r: '90' },
          { l: '60 + 50', r: '120' },
          { l: '90 × 2', r: '180' },
          { l: '180 − 65', r: '110' },
        ],
      }),
      mk('g4_boardrace', 'Đường đua Góc & Đồng hồ — Điền nhanh tên góc hoặc số đo:', {
        tiles: [
          { q: 'Góc 30° là góc gì?', ans: 'Góc nhọn' },
          { q: '2 góc vuông = ?°', ans: '180°' },
          { q: 'Đồng hồ lúc 5 giờ?', ans: '150° (tù)' },
          { q: '90° + 30° = ?°', ans: '120° (tù)' },
          { q: '180° − 90° = ?°', ans: '90° (vuông)' },
          { q: 'Góc 165° là góc gì?', ans: 'Góc tù' },
          { q: 'Đồng hồ lúc 1 giờ?', ans: '30° (nhọn)' },
          { q: 'Nửa góc vuông = ?°', ans: '45° (nhọn)' },
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Đếm góc trong hình):', {
        question: 'Từ một đỉnh O vẽ 3 tia Ox, Oy, Oz nằm về cùng một phía sao cho góc xOy = 40° và góc yOz = 50°. Hỏi góc xOz bằng bao nhiêu độ và là góc gì?',
        answer: 'Góc xOz = 40° + 50° = 90° (là góc vuông).',
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 3: SỐ CÓ NHIỀU CHỮ SỐ (BÀI 10–16)
  // =========================================================================
  if (['g4_num_6digit', 'g4_place_class', 'g4_million_class', 'g4_ch3_rev'].includes(kind)) {
    const is6 = kind === 'g4_num_6digit'
    const n1 = is6
      ? rng.int(120, 890) * 1000 + rng.int(105, 985)
      : rng.int(12, 480) * 1000000 + rng.int(105, 945) * 1000 + rng.int(15, 980)
    const n2 = is6
      ? rng.int(210, 880) * 1000 + rng.int(15, 890)
      : rng.int(5, 85) * 1000000 + rng.int(20, 650) * 1000 + rng.int(100, 900)
    const n3 = is6
      ? rng.int(300, 750) * 1000 + rng.int(100, 900)
      : rng.int(100, 750) * 1000000 + rng.int(100, 900) * 1000
    const abVal = is6
      ? rng.int(1, 5) * 100000 + rng.int(1, 4) * 10000 + rng.int(1, 5) * 100 + rng.int(1, 4)
      : rng.int(1, 4) * 1000000 + rng.int(1, 5) * 100000 + rng.int(1, 4) * 1000 + rng.int(1, 5) * 10 + rng.int(1, 4)
    const milPart = Math.floor(n1 / 1000000)
    const thouPart = Math.floor((n1 % 1000000) / 1000)
    const unitPart = n1 % 1000

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Phân lớp số có nhiều chữ số (Lớp triệu – Lớp nghìn – Lớp đơn vị):', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: `Phân tích số ${fmtVN(n1)} theo từng lớp`,
          steps: [
            'Mỗi lớp gồm đúng 3 hàng (tính từ phải sang trái): Lớp đơn vị → Lớp nghìn → Lớp triệu.',
            is6
              ? `Số ${fmtVN(n1)} gồm Lớp nghìn: ${thouPart} và Lớp đơn vị: ${unitPart}.`
              : `Số ${fmtVN(n1)} gồm Lớp triệu: ${milPart}; Lớp nghìn: ${thouPart}; Lớp đơn vị: ${unitPart}.`,
            `Đọc số: ${readNumberVi(n1)}.`,
          ],
          formula: '10 trăm nghìn = 1 triệu (1 000 000)  |  Mỗi hàng gấp 10 lần hàng liền kề bên phải.',
          blanks: [
            { pre: `Số ${fmtVN(n1)} có chữ số hàng trăm nghìn là:`, post: '', ans: String(Math.floor((n1 % 1000000) / 100000)) },
          ],
        }),
        mk('placeclass', 'Hoàn thành bảng Hàng và Lớp:', {
          rows: [
            { num: String(n1), hide: 'read', read: readNumberVi(n1) },
            { num: String(n2), hide: 'num', read: readNumberVi(n2) },
            { num: String(n3), hide: 'digits', read: readNumberVi(n3) },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: 'Lớp nghìn gồm 3 hàng: hàng trăm nghìn, hàng chục nghìn và hàng nghìn.', v: true },
            { text: 'Số 1 000 000 đọc là một trăm nghìn.', v: false },
            { text: `Trong số ${fmtVN(n1)}, lớp đơn vị gồm các chữ số ${String(unitPart).padStart(3, '0')}.`, v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      const mA = rng.int(12, 45) * 100000, mB = rng.int(10, 35) * 100000
      return [
        mk('vizrow', 'Quan sát bàn tính 3 lớp rồi viết số và đọc số tương ứng:', {
          items: [{ vizType: 'abacus4', h: 145, params: { value: abVal } }],
        }),
        mk('fill', 'Viết số thành tổng theo hàng và tính nhẩm số tròn trăm nghìn / triệu:', {
          items: [
            eq(`${fmtVN(mA)} + ${fmtVN(mB)}`, fmtVN(mA + mB)),
            eq(`${fmtVN(mA + mB)} − ${fmtVN(mB)}`, fmtVN(mA)),
            eq2(`Số gồm ${is6 ? '5 trăm nghìn, 4 nghìn và 7 đơn vị' : '3 triệu, 4 trăm nghìn và 5 chục'} viết là:`, '', is6 ? '504 007' : '3 400 050'),
            eq2(`Giá trị chữ số 7 trong số ${is6 ? '745 200' : '7 450 200'} là:`, '', is6 ? '700 000' : '7 000 000'),
          ],
        }),
        word1Step(
          'Giải bài toán gắn với số có nhiều chữ số:',
          `Năm ngoái, một thư viện tỉnh có ${fmtVN(mA)} bản sách. Năm nay thư viện nhập thêm ${fmtVN(mB)} bản sách mới. Hỏi hiện nay thư viện có tất cả bao nhiêu bản sách?`,
          [`Năm ngoái: ${fmtVN(mA)} bản`, `Nhập thêm: ${fmtVN(mB)} bản`, 'Hiện nay: ? bản'],
          'Tổng số bản sách hiện nay của thư viện là:',
          `${fmtVN(mA)} + ${fmtVN(mB)} = ${fmtVN(mA + mB)} (bản)`,
          `Đáp số: ${fmtVN(mA + mB)} bản sách.`,
        ),
      ]
    }

    // lt
    const digSet = rng.shuffle([1, 2, 5, 6, 8, 9])
    const max6 = Number([...digSet].sort((x, y) => y - x).join(''))
    const min6 = Number([...digSet].sort((x, y) => x - y).join(''))
    return [
      mk('compare', 'So sánh các số có nhiều chữ số (điền >, <, =):', {
        items: [
          { l: fmtVN(n1), r: fmtVN(n2) },
          { l: '1 000 000', r: '999 999' },
          { l: fmtVN(n3), r: `${fmtVN(Math.floor(n3 / 1000) * 1000)} + ${n3 % 1000}` },
          { l: '25 000 000', r: '2 500 000' },
        ],
      }),
      makeMatch(rng, 'Nối cách đọc hoặc phân tích với số tương ứng:', [
        ['4 triệu 50 nghìn', '4 050 000'],
        ['450 nghìn', '450 000'],
        ['4 triệu 5 trăm nghìn', '4 500 000'],
        ['40 triệu 5 nghìn', '40 005 000'],
      ]),
      mk('g4_invoice', 'Vận dụng thực tế — Hóa đơn trang bị thiết bị phòng tin học:', {
        paid: 10000000,
        items: [
          { name: 'Máy chiếu lớp học', qty: 1, price: 4500000 },
          { name: 'Bảng từ trắng cỡ lớn', qty: 2, price: 1200000 },
          { name: 'Bộ loa giảng dạy', qty: 1, price: 1850000 },
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Lập số 6 chữ số):', {
        question: `Từ 6 thẻ chữ số ${digSet.join(', ')}, hãy viết số lớn nhất có 6 chữ số khác nhau và số bé nhất có 6 chữ số khác nhau.`,
        answer: `Số lớn nhất: ${fmtVN(max6)}; Số bé nhất: ${fmtVN(min6)}.`,
      }),
    ]
  }

  if (kind === 'g4_round_100k') {
    const r1 = rng.int(12, 85) * 100000 + rng.int(12000, 48000)
    const r2 = rng.int(15, 88) * 100000 + rng.int(52000, 96000)
    const r3 = rng.int(2, 9) * 1000000 + rng.int(150000, 850000)
    const round100k = (x) => Math.round(x / 100000) * 100000

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Quy tắc làm tròn số đến hàng trăm nghìn:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: `Làm tròn số ${fmtVN(r1)} và ${fmtVN(r2)} đến hàng trăm nghìn`,
          steps: [
            'Bước 1: Xem chữ số ở hàng chục nghìn (hàng đứng ngay bên phải hàng trăm nghìn).',
            `Với ${fmtVN(r1)}: chữ số hàng chục nghìn là ${Math.floor((r1 % 100000) / 10000)} (< 5) → làm tròn xuống thành ${fmtVN(round100k(r1))}.`,
            `Với ${fmtVN(r2)}: chữ số hàng chục nghìn là ${Math.floor((r2 % 100000) / 10000)} (≥ 5) → làm tròn lên thành ${fmtVN(round100k(r2))}.`,
          ],
          formula: 'Hàng chục nghìn là 0, 1, 2, 3, 4 → giữ nguyên hàng trăm nghìn  |  Là 5, 6, 7, 8, 9 → cộng thêm 1 vào hàng trăm nghìn.',
          blanks: [
            { pre: `Làm tròn số ${fmtVN(r3)} đến hàng trăm nghìn được:`, post: '', ans: fmtVN(round100k(r3)) },
          ],
        }),
        mk('roundmachine', 'Đưa số qua Cỗ máy làm tròn đến hàng trăm nghìn:', {
          items: [
            { input: r1, unit: 100000, label: 'Làm tròn trăm nghìn' },
            { input: r2, unit: 100000, label: 'Làm tròn trăm nghìn' },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: `Số ${fmtVN(r1)} làm tròn đến hàng trăm nghìn được ${fmtVN(round100k(r1))}.`, v: true },
            { text: 'Số 350 000 làm tròn đến hàng trăm nghìn được 300 000.', v: false },
            { text: 'Số 980 000 làm tròn đến hàng trăm nghìn được 1 000 000.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      const p1 = rng.int(14, 78) * 100000 + rng.int(10000, 95000)
      const p2 = rng.int(22, 85) * 100000 + rng.int(10000, 95000)
      const p3 = rng.int(3, 8) * 1000000 + rng.int(140000, 860000)
      const p4 = rng.int(11, 65) * 100000 + rng.int(50000, 92000)
      return [
        mk('fill', 'Làm tròn các số sau đến hàng trăm nghìn:', {
          items: [
            eq2(`${fmtVN(p1)} → `, '', fmtVN(round100k(p1))),
            eq2(`${fmtVN(p2)} → `, '', fmtVN(round100k(p2))),
            eq2(`${fmtVN(p3)} → `, '', fmtVN(round100k(p3))),
            eq2(`${fmtVN(p4)} → `, '', fmtVN(round100k(p4))),
          ],
        }),
        mk('statstable', 'Bảng dân số một số huyện (làm tròn đến hàng trăm nghìn):', {
          headers: ['Địa phương', 'Huyện A', 'Huyện B', 'Huyện C'],
          rows: [['Dân số thực tế', fmtVN(p1), fmtVN(p2), fmtVN(p4)]],
          questions: [
            { q: 'Làm tròn dân số Huyện A đến hàng trăm nghìn được khoảng bao nhiêu người?', ans: `${fmtVN(round100k(p1))} người` },
            { q: 'Làm tròn dân số Huyện C đến hàng trăm nghìn được khoảng bao nhiêu người?', ans: `${fmtVN(round100k(p4))} người` },
          ],
        }),
        word1Step(
          'Bài toán ước lượng chi phí bằng cách làm tròn:',
          `Một chiếc xe đạp giá ${fmtVN(r2)} đồng. Làm tròn giá chiếc xe đạp đó đến hàng trăm nghìn thì giá khoảng bao nhiêu đồng?`,
          [`Giá thực tế: ${fmtVN(r2)} đồng`, 'Làm tròn hàng trăm nghìn: ? đồng'],
          'Làm tròn giá chiếc xe đạp đến hàng trăm nghìn ta được:',
          `${fmtVN(r2)} ≈ ${fmtVN(round100k(r2))} (đồng)`,
          `Đáp số: Khoảng ${fmtVN(round100k(r2))} đồng.`,
        ),
      ]
    }

    // lt
    return [
      mk('g4_robotest', 'Thử thách Rô-bốt ước lượng (Làm tròn đến hàng trăm nghìn):', {
        items: [
          {
            question: `Tổng ${fmtVN(r1)} + ${fmtVN(r2)} gần nhất với số nào?`,
            options: [fmtVN(round100k(r1) + round100k(r2)), fmtVN(round100k(r1) + round100k(r2) + 500000), fmtVN(Math.max(100000, round100k(r1) + round100k(r2) - 400000))],
            correct: 0,
          },
          {
            question: 'Số nào dưới đây khi làm tròn đến hàng trăm nghìn thì được 600 000?',
            options: ['549 999', '552 400', '651 200'],
            correct: 1,
          },
        ],
      }),
      makeMatch(rng, 'Nối mỗi số với kết quả làm tròn đến hàng trăm nghìn:', [
        ['428 900', '400 000'],
        ['472 100', '500 000'],
        ['1 960 000', '2 000 000'],
        ['1 845 000', '1 800 000'],
      ]),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tìm số lớn nhất & bé nhất khi làm tròn):', {
        question: 'Tìm số tự nhiên lớn nhất và số tự nhiên bé nhất sao cho khi làm tròn đến hàng trăm nghìn đều được 500 000.',
        answer: 'Bé nhất: 450 000; Lớn nhất: 549 999.',
      }),
    ]
  }

  if (kind === 'g4_cmp_multi' || kind === 'g4_nat_seq') {
    const base = rng.int(100, 750) * 1000
    const s1 = rng.int(1200000, 8800000), s2 = rng.int(1200000, 8800000)
    const isSeq = kind === 'g4_nat_seq'

    if (goal === 'kp') {
      return [
        mk('discovery', isSeq ? 'Khám phá · Dãy số tự nhiên và quy luật liền trước – liền sau:' : 'Khám phá · Quy tắc so sánh hai số có nhiều chữ số:', {
          badge: 'KHÁM PHÁ',
          exampleTitle: isSeq ? 'Đặc điểm của dãy số tự nhiên 0; 1; 2; 3; ...' : 'Hai bước so sánh số có nhiều chữ số',
          steps: isSeq
            ? [
                'Số tự nhiên bé nhất là 0. Không có số tự nhiên lớn nhất.',
                'Thêm 1 vào bất kì số tự nhiên nào cũng được số tự nhiên liền sau nó.',
                'Bớt 1 ở bất kì số tự nhiên nào (khác 0) cũng được số tự nhiên liền trước nó.',
              ]
            : [
                'Bước 1: Đếm số chữ số — Số nào có nhiều chữ số hơn thì lớn hơn (ví dụ: 1 000 000 > 999 999).',
                'Bước 2: Nếu số chữ số bằng nhau, so sánh từng cặp chữ số cùng hàng từ trái sang phải.',
              ],
          formula: isSeq ? 'Số liền trước: n − 1  |  Số liền sau: n + 1' : 'Nhiều chữ số hơn → Lớn hơn  |  Cùng số chữ số → So sánh từ trái sang phải.',
          blanks: [
            isSeq
              ? { pre: `Số liền sau của ${fmtVN(base + 999)} là:`, post: '', ans: fmtVN(base + 1000) }
              : { pre: `Giữa ${fmtVN(s1)} và ${fmtVN(s2)}, số lớn hơn là:`, post: '', ans: fmtVN(Math.max(s1, s2)) },
          ],
        }),
        mk('fill', 'Hoàn thành tia số tự nhiên liên tiếp:', {
          items: [
            cells([fmtVN(base + 998), fmtVN(base + 999), fmtVN(base + 1000), fmtVN(base + 1001), fmtVN(base + 1002)], [2, 4], true),
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: 'Số 0 là số tự nhiên bé nhất.', v: true },
            { text: 'Có một số tự nhiên lớn nhất là 1 000 000 000.', v: false },
            { text: 'Mọi số có 7 chữ số đều lớn hơn mọi số có 6 chữ số.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('compare', 'Điền dấu >, <, = thích hợp vào chỗ chấm:', {
          items: [
            { l: fmtVN(s1), r: fmtVN(s2) },
            { l: fmtVN(rng.int(400000, 999999)), r: fmtVN(rng.int(1000000, 2500000)) },
            { l: fmtVN(base + 5400), r: `${base} + 5400` },
            { l: fmtVN(rng.int(12000000, 88000000)), r: fmtVN(rng.int(12000000, 88000000)) },
          ],
        }),
        mk('fill', 'Viết số liền trước, số liền sau thích hợp:', {
          items: [
            eq2('Số liền trước của 1 000 000 là:', '', '999 999'),
            eq2(`Số liền sau của ${fmtVN(s1)} là:`, '', fmtVN(s1 + 1)),
            eq2('Số tự nhiên x thỏa mãn 99 998 < x < 100 000 là:', '', '99 999'),
            eq2('Số tròn triệu liền sau 3 000 000 là:', '', '4 000 000'),
          ],
        }),
        shuffleMcq(
          rng,
          'Thực hành sắp xếp thứ tự:',
          'Dãy số nào dưới đây được xếp theo thứ tự từ bé đến lớn?',
          '895 400; 1 200 500; 1 205 000; 2 100 000',
          [
            '1 205 000; 1 200 500; 895 400; 2 100 000',
            '2 100 000; 1 205 000; 1 200 500; 895 400',
            '895 400; 1 205 000; 1 200 500; 2 100 000',
          ],
        ),
      ]
    }

    // lt
    return [
      mk('g4_balance', 'So sánh biểu thức nhiều chữ số trên cân thăng bằng:', {
        items: [
          { left: `${fmtVN(base)} + 100 000`, right: fmtVN(base + 99999), sym: '>' },
          { left: '10 000 000 − 1', right: '9 999 999', sym: '=' },
          { left: '4 500 000 + 500 000', right: '5 100 000', sym: '<' },
          { left: '8 × 100 000', right: '800 000', sym: '=' },
        ],
      }),
      mk('fill', 'Tìm chữ số thích hợp thay cho dấu ? để phép so sánh đúng:', {
        items: [
          eq2('3 4?8 200 > 3 488 200 → ? =', '', '9'),
          eq2('7 ?05 100 < 7 105 100 → ? =', '', '0'),
          eq2('5 67? 000 = 5 674 000 → ? =', '', '4'),
        ],
      }),
      mk('g4_maze4', 'Mê cung Dãy số tăng dần — Tô đường đi qua các ô tăng dần từ Ô 1 đến Đích:', {
        cols: 4,
        cells: [
          { text: '450 000', ok: true }, { text: '890 000', ok: true }, { text: '720 000', ok: false }, { text: '510 000', ok: false },
          { text: '320 000', ok: false }, { text: '1 050 000', ok: true }, { text: '2 400 000', ok: true }, { text: '1 900 000', ok: false },
          { text: '980 000', ok: false }, { text: '1 500 000', ok: false }, { text: '3 800 000', ok: true }, { text: '5 000 000', ok: true },
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Quy luật dãy số):', {
        question: 'Cho dãy số: 1 000; 2 500; 4 000; 5 500; … Tìm hai số tiếp theo của dãy số đó.',
        answer: '7 000 và 8 500 (mỗi số tăng thêm 1 500 đơn vị).',
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 4: MỘT SỐ ĐƠN VỊ ĐO ĐẠI LƯỢNG (BÀI 17–21)
  // =========================================================================
  if (kind === 'g4_mass_units') {
    const a = rng.int(2, 8), b = rng.int(2, 7), c = rng.int(1, 5), d = rng.int(12, 65)

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Bảng đơn vị đo khối lượng (Tấn – Tạ – Yến – Kg):', {
          badge: 'KHÁM PHÁ',
          exampleTitle: 'Quan hệ giữa các đơn vị đo khối lượng lớn hơn ki-lô-gam',
          steps: [
            '1 yến = 10 kg  |  1 tạ = 10 yến = 100 kg  |  1 tấn = 10 tạ = 100 yến = 1 000 kg.',
            'Hai đơn vị đo khối lượng liền kề nhau gấp (hoặc kém) nhau đúng 10 lần.',
          ],
          formula: 'tấn  ──(×10)──▶  tạ  ──(×10)──▶  yến  ──(×10)──▶  kg',
          blanks: [
            { pre: `${a} tấn =`, post: 'kg', ans: fmtVN(a * 1000) },
            { pre: `${b} tạ =`, post: 'yến', ans: String(b * 10) },
          ],
        }),
        mk('g4_unitstation', 'Điền số vào Trạm đổi đơn vị khối lượng đa tầng:', {
          stations: [
            { unit: 'tấn', val: String(a), rule: '× 10' },
            { unit: 'tạ', val: fmtVN(a * 10), rule: '× 10' },
            { unit: 'yến', val: fmtVN(a * 100), rule: '× 10' },
            { unit: 'kg', val: fmtVN(a * 1000), rule: '' },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: 'Con voi trưởng thành nặng khoảng 4 tấn.', v: true },
            { text: '1 tạ bằng 1 000 kg.', v: false },
            { text: '2 tấn 5 tạ bằng 25 tạ.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('unitconv4', 'Viết số thích hợp vào ô trống (Yến, Tạ, Tấn, Kg):', {
          items: [
            { label: 'a)', left: `${a} tấn`, ans: fmtVN(a * 1000), unit: 'kg' },
            { label: 'b)', left: `${b} tạ`, ans: fmtVN(b * 100), unit: 'kg' },
            { label: 'c)', left: `${c} tấn ${b} tạ`, ans: fmtVN(c * 10 + b), unit: 'tạ' },
            { label: 'd)', left: `${d} yến`, ans: fmtVN(d * 10), unit: 'kg' },
            { label: 'e)', left: `${fmtVN(a * 1000)} kg`, ans: String(a), unit: 'tấn' },
            { label: 'g)', left: `${c} tạ ${a} yến`, ans: String(c * 100 + a * 10), unit: 'kg' },
          ],
        }),
        mk('fill', 'Tính với đơn vị đo khối lượng:', {
          items: [
            eq(`${a} tấn + ${c} tấn`, a + c, 'tấn'),
            eq(`${b * 10} yến − ${b * 4} yến`, b * 6, 'yến'),
            eq(`${b} tạ × 5`, b * 5, 'tạ'),
            eq(`${a * 100} kg : 4`, a * 25, 'kg'),
          ],
        }),
        word2Step(
          'Giải bài toán có lời văn cơ bản về khối lượng:',
          `Một xe tải chở ${a} tấn gạo và ${b} tạ ngô. Hỏi xe tải đó chở tất cả bao nhiêu ki-lô-gam gạo và ngô?`,
          [`Gạo: ${a} tấn`, `Ngô: ${b} tạ`, 'Tất cả: ? kg'],
          `Đổi: ${a} tấn = ${fmtVN(a * 1000)} kg; ${b} tạ = ${fmtVN(b * 100)} kg. Tổng khối lượng là:`,
          `${fmtVN(a * 1000)} + ${fmtVN(b * 100)} = ${fmtVN(a * 1000 + b * 100)} (kg)`,
          'Viết tổng khối lượng đó theo đơn vị tạ là:',
          `${a * 10} + ${b} = ${a * 10 + b} (tạ)`,
          `Đáp số: ${fmtVN(a * 1000 + b * 100)} kg.`,
        ),
      ]
    }

    // lt
    const car1 = rng.int(14, 24), car2 = car1 + rng.int(4, 10), car3 = rng.int(12, 22)
    const sumTa = car1 + car2 + car3
    return [
      mk('g4_balance', 'So sánh các số đo khối lượng trên cân thăng bằng (điền >, <, =):', {
        items: [
          { left: `${a} tấn 50 kg`, right: `${fmtVN(a * 1000 + 500)} kg`, sym: '<' },
          { left: `${b} tạ 4 yến`, right: `${b * 100 + 40} kg`, sym: '=' },
          { left: `${c + 1} tấn`, right: `${(c + 1) * 10 - 2} tạ`, sym: '>' },
          { left: '35 yến', right: '3 tạ 50 kg', sym: '=' },
        ],
      }),
      makeMatch(rng, 'Nối các số đo khối lượng bằng nhau:', [
        [`${a} tấn ${b} tạ`, `${fmtVN(a * 1000 + b * 100)} kg`],
        [`${b} tạ ${c} yến`, `${b * 10 + c} yến`],
        [`${d} yến`, `${d * 10} kg`],
      ]),
      word3Step(
        'Bài toán vận dụng thực tế (3 chuyến xe chở hàng):',
        `Đoàn xe có 3 ô tô chở gạo: xe thứ nhất chở ${car1} tạ, xe thứ hai chở nhiều hơn xe thứ nhất ${car2 - car1} tạ, xe thứ ba chở ${car3} tạ. Hỏi cả 3 xe chở tất cả bao nhiêu ki-lô-gam gạo?`,
        [`Xe 1: ${car1} tạ`, `Xe 2: hơn xe 1 là ${car2 - car1} tạ`, `Xe 3: ${car3} tạ`, 'Cả 3 xe: ? kg'],
        'Số tạ gạo xe thứ hai chở được là:',
        `${car1} + ${car2 - car1} = ${car2} (tạ)`,
        'Tổng số tạ gạo cả 3 xe chở được là:',
        `${car1} + ${car2} + ${car3} = ${sumTa} (tạ)`,
        'Đổi ra đơn vị ki-lô-gam:',
        `${sumTa} tạ = ${fmtVN(sumTa * 100)} kg`,
        `Đáp số: ${fmtVN(sumTa * 100)} kg gạo.`,
      ),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Trọng tải cầu):', {
        question: 'Một cây cầu có biển báo trọng tải tối đa 5 tấn. Chiếc xe tải nặng 2 tấn 4 tạ đang chở 25 tạ hàng. Hỏi xe tải đó có được phép đi qua cầu không?',
        answer: 'Có, vì tổng khối lượng xe và hàng là 2 tấn 4 tạ + 25 tạ = 49 tạ = 4 900 kg < 5 000 kg (5 tấn).',
      }),
    ]
  }

  if (kind === 'g4_area_units') {
    const a = rng.int(3, 8), b = rng.int(2, 7), c = rng.int(12, 42)
    const roomL = a + 4, roomW = a, roomM2 = roomL * roomW, roomDm2 = roomM2 * 100, tiles = roomDm2 / 4

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Bảng đơn vị đo diện tích (m² – dm² – cm² – mm²):', {
          badge: 'KHÁM PHÁ',
          exampleTitle: 'Mỗi đơn vị đo diện tích gấp 100 lần đơn vị bé hơn liền kề',
          steps: [
            '1 m² = 100 dm²  |  1 dm² = 100 cm²  |  1 cm² = 100 mm².',
            '1 m² = 10 000 cm²  (vì 100 × 100 = 10 000).',
            'Lưu ý: Khi đổi sang đơn vị bé hơn liền kề, ta viết thêm 2 chữ số 0 (nhân với 100).',
          ],
          formula: 'm²  ──(×100)──▶  dm²  ──(×100)──▶  cm²  ──(×100)──▶  mm²',
          blanks: [
            { pre: `${a} m² =`, post: 'dm²', ans: fmtVN(a * 100) },
            { pre: `${b} dm² =`, post: 'cm²', ans: fmtVN(b * 100) },
          ],
        }),
        mk('g4_unitstation', 'Hoàn thành Trạm đổi đơn vị diện tích đa tầng:', {
          stations: [
            { unit: 'm²', val: String(b), rule: '× 100' },
            { unit: 'dm²', val: fmtVN(b * 100), rule: '× 100' },
            { unit: 'cm²', val: fmtVN(b * 10000), rule: '' },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: '1 m² bằng 100 dm².', v: true },
            { text: '1 dm² bằng 10 cm².', v: false },
            { text: '1 cm² bằng 100 mm².', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('unitconv4', 'Đổi đơn vị đo diện tích (m², dm², cm², mm²):', {
          items: [
            { label: 'a)', left: `${a} m²`, ans: fmtVN(a * 100), unit: 'dm²' },
            { label: 'b)', left: `${b} dm²`, ans: fmtVN(b * 100), unit: 'cm²' },
            { label: 'c)', left: `${c} cm²`, ans: fmtVN(c * 100), unit: 'mm²' },
            { label: 'd)', left: `${a} m² ${b} dm²`, ans: fmtVN(a * 100 + b), unit: 'dm²' },
            { label: 'e)', left: `${fmtVN(b * 10000)} cm²`, ans: String(b), unit: 'm²' },
            { label: 'g)', left: `${a} dm² ${c} cm²`, ans: fmtVN(a * 100 + c), unit: 'cm²' },
          ],
        }),
        mk('vizrow', 'Quan sát hình trên lưới ô vuông (1 ô = 1 cm²) rồi tính diện tích:', {
          items: [
            { vizType: 'areaGrid', h: 128, params: { shape: 'rect', w: 6, h: 4 } },
            { vizType: 'areaGrid', h: 128, params: { shape: 'L', w: 6, h: 4, cutW: 2, cutH: 2 } },
          ],
        }),
        word2Step(
          'Giải bài toán diện tích chuẩn SGK:',
          `Một bảng lớp hình chữ nhật có chiều dài ${a + 2} dm, chiều rộng ${a} dm. Tính diện tích tấm bảng đó theo đơn vị xăng-ti-mét vuông (cm²).`,
          [`Chiều dài: ${a + 2} dm`, `Chiều rộng: ${a} dm`, 'Diện tích: ? cm²'],
          'Diện tích tấm bảng hình chữ nhật là:',
          `${a + 2} × ${a} = ${(a + 2) * a} (dm²)`,
          'Đổi ra đơn vị xăng-ti-mét vuông:',
          `${(a + 2) * a} dm² = ${fmtVN((a + 2) * a * 100)} cm²`,
          `Đáp số: ${fmtVN((a + 2) * a * 100)} cm².`,
        ),
      ]
    }

    // lt
    return [
      mk('g4_balance', 'So sánh số đo diện tích trên cân thăng bằng (điền >, <, =):', {
        items: [
          { left: `${a} m² 8 dm²`, right: `${a * 100 + 80} dm²`, sym: '<' },
          { left: `${b} dm² 25 cm²`, right: `${b * 100 + 25} cm²`, sym: '=' },
          { left: '500 mm²', right: '5 cm²', sym: '=' },
          { left: '2 m²', right: '2 000 cm²', sym: '>' },
        ],
      }),
      word2Step(
        'Bài toán thực tế nâng cao — Lát nền phòng học bằng gạch vuông:',
        `Một căn phòng hình chữ nhật có chiều dài ${roomL} m, chiều rộng ${roomW} m. Người ta lát kín nền phòng bằng các viên gạch hình vuông có diện tích 4 dm² mỗi viên. Hỏi cần mua ít nhất bao nhiêu viên gạch?`,
        [`Phòng: dài ${roomL} m, rộng ${roomW} m`, 'Mỗi viên gạch: 4 dm²', 'Số viên gạch: ? viên'],
        'Diện tích nền căn phòng là:',
        `${roomL} × ${roomW} = ${roomM2} (m²) = ${fmtVN(roomDm2)} dm²`,
        'Số viên gạch cần dùng để lát kín nền phòng là:',
        `${fmtVN(roomDm2)} : 4 = ${fmtVN(tiles)} (viên)`,
        `Đáp số: ${fmtVN(tiles)} viên gạch.`,
      ),
      mk('g4_boardrace', 'Đường đua Đơn vị Diện tích — Viết nhanh kết quả đổi:', {
        tiles: [
          { q: '3 m² = ? dm²', ans: '300' },
          { q: '700 cm² = ? dm²', ans: '7' },
          { q: '4 cm² = ? mm²', ans: '400' },
          { q: '1 m² 5 dm² = ? dm²', ans: '105' },
          { q: '9 dm² = ? cm²', ans: '900' },
          { q: '20 000 cm² = ? m²', ans: '2' },
          { q: '6 m² = ? cm²', ans: '60 000' },
          { q: '850 mm² − 50 mm² = ? cm²', ans: '8' },
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Diện tích phần còn lại):', {
        question: 'Từ một tờ giấy hình vuông cạnh 2 dm, bạn An cắt đi một hình chữ nhật có diện tích 120 cm². Hỏi phần giấy còn lại có diện tích bao nhiêu xăng-ti-mét vuông?',
        answer: 'Đổi 2 dm = 20 cm. Diện tích hình vuông: 20 × 20 = 400 (cm²). Còn lại: 400 − 120 = 280 (cm²).',
      }),
    ]
  }

  if (kind === 'g4_time_century' || kind === 'g4_meas_exp' || kind === 'g4_ch4_rev') {
    const yr1 = rng.pick([938, 1010, 1288, 1428, 1789])
    const yr2 = rng.pick([1890, 1911, 1945, 1975, 2024])
    const mins = rng.int(2, 7), secs = rng.int(10, 45), tons = rng.int(2, 6)

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Giây, Phút và Thế kỉ (Số La Mã):', {
          badge: 'KHÁM PHÁ',
          exampleTitle: 'Quan hệ thời gian và cách xác định thế kỉ của một năm',
          steps: [
            '1 phút = 60 giây  |  1 giờ = 60 phút = 3 600 giây  |  1 thế kỉ = 100 năm.',
            'Từ năm 1 đến năm 100: thế kỉ I; ...; từ năm 1901 đến năm 2000: thế kỉ XX; từ năm 2001 đến 2100: thế kỉ XXI.',
            `Ví dụ: Năm ${yr1} thuộc thế kỉ ${toRomanCentury(yr1)}; năm ${yr2} thuộc thế kỉ ${toRomanCentury(yr2)}.`,
          ],
          formula: '1 phút = 60 giây  |  1 thế kỉ = 100 năm  |  Năm 2026 thuộc thế kỉ XXI',
          blanks: [
            { pre: `${mins} phút =`, post: 'giây', ans: String(mins * 60) },
            { pre: 'Năm 1945 (Cách mạng Tháng Tám) thuộc thế kỉ:', post: '', ans: 'XX' },
          ],
        }),
        mk('statstable', 'Hoàn thành bảng mốc lịch sử Việt Nam và thế kỉ tương ứng:', {
          headers: ['Sự kiện lịch sử', 'Năm', 'Thế kỉ (Số La Mã)'],
          rows: [
            ['Chiến thắng Bạch Đằng (Ngô Quyền)', '938', 'X'],
            ['Lý Thái Tổ dời đô về Thăng Long', '1010', 'XI'],
            ['Bác Hồ đọc Tuyên ngôn Độc lập', '1945', 'XX'],
          ],
          questions: [
            { q: 'Từ năm 1010 đến năm 2010 tròn bao nhiêu thế kỉ?', ans: '10 thế kỉ (1 000 năm)' },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: `Năm ${yr1} thuộc thế kỉ ${toRomanCentury(yr1)}.`, v: true },
            { text: '1 thế kỉ bằng 1 000 năm.', v: false },
            { text: 'Năm 2000 thuộc thế kỉ XX.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('unitconv4', 'Đổi đơn vị thời gian và đại lượng hỗn hợp:', {
          items: [
            { label: 'a)', left: `${mins} phút`, ans: String(mins * 60), unit: 'giây' },
            { label: 'b)', left: `${mins} phút ${secs} giây`, ans: String(mins * 60 + secs), unit: 'giây' },
            { label: 'c)', left: '4 thế kỉ', ans: '400', unit: 'năm' },
            { label: 'd)', left: `Năm ${yr1} thuộc thế kỉ`, ans: toRomanCentury(yr1), unit: '' },
            { label: 'e)', left: `Năm ${yr2} thuộc thế kỉ`, ans: toRomanCentury(yr2), unit: '' },
            { label: 'g)', left: `${tons} tấn 5 tạ`, ans: fmtVN(tons * 1000 + 500), unit: 'kg' },
          ],
        }),
        mk('fill', 'Tính nhanh số giây, số phút:', {
          items: [
            eq('60 × 5 + 30', 330, 'giây'),
            eq('180 : 60', 3, 'phút'),
            eq('2026 − 1975', 51, 'năm'),
            eq('300 + 60', 360, 'giây'),
          ],
        }),
        word2Step(
          'Giải bài toán về thời gian chạy thi:',
          `Trong hội khỏe Phù Đổng, bạn Nam chạy 100 m hết 1 phút ${secs} giây, bạn Minh chạy hết ${60 + secs - 8} giây. Hỏi bạn nào chạy nhanh hơn và nhanh hơn bao nhiêu giây?`,
          [`Nam: 1 phút ${secs} giây`, `Minh: ${60 + secs - 8} giây`, 'Ai nhanh hơn ? giây'],
          'Đổi thời gian chạy của bạn Nam sang giây:',
          `1 phút ${secs} giây = ${60 + secs} giây`,
          'Vì thời gian ít hơn là chạy nhanh hơn, Minh chạy nhanh hơn Nam số giây là:',
          `${60 + secs} − ${60 + secs - 8} = 8 (giây)`,
          'Đáp số: Bạn Minh nhanh hơn 8 giây.',
        ),
      ]
    }

    // lt
    return [
      mk('g4_balance', 'So sánh các số đo thời gian & đại lượng (điền >, <, =):', {
        items: [
          { left: `${mins} phút 15 giây`, right: `${mins * 60 + 25} giây`, sym: '<' },
          { left: '1/4 phút', right: '15 giây', sym: '=' },
          { left: '2 thế kỉ 5 năm', right: '250 năm', sym: '<' },
          { left: '3 phút', right: '180 giây', sym: '=' },
        ],
      }),
      makeMatch(rng, 'Nối năm lịch sử với thế kỉ tương ứng:', [
        ['Năm 938', 'Thế kỉ X'],
        ['Năm 1288', 'Thế kỉ XIII'],
        ['Năm 1789', 'Thế kỉ XVIII'],
        ['Năm 2024', 'Thế kỉ XXI'],
      ]),
      mk('g4_boardrace', 'Đường đua Đại lượng tổng hợp — Viết nhanh kết quả:', {
        tiles: [
          { q: '1/2 phút = ? giây', ans: '30 giây' },
          { q: '1/5 thế kỉ = ? năm', ans: '20 năm' },
          { q: 'Năm 1900 thuộc TK?', ans: 'XIX' },
          { q: 'Năm 1901 thuộc TK?', ans: 'XX' },
          { q: '2 tấn 3 yến = ? kg', ans: '2 030 kg' },
          { q: '5 m² 4 dm² = ? dm²', ans: '504 dm²' },
          { q: '240 giây = ? phút', ans: '4 phút' },
          { q: '3 thế kỉ = ? năm', ans: '300 năm' },
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tính năm kỉ niệm):', {
        question: 'Lý Thái Tổ dời đô về Thăng Long năm 1010. Hỏi đến năm 2026 đã được bao nhiêu năm và cả hai mốc năm đó thuộc thế kỉ nào?',
        answer: '2026 − 1010 = 1 016 năm; năm 1010 thuộc thế kỉ XI, năm 2026 thuộc thế kỉ XXI.',
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 5: PHÉP CỘNG VÀ PHÉP TRỪ (BÀI 22–26)
  // =========================================================================
  if (kind === 'g4_add_multi' || kind === 'g4_sub_multi') {
    const isSub = kind === 'g4_sub_multi'
    const exA = rng.int(345200, 785600), exB = rng.int(128400, 294300)
    const exRes = isSub ? exA - exB : exA + exB

    if (goal === 'kp') {
      return [
        mk('discovery', `Khám phá · Quy tắc đặt tính ${isSub ? 'trừ' : 'cộng'} các số có nhiều chữ số:`, {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: `Mẫu: ${fmtVN(exA)} ${isSub ? '−' : '+'} ${fmtVN(exB)} = ${fmtVN(exRes)}`,
          steps: [
            'Bước 1 (Đặt tính): Viết số thứ hai dưới số thứ nhất sao cho các chữ số ở cùng một hàng thẳng cột với nhau.',
            `Bước 2 (Tính): Thực hiện ${isSub ? 'trừ' : 'cộng'} lần lượt từ phải sang trái (từ hàng đơn vị đến hàng cao nhất).`,
            isSub
              ? 'Lưu ý: Nếu chữ số ở số bị trừ bé hơn chữ số ở số trừ thì mượn 1 chục ở hàng liền trước rồi nhớ trả 1.'
              : 'Lưu ý: Nếu tổng ở một hàng lớn hơn hoặc bằng 10 thì viết chữ số hàng đơn vị và nhớ 1 sang hàng liền trước.',
          ],
          formula: isSub ? 'Số bị trừ − Số trừ = Hiệu  |  Thử lại: Hiệu + Số trừ = Số bị trừ' : 'Số hạng + Số hạng = Tổng  |  Thử lại: Tổng − Số hạng = Số hạng kia',
          blanks: [
            { pre: `Tính nhẩm nhanh: ${isSub ? '750 000 − 250 000' : '420 000 + 380 000'} =`, post: '', ans: isSub ? '500 000' : '800 000' },
          ],
        }),
        mk('fill', 'Tính nhẩm nhanh các số tròn trăm nghìn, tròn triệu:', {
          items: isSub
            ? [
                eq('900 000 − 400 000', '500 000'),
                eq('1 200 000 − 500 000', '700 000'),
                eq('850 000 − 350 000', '500 000'),
                eq('3 000 000 − 1 200 000', '1 800 000'),
              ]
            : [
                eq('300 000 + 500 000', '800 000'),
                eq('450 000 + 250 000', '700 000'),
                eq('1 200 000 + 800 000', '2 000 000'),
                eq('640 000 + 360 000', '1 000 000'),
              ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: `Kết quả phép tính ${fmtVN(exA)} ${isSub ? '−' : '+'} ${fmtVN(exB)} là ${fmtVN(exRes)}.`, v: true },
            { text: 'Khi đặt tính cộng hoặc trừ, ta viết thẳng cột từ bên trái sang phải.', v: false },
            { text: isSub ? 'Hiệu của hai số luôn bé hơn hoặc bằng số bị trừ.' : 'Khi đổi chỗ các số hạng trong một tổng thì tổng không thay đổi.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      const items = Array.from({ length: 4 }, () => {
        const a = rng.int(250000, 890000) + rng.int(100, 999)
        const b = isSub ? rng.int(110000, a - 50000) : rng.int(120000, 650000)
        return { a: String(a), b: String(b), op: isSub ? '−' : '+' }
      })
      return [
        mk('vertical', `Đặt tính rồi tính (${isSub ? 'phép trừ' : 'phép cộng'} các số có nhiều chữ số):`, { items }),
        mk('fill', 'Tìm thành phần chưa biết (Số ?):', {
          items: isSub
            ? [
                eq2('? − 125 000 = 340 000 → ? =', '', '465 000'),
                eq2('800 000 − ? = 275 000 → ? =', '', '525 000'),
              ]
            : [
                eq2('? + 240 000 = 600 000 → ? =', '', '360 000'),
                eq2('350 000 + ? = 1 000 000 → ? =', '', '650 000'),
              ],
        }),
        word2Step(
          `Giải bài toán cơ bản về ${isSub ? 'phép trừ' : 'phép cộng'} số nhiều chữ số:`,
          isSub
            ? `Một nông trường thu hoạch được ${fmtVN(exA)} kg cà phê. Đợt một đã xuất bán ${fmtVN(exB)} kg, đợt hai bán thêm 45 000 kg. Hỏi nông trường còn lại bao nhiêu ki-lô-gam cà phê?`
            : `Tháng thứ nhất xưởng dệt được ${fmtVN(exA)} m vải. Tháng thứ hai dệt nhiều hơn tháng thứ nhất ${fmtVN(exB)} m vải. Hỏi cả hai tháng xưởng dệt được bao nhiêu mét vải?`,
          isSub
            ? [`Thu hoạch: ${fmtVN(exA)} kg`, `Đợt 1: ${fmtVN(exB)} kg · Đợt 2: 45 000 kg`, 'Còn lại: ? kg']
            : [`Tháng 1: ${fmtVN(exA)} m`, `Tháng 2 hơn tháng 1: ${fmtVN(exB)} m`, 'Cả 2 tháng: ? m'],
          isSub ? 'Sau đợt một, nông trường còn lại số ki-lô-gam cà phê là:' : 'Tháng thứ hai xưởng dệt được số mét vải là:',
          isSub ? `${fmtVN(exA)} − ${fmtVN(exB)} = ${fmtVN(exA - exB)} (kg)` : `${fmtVN(exA)} + ${fmtVN(exB)} = ${fmtVN(exA + exB)} (m)`,
          isSub ? 'Sau đợt hai, nông trường còn lại số ki-lô-gam cà phê là:' : 'Cả hai tháng xưởng dệt được số mét vải là:',
          isSub ? `${fmtVN(exA - exB)} − 45 000 = ${fmtVN(exA - exB - 45000)} (kg)` : `${fmtVN(exA)} + ${fmtVN(exA + exB)} = ${fmtVN(exA * 2 + exB)} (m)`,
          isSub ? `Đáp số: ${fmtVN(exA - exB - 45000)} kg cà phê.` : `Đáp số: ${fmtVN(exA * 2 + exB)} m vải.`,
        ),
      ]
    }

    // lt
    const s1 = rng.int(12450, 28600), s2 = rng.int(10250, 21400)
    return [
      mk('compare', 'So sánh giá trị biểu thức không cần đặt tính dài (điền >, <, =):', {
        items: [
          { l: '450 000 + 280 000', r: '450 000 + 279 999' },
          { l: '800 000 − 150 000', r: '800 000 − 160 000' },
          { l: '325 000 + 175 000', r: '900 000 − 400 000' },
          { l: '640 000 − 240 000', r: '210 000 + 190 000' },
        ],
      }),
      mk('spotfix', 'Phát hiện và sửa lỗi đặt tính giúp Rô-bốt:', {
        items: [
          { a: String(s1), b: String(s2), op: '+', shown: String(s1 + s2 - 1000), misaligned: false },
          { a: String(s1 + 25000), b: String(s2), op: '−', shown: String(s1 + 25000 - s2 + 100), misaligned: false },
          { a: String(s1), b: '4500', op: '+', shown: String(s1 + 45000), misaligned: true },
        ],
      }),
      mk('chain', 'Hoàn thành chuỗi phép tính cộng – trừ nhiều chặng:', {
        chainStyle: 'train',
        start: '450 000',
        steps: [{ op: '+ 150 000' }, { op: '− 225 000' }, { op: '+ 125 000' }],
      }),
      mk('g4_crossword', 'Trò chơi giải ô chữ — Tìm tên kỳ quan thiên nhiên:', {
        items: [
          { letter: 'H', expr: '250 000 + 150 000', ans: '400 000' },
          { letter: 'Ạ', expr: '700 000 − 250 000', ans: '450 000' },
          { letter: 'L', expr: '120 000 + 180 000', ans: '300 000' },
          { letter: 'O', expr: '900 000 − 350 000', ans: '550 000' },
          { letter: 'N', expr: '480 000 + 220 000', ans: '700 000' },
          { letter: 'G', expr: '850 000 − 250 000', ans: '600 000' },
        ],
      }),
    ]
  }

  if (kind === 'g4_add_props') {
    const a1 = rng.int(12, 42) * 10 + 4, c1 = rng.int(10, 38) * 10 + 6, b1 = rng.int(120, 450)
    const a2 = rng.int(15, 48) * 10 + 25, c2 = rng.int(10, 32) * 10 + 75, b2 = rng.int(210, 620)

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Tính chất giao hoán và kết hợp của phép cộng:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: `Nhóm các số tạo thành số tròn trăm, tròn nghìn`,
          steps: [
            'Tính chất giao hoán: Khi đổi chỗ các số hạng trong một tổng thì tổng không thay đổi (a + b = b + a).',
            'Tính chất kết hợp: (a + b) + c = a + (b + c).',
            `Mẫu: ${a1} + ${b1} + ${c1} = (${a1} + ${c1}) + ${b1} = ${a1 + c1} + ${b1} = ${a1 + c1 + b1}.`,
          ],
          formula: 'a + b = b + a   |   (a + b) + c = a + (b + c)   |   a + 0 = 0 + a = a',
          blanks: [
            { pre: `Điền số: 3 450 + 2 180 =`, post: '+ 3 450', ans: '2 180' },
            { pre: `(1 200 + 800) + 560 = 1 200 + (`, post: '+ 560)', ans: '800' },
          ],
        }),
        mk('fill', 'Điền số thích hợp vào ô trống (vận dụng tính chất phép cộng):', {
          items: [
            eq2('4 820 + 1 590 = ', ' + 4 820', '1 590'),
            eq2('(250 + 750) + 480 = ', ' + 480', '1 000'),
            eq2('6 400 + 0 = 0 + ', '', '6 400'),
            eq2('(18 + 32) + 45 = 18 + (32 + ', ')', '45'),
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: '1 250 + 3 750 + 480 = (1 250 + 3 750) + 480.', v: true },
            { text: 'Khi cộng một số với 0 thì kết quả bằng 0.', v: false },
            { text: 'Tổng của 3 số không đổi khi ta thay đổi cách nhóm hai số bất kì.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('convenient', 'Tính bằng cách thuận tiện nhất (trình bày 3 dòng):', {
          items: [
            { label: 'a)', expr: `${a1} + ${b1} + ${c1}`, step1: `(${a1} + ${c1}) + ${b1}`, step2: `${a1 + c1} + ${b1}`, step3: String(a1 + c1 + b1) },
            { label: 'b)', expr: `${a2} + ${b2} + ${c2}`, step1: `(${a2} + ${c2}) + ${b2}`, step2: `${a2 + c2} + ${b2}`, step3: String(a2 + c2 + b2) },
          ],
        }),
        mk('fill', 'Tính nhẩm nhanh các cặp số tròn trăm, tròn nghìn:', {
          items: [
            eq('165 + 240 + 35', 440),
            eq('428 + 300 + 72', 800),
            eq('1 250 + 890 + 750', 2890),
            eq('2 400 + 3 150 + 600', 6150),
          ],
        }),
        word1Step(
          'Giải bài toán bằng cách nhóm số thuận tiện:',
          `Một cửa hàng bán được ${a1} kg gạo buổi sáng, ${b1} kg buổi trưa và ${c1} kg buổi chiều. Hỏi cả ngày cửa hàng bán được tất cả bao nhiêu ki-lô-gam gạo?`,
          [`Sáng: ${a1} kg`, `Trưa: ${b1} kg`, `Chiều: ${c1} kg · Cả ngày: ? kg`],
          'Số ki-lô-gam gạo cả ngày cửa hàng bán được là:',
          `${a1} + ${b1} + ${c1} = (${a1} + ${c1}) + ${b1} = ${a1 + c1 + b1} (kg)`,
          `Đáp số: ${a1 + c1 + b1} kg gạo.`,
        ),
      ]
    }

    // lt
    return [
      mk('convenient', 'Tính nhanh tổng 4 số hạng (ghép 2 cặp tròn trăm, tròn nghìn):', {
        items: [
          { label: 'a)', expr: '1 340 + 2 250 + 660 + 750', step1: '(1 340 + 660) + (2 250 + 750)', step2: '2 000 + 3 000', step3: '5 000' },
          { label: 'b)', expr: '4 820 + 1 560 + 180 + 440', step1: '(4 820 + 180) + (1 560 + 440)', step2: '5 000 + 2 000', step3: '7 000' },
        ],
      }),
      mk('compare', 'Không tính kết quả, điền dấu >, <, = dựa vào tính chất phép cộng:', {
        items: [
          { l: `${a1} + ${b1} + ${c1}`, r: `${c1} + ${a1} + ${b1}` },
          { l: '2 450 + 1 800 + 550', r: '3 000 + 1 790' },
          { l: '(1 200 + 800) + 950', r: '1 200 + (800 + 950)' },
          { l: '4 500 + 0 + 3 200', r: '7 800' },
        ],
      }),
      makeMatch(rng, 'Nối hai biểu thức có giá trị bằng nhau:', [
        ['125 + 340 + 75', '200 + 340'],
        ['460 + 195 + 40', '500 + 195'],
        ['1 280 + 650 + 720', '2 000 + 650'],
      ]),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tính nhanh dãy số cách đều):', {
        question: 'Tính nhanh tổng: 10 + 20 + 30 + 40 + 50 + 60 + 70 + 80 + 90 bằng cách ghép cặp tròn 100.',
        answer: '(10 + 90) + (20 + 80) + (30 + 70) + (40 + 60) + 50 = 4 × 100 + 50 = 450.',
      }),
    ]
  }

  if (kind === 'g4_sum_diff' || kind === 'g4_ch5_rev') {
    const diffEx = rng.pick([8, 10, 12, 14, 16])
    const bigEx = rng.int(24, 48)
    const smallEx = bigEx - diffEx
    const sumEx = bigEx + smallEx
    const bSum = rng.pick([40, 50, 60, 70, 80])
    const bDiff = rng.pick([6, 8, 10, 12])
    const a = rng.int(220000, 620000), b = rng.int(110000, 210000)

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Công thức tìm hai số biết Tổng và Hiệu:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: `Mẫu: Tổng hai số là ${sumEx}, hiệu hai số là ${diffEx}`,
          steps: [
            `Cách 1 (Tìm số lớn trước): Số lớn = (Tổng + Hiệu) : 2 = (${sumEx} + ${diffEx}) : 2 = ${bigEx}; Số bé = ${bigEx} − ${diffEx} = ${smallEx}.`,
            `Cách 2 (Tìm số bé trước): Số bé = (Tổng − Hiệu) : 2 = (${sumEx} − ${diffEx}) : 2 = ${smallEx}; Số lớn = ${smallEx} + ${diffEx} = ${bigEx}.`,
            `Thử lại: ${bigEx} + ${smallEx} = ${sumEx} (đúng tổng); ${bigEx} − ${smallEx} = ${diffEx} (đúng hiệu).`,
          ],
          formula: 'Số lớn = (Tổng + Hiệu) : 2   |   Số bé = (Tổng − Hiệu) : 2',
          blanks: [
            { pre: `Tổng là ${bSum}, hiệu là ${bDiff} → Số lớn là:`, post: '', ans: String((bSum + bDiff) / 2) },
            { pre: `Tổng là ${bSum}, hiệu là ${bDiff} → Số bé là:`, post: '', ans: String((bSum - bDiff) / 2) },
          ],
        }),
        mk('statstable', 'Hoàn thành bảng tìm hai số biết Tổng và Hiệu:', {
          headers: ['Tổng', String(bSum), String(bSum + 20), String(bSum + 40), String(bSum + 60)],
          rows: [
            ['Hiệu', String(bDiff), String(bDiff + 4), String(bDiff + 8), String(bDiff + 10)],
            ['Số lớn', String((bSum + bDiff) / 2), String((bSum + 20 + bDiff + 4) / 2), String((bSum + 40 + bDiff + 8) / 2), String((bSum + 60 + bDiff + 10) / 2)],
          ],
          questions: [
            { q: `Khi Tổng = ${bSum + 40} và Hiệu = ${bDiff + 8} thì Số bé bằng bao nhiêu?`, ans: String((bSum + 40 - (bDiff + 8)) / 2) },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: `Biết tổng hai số là ${sumEx}, hiệu là ${diffEx} thì số lớn là ${bigEx}.`, v: true },
            { text: 'Muốn tìm số bé, ta lấy (Tổng + Hiệu) : 2.', v: false },
            { text: `Biết tổng là ${bSum}, hiệu là ${bDiff} thì số bé là ${(bSum - bDiff) / 2}.`, v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      return [
        makeWordSumDiff(rng, false),
        mk('vertical', 'Đặt tính rồi tính (cộng, trừ số có nhiều chữ số):', {
          items: [
            { a: String(a), b: String(b), op: '+' },
            { a: String(a + 150000), b: String(b), op: '−' },
            { a: String(rng.int(1200000, 4200000)), b: String(rng.int(350000, 950000)), op: '+' },
          ],
        }),
        mk('fill', 'Áp dụng công thức Tổng – Hiệu để điền nhanh kết quả:', {
          items: [
            eq2('Tổng = 90, Hiệu = 18 → Số lớn =', '', '54'),
            eq2('Tổng = 90, Hiệu = 18 → Số bé =', '', '36'),
            eq2('Tổng = 120, Hiệu = 26 → Số lớn =', '', '73'),
            eq2('Tổng = 120, Hiệu = 26 → Số bé =', '', '47'),
          ],
        }),
      ]
    }

    // lt
    const ageSum = rng.int(42, 54), ageDiff = 28
    const safeAgeSum = ageSum % 2 === ageDiff % 2 ? ageSum : ageSum + 1
    const momAge = (safeAgeSum + ageDiff) / 2
    const kidAge = safeAgeSum - momAge
    return [
      makeWordSumDiff(rng, true),
      mk('convenient', 'Tính bằng cách thuận tiện (kết hợp giao hoán):', {
        items: [
          { label: 'a)', expr: '2 465 + 1 830 + 535 + 170', step1: '(2 465 + 535) + (1 830 + 170)', step2: '3 000 + 2 000', step3: '5 000' },
          { label: 'b)', expr: '3 725 + 4 190 + 275 + 810', step1: '(3 725 + 275) + (4 190 + 810)', step2: '4 000 + 5 000', step3: '9 000' },
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Bài toán tuổi – Tổng hiệu):', {
        question: `Hiện nay tổng số tuổi của hai mẹ con là ${safeAgeSum} tuổi. Mẹ hơn con ${ageDiff} tuổi. Tính tuổi mẹ và tuổi con hiện nay.`,
        answer: `Tuổi mẹ: (${safeAgeSum} + ${ageDiff}) : 2 = ${momAge} tuổi; Tuổi con: ${safeAgeSum} − ${momAge} = ${kidAge} tuổi.`,
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 6: VUÔNG GÓC, SONG SONG, HÌNH BÌNH HÀNH, HÌNH THOI (BÀI 27–32)
  // =========================================================================
  if (['g4_perp_lines', 'g4_draw_perp', 'g4_para_lines', 'g4_draw_para', 'g4_para_rhomb', 'g4_ch6_rev'].includes(kind)) {
    const isPerp = kind === 'g4_perp_lines' || kind === 'g4_draw_perp'
    const isPara = kind === 'g4_para_lines' || kind === 'g4_draw_para'
    const modes = isPerp ? ['perp', 'parallel'] : isPara ? ['parallel', 'parallelogram'] : ['parallelogram', 'rhombus', 'perp']

    if (goal === 'kp') {
      const labelSets = [
        { labelA: 'A', labelB: 'B', labelC: 'C', labelD: 'D' },
        { labelA: 'M', labelB: 'N', labelC: 'P', labelD: 'Q' },
        { labelA: 'E', labelB: 'G', labelC: 'H', labelD: 'K' },
      ]
      const lb = rng.pick(labelSets)
      const tfPool = rng.shuffle([
        { text: 'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau.', v: true },
        { text: 'Hình thoi có bốn cạnh bằng nhau.', v: true },
        { text: 'Hai đường thẳng song song cắt nhau tại một điểm.', v: false },
        { text: 'Hai đường thẳng vuông góc tạo thành bốn góc vuông tại giao điểm.', v: true },
        { text: 'Hai đường chéo của hình thoi vuông góc với nhau.', v: true },
      ]).slice(0, 4)
      return [
        mk('discovery', 'Khám phá · Đặc điểm hình học phẳng Toán 4:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: isPerp
            ? 'Hai đường thẳng vuông góc (kiểm tra bằng ê ke)'
            : isPara
              ? 'Hai đường thẳng song song (không bao giờ cắt nhau)'
              : 'Nhận diện Hình bình hành và Hình thoi',
          steps: [
            'Hai đường thẳng vuông góc cắt nhau tạo thành 4 góc vuông chung đỉnh (dùng ê ke để kiểm tra và vẽ).',
            'Hai đường thẳng song song không bao giờ cắt nhau (ví dụ: hai mép đối diện của quyển vở, hai đường ray tàu hỏa).',
            'Hình bình hành: 2 cặp cạnh đối diện song song và bằng nhau.  |  Hình thoi: 2 cặp cạnh đối diện song song và 4 cạnh bằng nhau.',
          ],
          formula: 'Hình thoi có hai đường chéo vuông góc với nhau và cắt nhau tại trung điểm của mỗi đường.',
          blanks: [
            { pre: 'Hình thoi có 2 cặp cạnh đối diện song song và', post: 'cạnh bằng nhau.', ans: '4' },
          ],
        }),
        mk('vizrow', 'Quan sát hình vẽ trên lưới ô vuông và nhận diện các yếu tố hình học:', {
          items: rng.shuffle([...modes]).map((m) => ({ vizType: 'geo4', h: 132, params: { mode: m, showMarks: true, ...lb } })),
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: tfPool,
        }),
      ]
    }

    if (goal === 'hd') {
      const sideA = rng.int(6, 15), sideB = rng.int(4, 11), rhSide = rng.int(5, 14)
      return [
        mk('vizrow', 'Thực hành quan sát lưới ô vuông (ẩn kí hiệu gợi ý) rồi nêu tên hình:', {
          items: ['perp', 'parallel', 'rhombus'].map((m) => ({ vizType: 'geo4', h: 130, params: { mode: m, showMarks: false } })),
        }),
        mk('fill', 'Tính chu vi hình bình hành và hình thoi (áp dụng tính chất cạnh):', {
          items: [
            eq2(`Hình bình hành có hai cạnh liền kề ${sideA} cm và ${sideB} cm → Chu vi =`, 'cm', (sideA + sideB) * 2),
            eq2(`Hình thoi có cạnh dài ${rhSide} cm → Chu vi =`, 'cm', rhSide * 4),
            eq2(`Hình thoi có chu vi ${rhSide * 4 + 8} cm → Độ dài mỗi cạnh =`, 'cm', rhSide + 2),
          ],
        }),
        word1Step(
          'Giải bài toán hình học cơ bản:',
          `Một khung trang trí hình thoi có độ dài mỗi cạnh là ${rhSide} dm. Người ta muốn uốn dây đèn LED viền kín xung quanh khung đó. Hỏi cần đoạn dây đèn dài bao nhiêu đề-xi-mét?`,
          [`Hình thoi cạnh: ${rhSide} dm`, 'Chu vi khung dây: ? dm'],
          'Độ dài đoạn dây đèn LED cần dùng (chu vi hình thoi) là:',
          `${rhSide} × 4 = ${rhSide * 4} (dm)`,
          `Đáp số: ${rhSide * 4} dm.`,
        ),
      ]
    }

    // lt
    const pbA = rng.int(12, 22), pbB = rng.int(7, 11)
    return [
      makeMatch(rng, 'Nối tên hình học với tính chất đặc trưng đúng:', [
        ['Hai đường thẳng vuông góc', 'Tạo thành 4 góc vuông'],
        ['Hai đường thẳng song song', 'Không bao giờ cắt nhau'],
        ['Hình bình hành', '2 cặp cạnh đối song song, bằng nhau'],
        ['Hình thoi', '4 cạnh bằng nhau, 2 đường chéo vuông góc'],
      ]),
      shuffleMcq(
        rng,
        'Phân tích hình học nâng cao:',
        'Hình nào sau đây có 2 cặp cạnh đối diện song song, 4 cạnh bằng nhau nhưng không nhất thiết có 4 góc vuông?',
        'Hình thoi',
        ['Hình thang', 'Hình tam giác đều', 'Hình tròn'],
      ),
      word2Step(
        'Bài toán hình học thực tế (Hình bình hành ghép):',
        `Một khu vườn hình bình hành có độ dài hai cạnh liên tiếp là ${pbA} m và ${pbB} m. Người ta làm hàng rào xung quanh khu vườn, để lại 2 m làm cổng ra vào. Tính độ dài hàng rào cần làm.`,
        [`Hai cạnh: ${pbA} m và ${pbB} m`, 'Cổng: 2 m', 'Độ dài hàng rào: ? m'],
        'Chu vi khu vườn hình bình hành là:',
        `(${pbA} + ${pbB}) × 2 = ${(pbA + pbB) * 2} (m)`,
        'Độ dài hàng rào cần làm là:',
        `${(pbA + pbB) * 2} − 2 = ${(pbA + pbB) * 2 - 2} (m)`,
        `Đáp số: ${(pbA + pbB) * 2 - 2} m.`,
      ),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tư duy đếm hình & nhận xét):', {
        question: 'Hình vuông có phải là một hình thoi đặc biệt không? Vì sao?',
        answer: 'Có, vì hình vuông có 2 cặp cạnh đối diện song song và 4 cạnh bằng nhau (ngoài ra còn có 4 góc vuông).',
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 7: ÔN TẬP HỌC KÌ 1 (BÀI 33–37)
  // =========================================================================
  const bigA = rng.int(250000, 650000), bigB = rng.int(120000, 240000)
  const milNum = rng.int(12, 85) * 1000000 + rng.int(120, 840) * 1000 + rng.int(15, 95)

  if (goal === 'kp') {
    return [
      mk('discovery', 'Khám phá · Hệ thống hóa kiến thức trọng tâm Học kì I:', {
        badge: 'TỔNG HỢP HK I',
        exampleTitle: '4 trụ cột kiến thức Học kì I – Toán 4 KNTT',
        steps: [
          '1. Số tự nhiên đến lớp triệu: Đọc – viết – phân lớp – so sánh – làm tròn đến hàng trăm nghìn.',
          '2. Phép cộng, trừ nhiều chữ số: Tính chất giao hoán, kết hợp; bài toán Tổng – Hiệu & 3 bước tính.',
          '3. Đơn vị đo đại lượng: Yến, tạ, tấn (×10) · m², dm², cm², mm² (×100) · Giây, phút, thế kỉ.',
          '4. Hình học: Đo góc (°), góc nhọn/vuông/tù/bẹt, vuông góc, song song, hình bình hành, hình thoi.',
        ],
        formula: 'Ôn chắc quy tắc → Làm bài chuẩn xác → Kiểm tra lại kết quả!',
        blanks: [
          { pre: 'Số liền sau của 999 999 là:', post: '', ans: '1 000 000' },
          { pre: '1 tấn 2 tạ bằng:', post: 'kg', ans: '1 200' },
        ],
      }),
      mk('placeclass', 'Hoàn thành bảng Hàng và Lớp (Lớp triệu – Lớp nghìn – Lớp đơn vị):', {
        rows: [
          { num: String(milNum), hide: 'read', read: readNumberVi(milNum) },
          { num: String(rng.int(2, 9) * 1000000 + rng.int(50, 450) * 1000 + 305), hide: 'digits', read: '' },
        ],
      }),
      mk('truefalse', 'Kiểm tra nhanh kiến thức HK I — Đúng ghi Đ, sai ghi S:', {
        items: [
          { text: 'Góc tù lớn hơn góc vuông và bé hơn góc bẹt.', v: true },
          { text: '3 m² 5 dm² bằng 35 dm².', v: false },
          { text: 'Hình thoi có hai cặp cạnh đối diện song song và bốn cạnh bằng nhau.', v: true },
        ],
      }),
    ]
  }

  if (goal === 'hd') {
    return [
      mk('vertical', 'Đặt tính rồi tính (Ôn tập HK I):', {
        items: [
          { a: String(bigA), b: String(bigB), op: '+' },
          { a: String(bigA + 150000), b: String(bigB), op: '−' },
          { a: String(rng.int(1200000, 3500000)), b: String(rng.int(240000, 850000)), op: '+' },
        ],
      }),
      mk('unitconv4', 'Đổi đơn vị đo khối lượng, diện tích và thời gian:', {
        items: [
          { label: 'a)', left: '4 tấn 5 tạ', ans: '4 500', unit: 'kg' },
          { label: 'b)', left: '6 m² 15 dm²', ans: '615', unit: 'dm²' },
          { label: 'c)', left: '3 phút 20 giây', ans: '200', unit: 'giây' },
          { label: 'd)', left: 'Năm 1975 thuộc thế kỉ', ans: 'XX', unit: '' },
        ],
      }),
      makeWordSumDiff(rng, false),
    ]
  }

  // lt (Ôn tập HK1 tổng hợp nâng cao)
  return [
    mk('convenient', 'Tính bằng cách thuận tiện nhất (Ôn tập HK I):', {
      items: [
        { label: 'a)', expr: '4 360 + 2 180 + 640 + 820', step1: '(4 360 + 640) + (2 180 + 820)', step2: '5 000 + 3 000', step3: '8 000' },
        { label: 'b)', expr: '12 500 + 8 450 + 7 500 + 1 550', step1: '(12 500 + 7 500) + (8 450 + 1 550)', step2: '20 000 + 10 000', step3: '30 000' },
      ],
    }),
    mk('g4_balance', 'So sánh tổng hợp đại lượng và số đo (điền >, <, =):', {
      items: [
        { left: '2 tấn 50 kg', right: '2 500 kg', sym: '<' },
        { left: '4 m² 8 dm²', right: '408 dm²', sym: '=' },
        { left: '2 góc vuông', right: '180°', sym: '=' },
        { left: '3 phút 10 giây', right: '185 giây', sym: '>' },
      ],
    }),
    makeWordSumDiff(rng, true),
    mk('g4_crossword', 'Trò chơi giải ô chữ cuối kì — Tìm từ khóa Toán 4:', {
      items: [
        { letter: 'T', expr: '250 + 750', ans: '1 000' },
        { letter: 'O', expr: '1 800 − 600', ans: '1 200' },
        { letter: 'Á', expr: '400 × 4', ans: '1 600' },
        { letter: 'N', expr: '3 600 : 2', ans: '1 800' },
        { letter: '4', expr: '(1 000 + 1 000) : 1', ans: '2 000' },
      ],
    }),
  ]
}
