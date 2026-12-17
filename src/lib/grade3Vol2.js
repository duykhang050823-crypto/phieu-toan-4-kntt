// Kho sinh bài tập động chuẩn SGK Toán 3 – Kết nối tri thức với cuộc sống (Tập 2: 9 Chủ đề – 37 Bài, Bài 45–81)
// Ngữ cảnh thực tế Việt Nam (Phan-xi-păng, Cầu Cần Thơ, Mỹ Đình, trại hè, mua sắm, nông sản, giao thông...).
import { makeRng } from './rng'
import { uid } from './id'

const blk = (type, prompt, extra = {}) => ({ id: uid(), type, prompt, icon: null, style: {}, ...extra })

// Làm tròn chuẩn SGK: chữ số hàng xét < 5 làm tròn xuống, >= 5 làm tròn lên
export function roundSgk(n, unit) {
  const rem = n % unit
  return rem >= unit / 2 ? n - rem + unit : n - rem
}

const fmtSp = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

const ROMAN_20 = [
  '', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
  'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX',
]

const fillEqs = (prompt, list) => blk('fill', prompt, {
  items: list.map(([left, ans, unit = '']) => ({ k: 'eq', left, ans: String(ans), unit })),
})
const fillBlanks = (prompt, list) => blk('fill', prompt, {
  items: list.map(([pre, ans, post]) => ({ k: 'eq2', pre, ans: String(ans), post })),
})
const vertBlock = (prompt, list) => blk('vertical', prompt, {
  items: list.map(([a, op, b]) => ({ a: String(a), op, b: String(b) })),
})
const longDiv = (prompt, list) => blk('longdiv', prompt, {
  items: list.map(([dividend, divisor]) => ({ dividend: String(dividend), divisor: String(divisor) })),
})
const exprBlk = (prompt, list) => blk('expr', prompt, {
  items: list.map((expr, i) => ({ label: `${String.fromCharCode(97 + i)})`, expr })),
})
const cmpBlk = (prompt, list) => blk('compare', prompt, {
  items: list.map(([l, r]) => ({ l: String(l), r: String(r) })),
})
const tfBlk = (prompt, list) => blk('truefalse', prompt, {
  items: list.map(([text, v]) => ({ text, v })),
})
const matchBlk = (prompt, pairs, rng) => {
  const order = rng.shuffle(pairs.map((_, i) => i))
  return blk('match', prompt, {
    left: pairs.map(([l]) => ({ icon: null, label: l })),
    right: order.map((idx) => ({ icon: null, label: pairs[idx][1] })),
    map: pairs.map((_, i) => order.indexOf(i)),
  })
}
const mcqBlk = (prompt, question, options, correct) => blk('mcq', prompt, {
  shape: 'cloud',
  question,
  options: options.map((text, i) => ({ key: String.fromCharCode(65 + i), text })),
  correct,
})
const vizRow = (prompt, items) => blk('vizrow', prompt, { items })
const word1 = (text, sum, stmt, calc, finalAns) => blk('word', 'Giải bài toán sau:', {
  steps: 1, lines: 4, sumLines: 3, text, sum, solutionStatement: stmt, calculation: calc, finalAnswer: finalAns,
})
const word2 = (text, sum, stmt1, calc1, stmt2, calc2, finalAns, diagram) => blk('word', 'Giải bài toán sau (2 bước tính):', {
  steps: 2, lines: 6, sumLines: 3, showDiagram: !!diagram, diagram, text, sum,
  solutionStatement: stmt1, calculation: calc1, solutionStatement2: stmt2, calculation2: calc2, finalAnswer: finalAns,
})

const DAYS_IN_MONTH = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

export function generateGrade3Vol2(kind, goal, seed) {
  const rng = makeRng(seed)

  // ===== CHỦ ĐỀ 8: CÁC SỐ ĐẾN 10 000 (Bài 45 – 49) =====
  if (kind === 'g3v2_num10k') {
    const nums = Array.from({ length: 4 }, () => rng.int(1234, 9876))
    const b1 = fillBlanks('Phân tích các số có 4 chữ số thành tổng nghìn, trăm, chục, đơn vị:', nums.map((n) => {
      const th = Math.floor(n / 1000) * 1000
      const h = Math.floor((n % 1000) / 100) * 100
      const t = Math.floor((n % 100) / 10) * 10
      const u = n % 10
      return [`${fmtSp(n)} = ${fmtSp(th)} +`, h, `+ ${t} + ${u}`]
    }))
    const st = rng.int(2, 7) * 1000 + rng.int(1, 5) * 100
    const b2 = blk('fill', 'Điền số thích hợp vào dãy số (tăng dần 100 đơn vị):', {
      items: [{
        k: 'cells',
        cells: [
          { t: fmtSp(st) }, { t: fmtSp(st + 100) }, { a: fmtSp(st + 200) },
          { t: fmtSp(st + 300) }, { a: fmtSp(st + 400) }, { t: fmtSp(st + 500) },
        ],
      }],
    })
    const b3 = mcqBlk(
      'Khoanh vào chữ đặt trước câu trả lời đúng:',
      `Đỉnh Phan-xi-păng (Lào Cai) cao 3 143 m. Chữ số 1 trong số 3 143 thuộc hàng nào?`,
      ['Hàng nghìn', 'Hàng trăm', 'Hàng chục', 'Hàng đơn vị'],
      1,
    )
    return [b1, b2, b3]
  }

  if (kind === 'g3v2_cmp10k') {
    const a1 = rng.int(2100, 8900), a2 = rng.int(2100, 8900)
    const b1 = cmpBlk('Điền dấu >, <, = thích hợp:', [
      [a1, a2],
      [rng.int(4000, 9990), rng.int(4000, 9990)],
      [`${Math.floor(a1 / 1000) * 1000} + ${a1 % 1000}`, a1],
      [9999, 10000],
    ])
    const mts = rng.shuffle([
      ['Phan-xi-păng', 3143], ['Pu Ta Leng', 3049], ['Pu Si Lung', 3083], ['Bạch Mộc Lương Tử', 3046],
    ])
    const maxMt = [...mts].sort((x, y) => y[1] - x[1])[0]
    const b2 = blk('statstable', 'Quan sát chiều cao các đỉnh núi Việt Nam rồi trả lời:', {
      headers: ['Đỉnh núi', ...mts.map((m) => m[0])],
      rows: [['Chiều cao (m)', ...mts.map((m) => fmtSp(m[1]))]],
      questions: [
        { q: 'Đỉnh núi nào cao nhất trong bảng trên?', ans: `${maxMt[0]} (${fmtSp(maxMt[1])} m)` },
        { q: 'Viết số lớn nhất có 4 chữ số khác nhau:', ans: '9 876' },
      ],
    })
    return [b1, b2]
  }

  if (kind === 'g3v2_roman') {
    const picked = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 19, 20]).slice(0, 6)
    const h1 = rng.int(1, 12), m1 = rng.pick([0, 15, 30, 45])
    const h2 = rng.int(1, 12), m2 = rng.pick([10, 20, 25, 40, 50])
    const b1 = vizRow('Xem đồng hồ mặt số La Mã rồi viết giờ thích hợp:', [
      { vizType: 'clock', h: 150, params: { hour: h1, minute: m1, roman: true, showNumbers: true, showAnswerBox: true }, caption: 'Đồng hồ A' },
      { vizType: 'clock', h: 150, params: { hour: h2, minute: m2, roman: true, showNumbers: true, showAnswerBox: true }, caption: 'Đồng hồ B' },
    ])
    const b2 = matchBlk(
      'Nối mỗi số La Mã với số tự nhiên tương ứng:',
      picked.slice(0, 4).map((n) => [ROMAN_20[n], String(n)]),
      rng,
    )
    const b3 = fillEqs('Viết các số La Mã sau thành số tự nhiên:', picked.slice(0, 4).map((n) => [`Số La Mã ${ROMAN_20[n]}`, n]))
    return [b1, b2, b3]
  }

  if (kind === 'g3v2_round10_100') {
    const n1 = rng.int(121, 989), n2 = rng.int(1211, 8989), n3 = rng.int(1234, 9467), n4 = rng.int(2150, 9649)
    const b1 = fillEqs('Làm tròn các số sau đến hàng chục (quy tắc < 5 xuống, ≥ 5 lên):', [
      [`Làm tròn ${n1} đến hàng chục`, roundSgk(n1, 10)],
      [`Làm tròn ${n2} đến hàng chục`, roundSgk(n2, 10)],
      [`Làm tròn ${n3} đến hàng chục`, roundSgk(n3, 10)],
      [`Làm tròn ${n4} đến hàng chục`, roundSgk(n4, 10)],
    ])
    const b2 = fillEqs('Làm tròn các số sau đến hàng trăm:', [
      [`Làm tròn ${n1} đến hàng trăm`, roundSgk(n1, 100)],
      [`Làm tròn ${n2} đến hàng trăm`, roundSgk(n2, 100)],
      [`Làm tròn ${n3} đến hàng trăm`, roundSgk(n3, 100)],
      [`Làm tròn ${n4} đến hàng trăm`, roundSgk(n4, 100)],
    ])
    const b3 = tfBlk('Đúng ghi Đ, sai ghi S:', [
      ['Khi làm tròn đến hàng chục, nếu chữ số hàng đơn vị là 5 thì ta làm tròn lên.', true],
      [`Làm tròn số ${n2} đến hàng trăm ta được ${roundSgk(n2, 100)}.`, true],
      ['Làm tròn số 2 438 đến hàng trăm ta được 2 500.', false],
    ])
    return [b1, b2, b3]
  }

  if (kind === 'g3v2_ch8_rev') {
    const n1 = rng.int(2341, 8765), n2 = rng.int(1456, 9234), rm = rng.int(4, 19)
    return [
      fillEqs('Làm tròn và viết số thích hợp:', [
        [`Làm tròn ${n1} đến hàng chục`, roundSgk(n1, 10)],
        [`Làm tròn ${n2} đến hàng trăm`, roundSgk(n2, 100)],
        [`Số La Mã ${ROMAN_20[rm]} là số`, rm],
        [`Số liền sau của ${n1}`, n1 + 1],
      ]),
      cmpBlk('So sánh các số (>, <, =):', [[n1, n2], [roundSgk(n1, 100), n1], [9999, 10000], [n2, n2 - 100]]),
      vizRow('Xem đồng hồ mặt số La Mã:', [
        { vizType: 'clock', h: 145, params: { hour: rng.int(1, 12), minute: rng.pick([15, 20, 35, 45]), roman: true, showNumbers: true, showAnswerBox: true }, caption: 'Giờ khởi hành trại hè' },
      ]),
    ]
  }

  // ===== CHỦ ĐỀ 9: CHU VI, DIỆN TÍCH (Bài 50 – 53) =====
  if (kind === 'g3v2_perimeter') {
    const a = rng.int(5, 14), b = rng.int(4, 11), c = rng.int(5, 13), sq = rng.int(6, 15)
    const b1 = fillEqs('Tính chu vi các hình sau (Số ?):', [
      [`Hình tam giác các cạnh ${a} cm, ${b} cm, ${c} cm`, a + b + c, 'cm'],
      [`Hình chữ nhật dài ${a + 4} cm, rộng ${b} cm`, (a + 4 + b) * 2, 'cm'],
      [`Hình vuông cạnh ${sq} cm`, sq * 4, 'cm'],
      [`Hình tứ giác các cạnh ${a}, ${b}, ${c}, ${sq} cm`, a + b + c + sq, 'cm'],
    ])
    const b2 = vizRow('Quan sát kích thước hình trên lưới ô vuông 1 cm²:', [
      { vizType: 'areaGrid', h: 145, params: { shape: 'rect', w: rng.int(4, 6), h: rng.int(2, 4) }, caption: 'Tính chu vi hình chữ nhật' },
      { vizType: 'areaGrid', h: 145, params: { shape: 'square', w: 4, h: 4 }, caption: 'Tính chu vi hình vuông' },
    ])
    const len = rng.int(18, 35), wid = rng.int(10, 17)
    const b3 = word1(
      `Một mảnh vườn hình chữ nhật có chiều dài ${len} m, chiều rộng ${wid} m. Bác nông dân muốn rào xung quanh mảnh vườn. Hỏi hàng rào dài bao nhiêu mét?`,
      [`Chiều dài: ${len} m`, `Chiều rộng: ${wid} m`, `Chu vi (hàng rào): ? m`],
      'Chu vi mảnh vườn (độ dài hàng rào) là:',
      `(${len} + ${wid}) × 2 = ${(len + wid) * 2} (m)`,
      `Đáp số: ${(len + wid) * 2} m.`,
    )
    return [b1, b2, b3]
  }

  if (kind === 'g3v2_area_cm2') {
    const w1 = rng.int(4, 6), h1 = rng.int(3, 4)
    const b1 = vizRow('Đếm số ô vuông 1 cm² để tìm diện tích mỗi hình:', [
      { vizType: 'areaGrid', h: 150, params: { shape: 'rect', w: w1, h: h1 }, caption: 'Hình A (1 ô = 1 cm²)' },
      { vizType: 'areaGrid', h: 150, params: { shape: 'L', w: 5, h: 4, cutW: rng.int(1, 2), cutH: rng.int(1, 2) }, caption: 'Hình B (ghép chữ L)' },
    ])
    const x = rng.int(15, 48), y = rng.int(12, 36)
    const b2 = fillEqs('Tính theo đơn vị xăng-ti-mét vuông (cm²):', [
      [`${x} cm² + ${y} cm²`, x + y, 'cm²'],
      [`${x + y} cm² − ${y} cm²`, x, 'cm²'],
      [`${rng.int(8, 24)} cm² × 3`, 0, 'cm²'],
      [`${rng.int(6, 18) * 4} cm² : 4`, 0, 'cm²'],
    ].map(([l, v, u]) => {
      if (v) return [l, v, u]
      const m = l.match(/(\d+)\D+([×:])\s*(\d+)/)
      return [l, m[2] === '×' ? Number(m[1]) * Number(m[3]) : Number(m[1]) / Number(m[3]), u]
    }))
    return [b1, b2]
  }

  if (kind === 'g3v2_area_rect' || kind === 'g3v2_ch9_rev') {
    const w = rng.int(5, 7), h = rng.int(3, 4), cutW = rng.int(2, 3), cutH = rng.int(1, 2)
    const b1 = vizRow('Tính diện tích hình ghép chữ L và hình chữ H (1 ô = 1 cm²):', [
      { vizType: 'areaGrid', h: 155, params: { shape: 'L', w, h, cutW, cutH }, caption: 'Hình ghép chữ L' },
      { vizType: 'areaGrid', h: 155, params: { shape: 'H', w: 5, h: 5 }, caption: 'Hình ghép chữ H' },
    ])
    const L = rng.int(9, 18), W = rng.int(4, 8), S = rng.int(6, 12)
    const b2 = fillEqs('Tính diện tích hình chữ nhật, hình vuông (Số ?):', [
      [`Hình CN dài ${L} cm, rộng ${W} cm → S =`, L * W, 'cm²'],
      [`Hình vuông cạnh ${S} cm → S =`, S * S, 'cm²'],
      [`Hình CN dài ${L + 2} cm, rộng ${W} cm → P =`, (L + 2 + W) * 2, 'cm'],
      [`Hình vuông cạnh ${S} cm → P =`, S * 4, 'cm'],
    ])
    const b3 = word1(
      `Một tấm bìa hình chữ nhật có chiều dài ${L} cm, chiều rộng ${W} cm. Tính diện tích và chu vi tấm bìa đó.`,
      [`Chiều dài: ${L} cm`, `Chiều rộng: ${W} cm`, `Diện tích: ? cm²`],
      'Diện tích tấm bìa hình chữ nhật là:',
      `${L} × ${W} = ${L * W} (cm²)`,
      `Đáp số: ${L * W} cm².`,
    )
    return [b1, b2, b3]
  }

  // ===== CHỦ ĐỀ 10: CỘNG, TRỪ, NHÂN, CHIA TRONG PHẠM VI 10 000 (Bài 54 – 58) =====
  if (kind === 'g3v2_add10k') {
    const pairs = Array.from({ length: 4 }, () => [rng.int(1235, 5480), '+', rng.int(1145, 4290)])
    const v1 = rng.int(2350, 4850), v2 = rng.int(1420, 3980)
    return [
      vertBlock('Đặt tính rồi tính:', pairs),
      fillEqs('Tính nhẩm (tròn nghìn, tròn trăm):', [
        [`${rng.int(2, 5) * 1000} + ${rng.int(1, 4) * 1000}`, 0],
        [`${rng.int(3, 6) * 1000} + ${rng.int(2, 8) * 100}`, 0],
        [`${rng.int(4, 7) * 1000} + ${rng.int(1, 2) * 1000}`, 0],
        [`${rng.int(2, 4) * 1000} + 5 000`, 0],
      ].map(([l]) => {
        const m = l.replace(/\s+/g, '').match(/(\d+)\+(\d+)/)
        return [l, Number(m[1]) + Number(m[2])]
      })),
      word1(
        `Vụ mùa năm nay, xã A thu hoạch được ${fmtSp(v1)} kg thóc, xã B thu hoạch được ${fmtSp(v2)} kg thóc. Hỏi cả hai xã thu hoạch được tất cả bao nhiêu ki-lô-gam thóc?`,
        [`Xã A: ${fmtSp(v1)} kg`, `Xã B: ${fmtSp(v2)} kg`, `Cả hai xã: ? kg`],
        'Số ki-lô-gam thóc cả hai xã thu hoạch được là:',
        `${v1} + ${v2} = ${v1 + v2} (kg)`,
        `Đáp số: ${fmtSp(v1 + v2)} kg thóc.`,
      ),
    ]
  }

  if (kind === 'g3v2_sub10k') {
    const pairs = Array.from({ length: 4 }, () => {
      const a = rng.int(4500, 9850), b = rng.int(1235, a - 450)
      return [a, '−', b]
    })
    const total = rng.int(5200, 8900), sold = rng.int(1650, 4100)
    return [
      vertBlock('Đặt tính rồi tính:', pairs),
      cmpBlk('Điền dấu >, <, = thích hợp:', [
        [`${pairs[0][0]} − 1000`, `${pairs[0][0] - 1000}`],
        [`8000 − 3000`, `4500`],
        [`${total} − ${sold}`, `${total - sold + 100}`],
        [`9000 − 4000`, `5000`],
      ]),
      word1(
        `Một kho nông sản có ${fmtSp(total)} kg cà phê. Người ta đã xuất đi ${fmtSp(sold)} kg cà phê. Hỏi trong kho còn lại bao nhiêu ki-lô-gam cà phê?`,
        [`Có: ${fmtSp(total)} kg`, `Xuất đi: ${fmtSp(sold)} kg`, `Còn lại: ? kg`],
        'Số ki-lô-gam cà phê còn lại trong kho là:',
        `${total} − ${sold} = ${total - sold} (kg)`,
        `Đáp số: ${fmtSp(total - sold)} kg cà phê.`,
      ),
    ]
  }

  if (kind === 'g3v2_mul4x1') {
    const pairs = [
      [rng.int(1123, 3214), '×', 2],
      [rng.int(1205, 3124), '×', 3],
      [rng.int(1108, 2345), '×', 4],
      [rng.int(1045, 1925), '×', 5],
    ]
    const per = rng.int(1250, 2350), k = rng.int(3, 4)
    return [
      vertBlock('Đặt tính rồi tính:', pairs),
      fillEqs('Tính nhẩm:', [
        [`${rng.int(1, 3) * 1000} × 3`, 0], [`${rng.int(1, 2) * 1000} × 4`, 0],
        [`2 000 × ${rng.int(2, 4)}`, 0], [`1 500 × 2`, 3000],
      ].map(([l, v]) => {
        if (v) return [l, v]
        const m = l.replace(/\s+/g, '').match(/(\d+)×(\d+)/)
        return [l, Number(m[1]) * Number(m[2])]
      })),
      word1(
        `Mỗi xe tải chở được ${fmtSp(per)} kg gạo. Hỏi ${k} xe tải như thế chở được tất cả bao nhiêu ki-lô-gam gạo?`,
        [`1 xe tải: ${fmtSp(per)} kg`, `${k} xe tải: ? kg`, ''],
        `Số ki-lô-gam gạo ${k} xe tải chở được là:`,
        `${per} × ${k} = ${per * k} (kg)`,
        `Đáp số: ${fmtSp(per * k)} kg gạo.`,
      ),
    ]
  }

  if (kind === 'g3v2_div4x1' || kind === 'g3v2_ch10_rev') {
    const mk4 = (d, rem) => {
      const q = rng.int(1025, Math.min(2450, Math.floor(9600 / d)))
      const r = rem ? rng.int(1, d - 1) : 0
      return [Math.min(9999, q * d + r), d]
    }
    const d1 = rng.int(3, 5), q1 = rng.int(1120, 1850)
    return [
      longDiv('Đặt tính rồi tính (chia số có 4 chữ số cho số có 1 chữ số):', [
        mk4(2, false), mk4(3, false), mk4(4, true), mk4(5, true),
      ]),
      exprBlk('Tính giá trị của biểu thức:', [
        `${rng.int(1200, 3500)} + ${rng.int(1050, 1800)} × 3`,
        `(${rng.int(4200, 6800)} − ${rng.int(1200, 2200)}) : 4`,
      ]),
      word1(
        `Một đội xe chở ${fmtSp(d1 * q1)} kg cam chia đều lên ${d1} xe tải. Hỏi mỗi xe tải chở bao nhiêu ki-lô-gam cam?`,
        [`Tổng số cam: ${fmtSp(d1 * q1)} kg`, `Chia đều: ${d1} xe`, `Mỗi xe: ? kg`],
        'Số ki-lô-gam cam mỗi xe tải chở là:',
        `${d1 * q1} : ${d1} = ${q1} (kg)`,
        `Đáp số: ${fmtSp(q1)} kg cam.`,
      ),
    ]
  }

  // ===== CHỦ ĐỀ 11: CÁC SỐ ĐẾN 100 000 (Bài 59 – 62) =====
  if (kind === 'g3v2_num100k' || kind === 'g3v2_cmp100k') {
    const nums = Array.from({ length: 4 }, () => rng.int(12345, 96543))
    const b1 = fillBlanks('Phân tích số có 5 chữ số:', nums.slice(0, 3).map((n) => {
      const tt = Math.floor(n / 10000) * 10000
      const th = Math.floor((n % 10000) / 1000) * 1000
      return [`${fmtSp(n)} = ${fmtSp(tt)} +`, th, `+ ${n % 1000}`]
    }))
    const b2 = cmpBlk('So sánh các số trong phạm vi 100 000:', [
      [nums[0], nums[1]], [nums[2], nums[3]], [99999, 100000],
      [40192, rng.int(35000, 55000)],
    ])
    const b3 = mcqBlk(
      'Khoanh vào chữ đặt trước câu trả lời đúng:',
      'Sân vận động quốc gia Mỹ Đình có sức chứa khoảng 40 192 chỗ ngồi. Chữ số 4 trong số 40 192 có giá trị là:',
      ['400', '4 000', '40 000', '40'],
      2,
    )
    return [b1, b2, b3]
  }

  if (kind === 'g3v2_round1k_10k' || kind === 'g3v2_ch11_rev') {
    const n1 = rng.int(12345, 48765), n2 = rng.int(24560, 86420), n3 = rng.int(31200, 79850), n4 = rng.int(15490, 92610)
    return [
      fillEqs('Làm tròn các số sau đến hàng nghìn:', [
        [`Làm tròn ${fmtSp(n1)} đến hàng nghìn`, roundSgk(n1, 1000)],
        [`Làm tròn ${fmtSp(n2)} đến hàng nghìn`, roundSgk(n2, 1000)],
        [`Làm tròn ${fmtSp(n3)} đến hàng nghìn`, roundSgk(n3, 1000)],
        [`Làm tròn ${fmtSp(n4)} đến hàng nghìn`, roundSgk(n4, 1000)],
      ]),
      fillEqs('Làm tròn các số sau đến hàng chục nghìn:', [
        [`Làm tròn ${fmtSp(n1)} đến hàng chục nghìn`, roundSgk(n1, 10000)],
        [`Làm tròn ${fmtSp(n2)} đến hàng chục nghìn`, roundSgk(n2, 10000)],
        [`Làm tròn ${fmtSp(n3)} đến hàng chục nghìn`, roundSgk(n3, 10000)],
        [`Làm tròn ${fmtSp(n4)} đến hàng chục nghìn`, roundSgk(n4, 10000)],
      ]),
      tfBlk('Đúng ghi Đ, sai ghi S:', [
        [`Làm tròn số 40 192 đến hàng chục nghìn ta được 40 000.`, true],
        [`Làm tròn số ${fmtSp(n2)} đến hàng nghìn ta được ${fmtSp(roundSgk(n2, 1000))}.`, true],
        ['Khi làm tròn số 36 400 đến hàng chục nghìn, ta làm tròn xuống thành 30 000.', false],
      ]),
    ]
  }

  // ===== CHỦ ĐỀ 12: CỘNG, TRỪ TRONG PHẠM VI 100 000 (Bài 63 – 65) =====
  if (kind === 'g3v2_add100k' || kind === 'g3v2_sub100k' || kind === 'g3v2_ch12_rev') {
    const isSub = kind === 'g3v2_sub100k'
    const pairs = Array.from({ length: 4 }, (_, i) => {
      const useSub = isSub || (kind === 'g3v2_ch12_rev' && i % 2 === 1)
      if (useSub) {
        const a = rng.int(45000, 96500), b = rng.int(12345, a - 5000)
        return [a, '−', b]
      }
      return [rng.int(14500, 52000), '+', rng.int(12345, 45000)]
    })
    const p1 = rng.int(24500, 48500), p2 = rng.int(13200, 22400)
    return [
      vertBlock('Đặt tính rồi tính:', pairs),
      fillEqs('Tính nhẩm (số tròn chục nghìn, tròn nghìn):', [
        [`${rng.int(2, 5) * 10000} + ${rng.int(1, 4) * 10000}`, 0],
        [`${rng.int(6, 9) * 10000} − ${rng.int(2, 5) * 10000}`, 0],
        [`${rng.int(3, 6) * 10000} + ${rng.int(2, 8) * 1000}`, 0],
        [`${rng.int(5, 8) * 10000} − ${rng.int(1, 4) * 10000}`, 0],
      ].map(([l]) => {
        const m = l.match(/(\d+)\s*([+−])\s*(\d+)/)
        return [l, m[2] === '+' ? Number(m[1]) + Number(m[3]) : Number(m[1]) - Number(m[3])]
      })),
      isSub
        ? word1(
            `Một sân vận động có ${fmtSp(p1)} chỗ ngồi, đã bán ra ${fmtSp(p2)} vé xem bóng đá. Hỏi còn lại bao nhiêu chỗ ngồi chưa bán vé?`,
            [`Tổng chỗ ngồi: ${fmtSp(p1)}`, `Đã bán: ${fmtSp(p2)} vé`, `Còn lại: ? chỗ`],
            'Số chỗ ngồi chưa bán vé là:', `${p1} − ${p2} = ${p1 - p2} (chỗ)`, `Đáp số: ${fmtSp(p1 - p2)} chỗ ngồi.`,
          )
        : word1(
            `Quý I công ty xuất khẩu ${fmtSp(p1)} kg gạo, Quý II xuất khẩu ${fmtSp(p2)} kg gạo. Hỏi cả hai quý công ty xuất khẩu bao nhiêu ki-lô-gam gạo?`,
            [`Quý I: ${fmtSp(p1)} kg`, `Quý II: ${fmtSp(p2)} kg`, `Cả hai quý: ? kg`],
            'Số ki-lô-gam gạo cả hai quý xuất khẩu là:', `${p1} + ${p2} = ${p1 + p2} (kg)`, `Đáp số: ${fmtSp(p1 + p2)} kg gạo.`,
          ),
    ]
  }

  // ===== CHỦ ĐỀ 13: XEM ĐỒNG HỒ, THÁNG – NĂM, TIỀN VIỆT NAM (Bài 66 – 69) =====
  if (kind === 'g3v2_clock_month') {
    const h1 = rng.int(1, 11), m1 = rng.pick([7, 13, 18, 24, 37, 43, 52])
    const h2 = rng.int(1, 11), m2 = rng.pick([47, 50, 53, 55])
    const mo1 = rng.pick([1, 3, 5, 7, 8, 10, 12]), mo2 = rng.pick([4, 6, 9, 11])
    return [
      vizRow('Quan sát đồng hồ (60 vạch chia phút) và ghi giờ, phút chính xác:', [
        { vizType: 'clock', h: 155, params: { hour: h1, minute: m1, roman: false, showNumbers: true, showAnswerBox: true }, caption: 'Đồng hồ A (phút lẻ)' },
        { vizType: 'clock', h: 155, params: { hour: h2, minute: m2, roman: false, showNumbers: true, showAnswerBox: true }, caption: `Đồng hồ B (${h2 + 1} giờ kém ${60 - m2} phút)` },
      ]),
      fillEqs('Điền số ngày của các tháng trong năm:', [
        [`Tháng ${mo1} có`, DAYS_IN_MONTH[mo1], 'ngày'],
        [`Tháng ${mo2} có`, DAYS_IN_MONTH[mo2], 'ngày'],
        ['Tháng 2 (năm không nhuận) có', 28, 'ngày'],
        ['Một năm có tất cả', 12, 'tháng'],
      ]),
      tfBlk('Đúng ghi Đ, sai ghi S:', [
        [`${h2} giờ ${m2} phút còn gọi là ${h2 + 1} giờ kém ${60 - m2} phút.`, true],
        ['Tháng 7 và tháng 8 đều có 31 ngày.', true],
        ['Tháng 6 có 31 ngày.', false],
      ]),
    ]
  }

  if (kind === 'g3v2_calendar_time') {
    const month = rng.pick([3, 5, 6, 9, 10, 11])
    const hi = rng.int(10, 22)
    const startH = rng.int(7, 9), startM = rng.pick([15, 20, 30]), dur = rng.pick([25, 30, 35, 40])
    const endTotal = startH * 60 + startM + dur
    const endH = Math.floor(endTotal / 60), endM = endTotal % 60
    return [
      vizRow('Quan sát tờ lịch tháng và đồng hồ rồi trả lời:', [
        { vizType: 'calendar', h: 175, params: { month, year: 2026, highlightDay: hi }, caption: `Lịch tháng ${month}/2026 (đánh dấu ngày ${hi})` },
        { vizType: 'clock', h: 165, params: { hour: startH, minute: startM, roman: false, showNumbers: true, showAnswerBox: true }, caption: 'Giờ bắt đầu tiết học' },
      ]),
      word1(
        `Tiết học Toán bắt đầu lúc ${startH} giờ ${startM} phút và kéo dài ${dur} phút. Hỏi tiết học Toán kết thúc lúc mấy giờ mấy phút?`,
        [`Bắt đầu: ${startH} giờ ${startM} phút`, `Kéo dài: ${dur} phút`, `Kết thúc: ? giờ ? phút`],
        'Tiết học Toán kết thúc lúc:',
        `${startH} giờ ${startM} phút + ${dur} phút = ${endH} giờ ${endM} phút`,
        `Đáp số: ${endH} giờ ${endM} phút.`,
      ),
    ]
  }

  if (kind === 'g3v2_money' || kind === 'g3v2_ch13_rev') {
    const setA = [rng.pick([20000, 50000, 100000]), rng.pick([10000, 20000]), rng.pick([2000, 5000])]
    const setB = [rng.pick([50000, 100000, 200000]), rng.pick([20000, 50000]), rng.pick([1000, 2000, 5000])]
    const price1 = rng.pick([12000, 15000, 18000, 22000]), price2 = rng.pick([8000, 10000, 14000, 16000])
    const paid = 50000
    return [
      vizRow('Tính tổng số tiền trong mỗi ví sau (Tiền Việt Nam):', [
        { vizType: 'vnMoney', h: 125, params: { bills: setA }, caption: 'Ví tiền A' },
        { vizType: 'vnMoney', h: 125, params: { bills: setB }, caption: 'Ví tiền B' },
      ]),
      word2(
        `An đi nhà sách mua 1 quyển truyện giá ${fmtSp(price1)} đồng và 1 hộp bút màu giá ${fmtSp(price2)} đồng. An đưa cho cô bán hàng tờ tiền ${fmtSp(paid)} đồng. Hỏi cô bán hàng phải trả lại An bao nhiêu tiền?`,
        [`Truyện: ${fmtSp(price1)} đ`, `Bút màu: ${fmtSp(price2)} đ`, `Đưa ${fmtSp(paid)} đ · Trả lại: ? đ`],
        'Tổng số tiền An mua truyện và bút màu là:', `${price1} + ${price2} = ${price1 + price2} (đồng)`,
        'Số tiền cô bán hàng phải trả lại An là:', `${paid} − ${price1 + price2} = ${paid - price1 - price2} (đồng)`,
        `Đáp số: ${fmtSp(paid - price1 - price2)} đồng.`,
      ),
    ]
  }

  // ===== CHỦ ĐỀ 14: NHÂN, CHIA TRONG PHẠM VI 100 000 (Bài 70 – 72) =====
  if (kind === 'g3v2_mul5x1') {
    const pairs = [
      [rng.int(11234, 32145), '×', 2],
      [rng.int(12045, 31214), '×', 3],
      [rng.int(10524, 23145), '×', 4],
      [rng.int(10234, 18456), '×', 5],
    ]
    const per = rng.int(12500, 21500), k = rng.int(3, 4)
    return [
      vertBlock('Đặt tính rồi tính (nhân số có 5 chữ số với số có 1 chữ số):', pairs),
      word1(
        `Mỗi thùng hàng chứa ${fmtSp(per)} chiếc khẩu trang y tế. Hỏi ${k} thùng hàng như thế chứa tất cả bao nhiêu chiếc khẩu trang?`,
        [`1 thùng: ${fmtSp(per)} chiếc`, `${k} thùng: ? chiếc`, ''],
        `Số chiếc khẩu trang trong ${k} thùng là:`,
        `${per} × ${k} = ${per * k} (chiếc)`,
        `Đáp số: ${fmtSp(per * k)} chiếc.`,
      ),
    ]
  }

  if (kind === 'g3v2_div5x1' || kind === 'g3v2_ch14_rev') {
    const mk5 = (d, rem) => {
      const q = rng.int(10250, Math.min(24500, Math.floor(96000 / d)))
      const r = rem ? rng.int(1, d - 1) : 0
      return [Math.min(99999, q * d + r), d]
    }
    const d1 = rng.int(3, 5), q1 = rng.int(11200, 18500)
    return [
      longDiv('Đặt tính rồi tính (chia số có 5 chữ số cho số có 1 chữ số):', [
        mk5(2, false), mk5(3, false), mk5(4, true), mk5(5, true),
      ]),
      exprBlk('Tính giá trị của biểu thức:', [
        `${rng.int(12000, 25000)} + ${rng.int(10200, 15400)} × 3`,
        `(${rng.int(42000, 68000)} − ${rng.int(12000, 22000)}) : 4`,
      ]),
      word1(
        `Một nhà máy sản xuất được ${fmtSp(d1 * q1)} lít nước khoáng, đóng đều vào ${d1} bồn chứa lớn. Hỏi mỗi bồn chứa bao nhiêu lít nước khoáng?`,
        [`Tổng: ${fmtSp(d1 * q1)} l`, `Đóng đều: ${d1} bồn`, `Mỗi bồn: ? l`],
        'Số lít nước khoáng trong mỗi bồn là:',
        `${d1 * q1} : ${d1} = ${q1} (l)`,
        `Đáp số: ${fmtSp(q1)} lít nước khoáng.`,
      ),
    ]
  }

  // ===== CHỦ ĐỀ 15: THỐNG KÊ & XÁC SUẤT (Bài 73 – 75) =====
  if (kind === 'g3v2_stats_table' || kind === 'g3v2_stats_exp') {
    const vals = [rng.int(18, 35), rng.int(22, 42), rng.int(16, 38), rng.int(25, 48)]
    const sum = vals.reduce((a, b) => a + b, 0)
    const maxV = Math.max(...vals), maxIdx = vals.indexOf(maxV)
    const minV = Math.min(...vals), minIdx = vals.indexOf(minV)
    const topics = [
      { row: 'Số cây xanh trồng được', cols: ['Lớp 3A', 'Lớp 3B', 'Lớp 3C', 'Lớp 3D'], u: 'cây' },
      { row: 'Số quyển sách quyên góp', cols: ['Tổ 1', 'Tổ 2', 'Tổ 3', 'Tổ 4'], u: 'quyển' },
      { row: 'Số học sinh tham gia trại hè', cols: ['Đội Sao', 'Đội Mây', 'Đội Nắng', 'Đội Gió'], u: 'HS' },
    ]
    const tp = rng.pick(topics)
    return [
      blk('statstable', 'Quan sát bảng số liệu thống kê sau rồi trả lời câu hỏi:', {
        headers: ['Đơn vị', ...tp.cols],
        rows: [[tp.row, ...vals.map(String)]],
        questions: [
          { q: `Đơn vị nào có số lượng nhiều nhất?`, ans: `${tp.cols[maxIdx]} (${maxV} ${tp.u})` },
          { q: `Đơn vị nhiều nhất hơn đơn vị ít nhất bao nhiêu ${tp.u}?`, ans: `${maxV - minV} ${tp.u}` },
          { q: `Tổng số lượng của cả 4 đơn vị là bao nhiêu?`, ans: `${sum} ${tp.u}` },
        ],
        prob: {
          text: 'Trong hộp có 4 thẻ số chẵn và 2 thẻ số lẻ. Lấy ngẫu nhiên 1 thẻ. Khả năng lấy được thẻ số 0 là:',
          answer: 'Không thể',
        },
      }),
    ]
  }

  if (kind === 'g3v2_probability') {
    const scenarios = rng.shuffle([
      { text: 'Gieo một con xúc xắc 6 mặt (1 đến 6 chấm). Khả năng mặt xuất hiện có số chấm nhỏ hơn 7 là:', answer: 'Chắc chắn' },
      { text: 'Trong túi có 5 quả bóng đỏ và 3 quả bóng xanh. Lấy ngẫu nhiên 1 quả. Khả năng lấy được bóng xanh là:', answer: 'Có thể' },
      { text: 'Trong hộp chỉ có toàn bi màu vàng. Lấy ngẫu nhiên 1 viên bi. Khả năng lấy được bi màu tím là:', answer: 'Không thể' },
    ])
    return [
      blk('statstable', 'Đánh dấu ✓ vào khả năng xảy ra của sự kiện (Chắc chắn / Có thể / Không thể):', {
        headers: ['Sự kiện', 'Số lượng mẫu'],
        rows: [['Túi bi thực hành', '5 bi đỏ, 3 bi xanh']],
        questions: [
          { q: 'Lấy ngẫu nhiên 1 viên bi trong túi có 5 bi đỏ và 3 bi xanh, có mấy khả năng màu sắc xảy ra?', ans: '2 khả năng (đỏ hoặc xanh)' },
        ],
        prob: scenarios[0],
      }),
      tfBlk('Đúng ghi Đ, sai ghi S (về khả năng xảy ra của sự kiện):', [
        [scenarios[0].text + ` ${scenarios[0].answer}.`, true],
        ['Khi tung một đồng xu, chắc chắn mặt ngửa sẽ xuất hiện.', false],
        ['Trong hộp chỉ có bút chì, không thể lấy ra được chiếc thước kẻ.', true],
      ]),
    ]
  }

  // ===== CHỦ ĐỀ 16: ÔN TẬP CUỐI NĂM (Bài 76 – 81) =====
  if (kind === 'g3v2_final_nums') {
    const n1 = rng.int(14250, 89650), n2 = rng.int(12345, 95432), rm = rng.int(6, 20)
    return [
      fillEqs('Ôn tập các số đến 100 000 và làm tròn số:', [
        [`Làm tròn ${fmtSp(n1)} đến hàng nghìn`, roundSgk(n1, 1000)],
        [`Làm tròn ${fmtSp(n2)} đến hàng chục nghìn`, roundSgk(n2, 10000)],
        [`Số La Mã ${ROMAN_20[rm]} là`, rm],
        [`Số liền trước của ${fmtSp(n1)}`, n1 - 1],
      ]),
      cmpBlk('So sánh các số:', [[n1, n2], [roundSgk(n1, 1000), n1], [99999, 100000], [n2, n2 + 1000]]),
    ]
  }

  if (kind === 'g3v2_final_addsub') {
    const a1 = rng.int(24500, 56000), b1 = rng.int(12345, 38000)
    const a2 = rng.int(55000, 96000), b2 = rng.int(14500, 42000)
    return [
      vertBlock('Đặt tính rồi tính:', [[a1, '+', b1], [a2, '−', b2], [rng.int(18000, 45000), '+', rng.int(15000, 42000)], [rng.int(62000, 94000), '−', rng.int(21000, 48000)]]),
      exprBlk('Tính giá trị của biểu thức:', [
        `${a1} + ${b1} − 10000`,
        `${a2} − (${b2} + 5000)`,
      ]),
    ]
  }

  if (kind === 'g3v2_final_muldiv') {
    const d = rng.int(3, 6), q = rng.int(10450, 15800), r = rng.int(1, d - 1)
    return [
      vertBlock('Đặt tính rồi tính (phép nhân):', [[rng.int(12045, 24500), '×', 3], [rng.int(11200, 21500), '×', 4], [rng.int(10450, 18900), '×', 5], [rng.int(21500, 42300), '×', 2]]),
      longDiv('Đặt tính rồi tính (phép chia):', [[d * q, d], [d * q + r, d], [48624, 4], [75318, 6]]),
    ]
  }

  if (kind === 'g3v2_final_geomeas') {
    const w = rng.int(5, 7), h = rng.int(3, 4), hr = rng.int(1, 11), mn = rng.pick([17, 23, 38, 46])
    return [
      vizRow('Ôn tập Hình học, Đồng hồ & Tiền Việt Nam:', [
        { vizType: 'areaGrid', h: 140, params: { shape: 'L', w, h, cutW: 2, cutH: 1 }, caption: 'Tính S và P hình chữ L' },
        { vizType: 'clock', h: 140, params: { hour: hr, minute: mn, roman: false, showNumbers: true, showAnswerBox: true }, caption: 'Đọc giờ phút chính xác' },
        { vizType: 'vnMoney', h: 140, params: { bills: [50000, 20000, 10000] }, caption: 'Tính tổng số tiền' },
      ]),
      word1(
        `Một sân chơi hình chữ nhật có chiều dài ${w * 4} m, chiều rộng ${h * 3} m. Tính chu vi và diện tích sân chơi đó.`,
        [`Chiều dài: ${w * 4} m`, `Chiều rộng: ${h * 3} m`, `Diện tích: ? m²`],
        'Diện tích sân chơi hình chữ nhật là:',
        `${w * 4} × ${h * 3} = ${w * 4 * h * 3} (m²)`,
        `Đáp số: ${w * 4 * h * 3} m².`,
      ),
    ]
  }

  if (kind === 'g3v2_final_stats') {
    const v = [rng.int(120, 240), rng.int(150, 280), rng.int(110, 220), rng.int(180, 320)]
    const sum = v.reduce((a, b) => a + b, 0)
    return [
      blk('statstable', 'Bảng thống kê số vé tham quan Bảo tàng trong 4 ngày:', {
        headers: ['Ngày', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'],
        rows: [['Số vé bán ra', ...v.map(String)]],
        questions: [
          { q: 'Tổng số vé bán ra trong cả 4 ngày là bao nhiêu?', ans: `${sum} vé` },
          { q: 'Ngày Chủ nhật bán nhiều hơn hay ít hơn Thứ Năm bao nhiêu vé?', ans: `${Math.abs(v[3] - v[0])} vé` },
        ],
        prob: {
          text: 'Trong hộp có 3 thẻ xanh và 3 thẻ đỏ. Lấy 1 thẻ, khả năng lấy được thẻ đỏ là:',
          answer: 'Có thể',
        },
      }),
    ]
  }

  // g3v2_final_all (Bài 81: Ôn tập chung cuối năm Toán 3)
  const d = rng.int(3, 6), q = rng.int(11200, 15400), r = rng.int(1, d - 1)
  const price = rng.pick([14000, 16000, 18000]), qty = rng.int(2, 4), paid = 100000
  return [
    longDiv('Đặt tính rồi tính (phép chia trong phạm vi 100 000):', [[d * q, d], [d * q + r, d], [rng.int(2400, 8400), 4]]),
    exprBlk('Tính giá trị của biểu thức:', [
      `${rng.int(12500, 24500)} + ${rng.int(1050, 2450)} × 4`,
      `(${rng.int(42000, 64000)} − ${rng.int(12000, 22000)}) : 5`,
    ]),
    vizRow('Quan sát hình và điền số thích hợp:', [
      { vizType: 'areaGrid', h: 130, params: { shape: 'rect', w: rng.int(4, 6), h: rng.int(3, 4) }, caption: 'Diện tích (1 ô = 1 cm²)' },
      { vizType: 'clock', h: 130, params: { hour: rng.int(1, 11), minute: rng.pick([18, 27, 43, 52]), roman: true, showNumbers: true, showAnswerBox: true }, caption: 'Đồng hồ La Mã' },
    ]),
    word2(
      `Mẹ mua ${qty} hộp sữa, mỗi hộp giá ${fmtSp(price)} đồng. Mẹ đưa cho cô thu ngân tờ ${fmtSp(paid)} đồng. Hỏi cô thu ngân phải trả lại mẹ bao nhiêu tiền?`,
      [`Mua: ${qty} hộp × ${fmtSp(price)} đ`, `Đưa: ${fmtSp(paid)} đ`, `Trả lại: ? đ`],
      `Số tiền mẹ mua ${qty} hộp sữa là:`, `${price} × ${qty} = ${price * qty} (đồng)`,
      'Số tiền cô thu ngân phải trả lại mẹ là:', `${paid} − ${price * qty} = ${paid - price * qty} (đồng)`,
      `Đáp số: ${fmtSp(paid - price * qty)} đồng.`,
    ),
  ]
}
