// Kho sinh bài tập động chuẩn SGK Toán 3 – Kết nối tri thức với cuộc sống (Tập 1: 7 Chủ đề – 44 Bài)
// Mỗi bài gồm 3–4 bài tập phân hóa (Nhận biết → Thông hiểu → Vận dụng thực tế),
// kết hợp đầy đủ khung Đặt tính chia cột dọc, Tính giá trị biểu thức, Lời văn 2 bước + Sơ đồ đoạn thẳng, và SVG Toán 3.
import { makeRng } from './rng'
import { uid } from './id'

const blk = (type, prompt, extra = {}) => ({ id: uid(), type, prompt, icon: null, style: {}, ...extra })

const NAMES = ['Minh', 'Lan', 'An', 'Hà', 'Nam', 'Mai', 'Khoa', 'Vy', 'Long', 'Chi', 'Bảo', 'Thư']
const UNITS_OBJ = [
  ['quyển vở', 'quyển'], ['bút chì', 'chiếc'], ['viên bi', 'viên'],
  ['quả cam', 'quả'], ['bông hoa', 'bông'], ['quyển truyện', 'quyển'],
]

/* ---------- Helpers tạo các dạng khối chuẩn ---------- */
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

const mcqBlk = (prompt, question, options, correct) => blk('mcq', prompt, {
  shape: 'cloud',
  question,
  options: options.map((text, i) => ({ key: String.fromCharCode(65 + i), text })),
  correct,
})

const vizRow = (prompt, items) => blk('vizrow', prompt, { items })

const word1 = (text, sum, stmt, calc, finalAns) => blk('word', 'Giải bài toán sau:', {
  steps: 1,
  lines: 4,
  sumLines: 3,
  text,
  sum,
  solutionStatement: stmt,
  calculation: calc,
  finalAnswer: finalAns,
})

const word2 = (text, sum, stmt1, calc1, stmt2, calc2, finalAns, diagram) => blk('word', 'Giải bài toán sau (2 bước tính):', {
  steps: 2,
  lines: 6,
  sumLines: 3,
  showDiagram: !!diagram,
  diagram,
  text,
  sum,
  solutionStatement: stmt1,
  calculation: calc1,
  solutionStatement2: stmt2,
  calculation2: calc2,
  finalAnswer: finalAns,
})

/* ---------- Bộ sinh chung cho bảng nhân/chia n (Bài 4, 5, 6, 9, 10, 11, 12) ---------- */
function genMulDivTable(rng, tables, goal) {
  const t = () => rng.pick(tables)
  const used = new Set()
  const eqs = []
  let guard = 0
  while (eqs.length < 6 && guard++ < 40) {
    const a = t(), b = rng.int(2, 9)
    const isDiv = eqs.length >= 3
    const key = isDiv ? `d_${a * b}_${a}` : `m_${a}_${b}`
    if (used.has(key)) continue
    used.add(key)
    eqs.push(isDiv ? [`${a * b} : ${a}`, b] : [`${a} × ${b}`, a * b])
  }

  const a1 = t(), f1 = rng.int(2, 9)
  const a2 = t(), f2 = rng.int(2, 9)
  const sStart = rng.int(2, 9)
  const mOp = t()
  const dOp = rng.pick(tables.filter((x) => (sStart * mOp) % x === 0).length ? tables.filter((x) => (sStart * mOp) % x === 0) : [mOp])

  const viz = vizRow('Điền số thích hợp vào dấu ?:', [
    { vizType: 'flowCalc', h: 98, params: { mode: 'chain', start: sStart, op1: `× ${mOp}`, op2: `: ${dOp}` } },
    { vizType: 'flowCalc', h: 108, params: { mode: 'triangle', top: a1 * f1, left: a1, right: f1, hide: rng.pick(['top', 'right']) } },
  ])

  const cmp = cmpBlk('Điền dấu >, <, = thích hợp:', [
    [`${a1} × ${f1}`, `${a1} × ${Math.min(10, f1 + rng.pick([-1, 0, 1]))}`],
    [`${a2 * f2} : ${a2}`, `${rng.int(2, 9)}`],
    [`${t()} × ${rng.int(3, 8)}`, `${rng.int(12, 45)}`],
    [`${a1 * rng.int(3, 9)} : ${a1}`, `${a2 * rng.int(2, 8)} : ${a2}`],
  ])

  const nm = rng.pick(NAMES)
  const [obj, unit] = rng.pick(UNITS_OBJ)
  const per = t(), boxes = rng.int(3, 8)
  const isDivWord = rng.int(0, 1) === 1
  const w = isDivWord
    ? word1(
        `${nm} có ${per * boxes} ${obj}, chia đều vào ${per} hộp. Hỏi mỗi hộp có bao nhiêu ${obj}?`,
        [`Có tất cả: ${per * boxes} ${obj}`, `Chia đều: ${per} hộp`, `Mỗi hộp: ? ${obj}`],
        `Số ${obj} trong mỗi hộp là:`,
        `${per * boxes} : ${per} = ${boxes} (${unit})`,
        `Đáp số: ${boxes} ${obj}.`,
      )
    : word1(
        `Mỗi hộp có ${per} ${obj}. Hỏi ${boxes} hộp như thế có tất cả bao nhiêu ${obj}?`,
        [`1 hộp: ${per} ${obj}`, `${boxes} hộp: ? ${obj}`, ''],
        `Số ${obj} trong ${boxes} hộp là:`,
        `${per} × ${boxes} = ${per * boxes} (${unit})`,
        `Đáp số: ${per * boxes} ${obj}.`,
      )

  if (goal === 'kp') return [viz, fillEqs('Tính nhẩm (Số ?):', eqs.slice(0, 4)), w]
  if (goal === 'hd') return [fillEqs('Tính nhẩm:', eqs), viz, cmp]
  return [fillEqs('Tính nhẩm:', eqs), viz, cmp, w]
}

/* ---------- Sinh dữ liệu cho từng bài Tập 1 (Bài 1 → Bài 44) ---------- */
export function generateGrade3Vol1(kind, goal, seed) {
  const rng = makeRng(seed)

  // ===== CHỦ ĐỀ 1: ÔN TẬP VÀ BỔ SUNG (Bài 1 – 8) =====
  if (kind === 'g3_num1000') {
    const nums = Array.from({ length: 4 }, () => rng.int(112, 989))
    const b1 = fillBlanks('Viết số thích hợp thành tổng các trăm, chục, đơn vị:', nums.map((n) => {
      const h = Math.floor(n / 100) * 100, t = Math.floor((n % 100) / 10) * 10, u = n % 10
      return [`${n} = ${h} +`, t, `+ ${u}`]
    }))
    const start = rng.int(2, 7) * 100 + rng.int(1, 5) * 10
    const step = rng.pick([1, 5, 10])
    const b2 = blk('fill', 'Điền số còn thiếu vào dãy số sau:', {
      items: [{
        k: 'cells',
        cells: [
          { t: String(start) }, { t: String(start + step) }, { a: String(start + step * 2) },
          { t: String(start + step * 3) }, { a: String(start + step * 4) }, { t: String(start + step * 5) },
        ],
      }],
    })
    const b3 = cmpBlk('So sánh các số (điền >, <, =):', [
      [rng.int(200, 950), rng.int(200, 950)],
      [`${Math.floor(nums[0] / 100) * 100} + ${nums[0] % 100}`, nums[0]],
      [rng.int(300, 899), rng.int(300, 899)],
      [nums[1], nums[1] + rng.pick([-10, 10, 100])],
    ])
    const p1 = rng.int(240, 480), p2 = rng.int(210, 460)
    const b4 = mcqBlk(
      'Khoanh vào chữ đặt trước câu trả lời đúng:',
      `Số gồm ${Math.floor(nums[2] / 100)} trăm, ${Math.floor((nums[2] % 100) / 10)} chục và ${nums[2] % 10} đơn vị là:`,
      [String(nums[2] + 10), String(nums[2]), String(nums[2] - 10), String(p1 > p2 ? p1 : p2)],
      1,
    )
    return goal === 'kp' ? [b1, b2, b4] : [b1, b2, b3, b4]
  }

  if (kind === 'g3_addsub1000') {
    const a1 = rng.int(235, 589), b1 = rng.int(128, 395)
    const a2 = rng.int(540, 945), b2 = rng.int(156, 428)
    const a3 = rng.int(310, 640), b3 = rng.int(145, 340)
    const a4 = rng.int(620, 980), b4 = rng.int(235, 489)
    const mental = fillEqs('Tính nhẩm:', [
      [`${rng.int(2, 5) * 100} + ${rng.int(1, 4) * 100}`, 0],
      [`${rng.int(6, 9) * 100} − ${rng.int(2, 5) * 100}`, 0],
      [`${rng.int(3, 6) * 100} + ${rng.int(2, 9) * 10}`, 0],
      [`${rng.int(5, 9) * 100} − ${rng.int(1, 4) * 100}`, 0],
    ].map(([l]) => {
      const m = l.match(/(\d+)\s*([+−])\s*(\d+)/)
      const val = m[2] === '+' ? Number(m[1]) + Number(m[3]) : Number(m[1]) - Number(m[3])
      return [l, val]
    }))
    const vert = vertBlock('Đặt tính rồi tính:', [
      [a1, '+', b1], [a2, '−', b2], [a3, '+', b3], [a4, '−', b4],
    ])
    const nm = rng.pick(NAMES)
    const x = rng.int(245, 480), y = rng.int(135, 320)
    const w = word1(
      `Thư viện trường có ${x} quyển truyện tranh và ${y} quyển sách khoa học. Hỏi thư viện có tất cả bao nhiêu quyển sách và truyện?`,
      [`Truyện tranh: ${x} quyển`, `Sách khoa học: ${y} quyển`, `Tất cả: ? quyển`],
      'Số quyển sách và truyện thư viện có tất cả là:',
      `${x} + ${y} = ${x + y} (quyển)`,
      `Đáp số: ${x + y} quyển.`,
    )
    return [mental, vert, cmpBlk('Điền dấu >, <, =:', [[`${a1} + 100`, `${a1 + 100}`], [`${a2} − 100`, `${a2 - 50}`], [`${x} + ${y}`, `${x + y + 20}`], [`${a4} − ${b4}`, `${a4 - b4 - 10}`]]), w]
  }

  if (kind === 'g3_find_addsub') {
    const x1 = rng.int(18, 65), y1 = rng.int(24, 85)
    const x2 = rng.int(35, 95), y2 = rng.int(12, 45)
    const x3 = rng.int(120, 350), y3 = rng.int(45, 190)
    const x4 = rng.int(240, 520), y4 = rng.int(65, 210)
    const b1 = fillBlanks('Tìm số hạng chưa biết (Số ?):', [
      ['', x1, `+ ${y1} = ${x1 + y1}`],
      [`${y3} +`, x3, `= ${x3 + y3}`],
      ['', x2, `+ ${y2} = ${x2 + y2}`],
      [`${y4} +`, x4, `= ${x4 + y4}`],
    ])
    const b2 = fillBlanks('Tìm số bị trừ hoặc số trừ chưa biết (Số ?):', [
      ['', x1 + y1, `− ${y1} = ${x1}`],
      [`${x2 + y2} −`, y2, `= ${x2}`],
      ['', x3 + y3, `− ${y3} = ${x3}`],
      [`${x4 + y4} −`, y4, `= ${x4}`],
    ])
    const b3 = tfBlk('Đúng ghi Đ, sai ghi S:', [
      ['Muốn tìm một số hạng, ta lấy tổng trừ đi số hạng kia.', true],
      ['Muốn tìm số bị trừ, ta lấy hiệu trừ đi số trừ.', false],
      ['Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu.', true],
    ])
    const nm = rng.pick(NAMES)
    const w = word1(
      `Một cửa hàng buổi sáng bán được ${x1} kg gạo, cả hai buổi bán được ${x1 + y1} kg gạo. Hỏi buổi chiều cửa hàng bán được bao nhiêu ki-lô-gam gạo?`,
      [`Buổi sáng: ${x1} kg`, `Cả hai buổi: ${x1 + y1} kg`, `Buổi chiều: ? kg`],
      'Số ki-lô-gam gạo buổi chiều cửa hàng bán được là:',
      `${x1 + y1} − ${x1} = ${y1} (kg)`,
      `Đáp số: ${y1} kg gạo.`,
    )
    return [b1, b2, b3, w]
  }

  if (kind === 'g3_muldiv_2_5') return genMulDivTable(rng, [2, 5], goal)
  if (kind === 'g3_muldiv_3') return genMulDivTable(rng, [3], goal)
  if (kind === 'g3_muldiv_4') return genMulDivTable(rng, [4], goal)

  if (kind === 'g3_geo_meas_rev') {
    const ab = rng.int(3, 9), bc = rng.int(4, 11), cd = rng.int(3, 8)
    const b1 = fillEqs('Đổi đơn vị đo độ dài và khối lượng:', [
      [`${rng.int(2, 8)} dm`, 0, 'cm'],
      [`${rng.int(2, 6)} m`, 0, 'dm'],
      [`${rng.int(2, 9)} kg + ${rng.int(3, 8)} kg`, 0, 'kg'],
      [`${rng.int(12, 25)} l − ${rng.int(4, 9)} l`, 0, 'l'],
    ].map(([l, , u]) => {
      if (l.includes('dm')) return [l, parseInt(l, 10) * 10, 'cm']
      if (l.includes('m')) return [l, parseInt(l, 10) * 10, 'dm']
      const m = l.match(/(\d+)\D+([+−])\D+(\d+)/)
      return [l, m[2] === '+' ? Number(m[1]) + Number(m[3]) : Number(m[1]) - Number(m[3]), u]
    }))
    const b2 = vizRow('Quan sát các hình khối sau:', [
      { vizType: 'geo3dMid', h: 120, params: { mode: 'cube', len: `${ab} cm` }, caption: 'Khối lập phương' },
      { vizType: 'geo3dMid', h: 120, params: { mode: 'box', len: `${bc} cm`, w: `${cd} cm`, h: '3 cm' }, caption: 'Khối hộp chữ nhật' },
    ])
    const b3 = word1(
      `Đường gấp khúc ABCD gồm ba đoạn thẳng có độ dài lần lượt là AB = ${ab} cm, BC = ${bc} cm, CD = ${cd} cm. Tính độ dài đường gấp khúc ABCD.`,
      [`AB = ${ab} cm`, `BC = ${bc} cm`, `CD = ${cd} cm · ABCD = ? cm`],
      'Độ dài đường gấp khúc ABCD là:',
      `${ab} + ${bc} + ${cd} = ${ab + bc + cd} (cm)`,
      `Đáp số: ${ab + bc + cd} cm.`,
    )
    return [b1, b2, b3]
  }

  if (kind === 'g3_muldiv_0_1') {
    const n1 = rng.int(2, 9), n2 = rng.int(3, 9), n3 = rng.int(2, 8), n4 = rng.int(2, 9)
    const b1 = fillEqs('Tính nhẩm (nhân, chia với 1 và 0):', [
      [`${n1} × 1`, n1], [`1 × ${n2}`, n2], [`${n3} : 1`, n3],
      [`${n4} × 0`, 0], [`0 × ${n1}`, 0], [`0 : ${n2}`, 0],
    ])
    const b2 = cmpBlk('Điền dấu >, <, = thích hợp:', [
      [`${n1} × 1`, `${n1} + 0`], [`${n2} × 0`, `${n2} − ${n2}`],
      [`0 : ${n3}`, `1 × ${n3}`], [`${n4} : 1`, `${n4} × 1`],
    ])
    const b3 = tfBlk('Đúng ghi Đ, sai ghi S:', [
      ['Số nào nhân với 1 cũng bằng chính số đó.', true],
      ['Số nào nhân với 0 cũng bằng 1.', false],
      ['Số 0 chia cho bất kì số nào khác 0 cũng bằng 0.', true],
    ])
    const b4 = word1(
      `Có ${n2} chiếc đĩa, mỗi đĩa đựng ${n1} quả cam. Hỏi có tất cả bao nhiêu quả cam?`,
      [`1 đĩa: ${n1} quả cam`, `${n2} đĩa: ? quả cam`, ''],
      'Số quả cam có tất cả là:',
      `${n1} × ${n2} = ${n1 * n2} (quả)`,
      `Đáp số: ${n1 * n2} quả cam.`,
    )
    return [b1, b2, b3, b4]
  }

  // ===== CHỦ ĐỀ 2: BẢNG NHÂN, BẢNG CHIA (Bài 9 – 15) =====
  if (kind === 'g3_muldiv_6') return genMulDivTable(rng, [6], goal)
  if (kind === 'g3_muldiv_7') return genMulDivTable(rng, [7], goal)
  if (kind === 'g3_muldiv_8') return genMulDivTable(rng, [8], goal)
  if (kind === 'g3_muldiv_9') return genMulDivTable(rng, [9], goal)

  if (kind === 'g3_find_muldiv') {
    const a1 = rng.int(3, 9), b1 = rng.int(2, 9)
    const a2 = rng.int(3, 9), b2 = rng.int(2, 9)
    const a3 = rng.int(3, 9), b3 = rng.int(2, 9)
    const a4 = rng.int(3, 9), b4 = rng.int(2, 9)
    const f1 = fillBlanks('Tìm thừa số chưa biết (Số ?):', [
      ['', b1, `× ${a1} = ${a1 * b1}`],
      [`${a2} ×`, b2, `= ${a2 * b2}`],
      ['', b3, `× ${a3} = ${a3 * b3}`],
      [`${a4} ×`, b4, `= ${a4 * b4}`],
    ])
    const f2 = fillBlanks('Tìm số bị chia hoặc số chia chưa biết (Số ?):', [
      ['', a1 * b1, `: ${a1} = ${b1}`],
      [`${a2 * b2} :`, a2, `= ${b2}`],
      ['', a3 * b3, `: ${a3} = ${b3}`],
      [`${a4 * b4} :`, a4, `= ${b4}`],
    ])
    const tf = tfBlk('Đúng ghi Đ, sai ghi S:', [
      ['Muốn tìm một thừa số, ta lấy tích chia cho thừa số kia.', true],
      ['Muốn tìm số bị chia, ta lấy thương nhân với số chia.', true],
      ['Muốn tìm số chia, ta lấy thương nhân với số bị chia.', false],
    ])
    const w = word1(
      `Cô giáo chia đều một số quyển vở cho ${a1} bạn, mỗi bạn được ${b1} quyển vở. Hỏi cô giáo có tất cả bao nhiêu quyển vở?`,
      [`Chia cho: ${a1} bạn`, `Mỗi bạn: ${b1} quyển`, `Tất cả: ? quyển`],
      'Số quyển vở cô giáo có tất cả là:',
      `${b1} × ${a1} = ${a1 * b1} (quyển)`,
      `Đáp số: ${a1 * b1} quyển vở.`,
    )
    return [f1, f2, tf, w]
  }

  if (kind === 'g3_fraction') {
    const partsPool = rng.shuffle([2, 3, 4, 5, 6, 8, 9]).slice(0, 3)
    const shapes = rng.shuffle(['circle', 'square', 'rect', 'hex'])
    const b1 = vizRow('Viết phân số chỉ phần đã tô màu trong mỗi hình sau:', partsPool.map((n, i) => ({
      vizType: 'fraction',
      h: 118,
      params: { shape: shapes[i], parts: n, hideAnswer: true },
      caption: `Hình ${String.fromCharCode(65 + i)}`,
    })))
    const d1 = rng.pick([2, 3, 4, 5]), q1 = rng.int(3, 9)
    const d2 = rng.pick([6, 7, 8, 9]), q2 = rng.int(2, 8)
    const d3 = rng.pick([3, 4, 5, 6]), q3 = rng.int(4, 9)
    const d4 = rng.pick([2, 5, 7, 8]), q4 = rng.int(3, 9)
    const b2 = fillEqs('Tìm một phần mấy của một số (Số ?):', [
      [`1/${d1} của ${d1 * q1}`, q1],
      [`1/${d2} của ${d2 * q2}`, q2],
      [`1/${d3} của ${d3 * q3}`, q3],
      [`1/${d4} của ${d4 * q4}`, q4],
    ])
    const nm = rng.pick(NAMES)
    const b3 = word1(
      `${nm} có ${d1 * q1} chiếc nhãn vở. ${nm} đã tặng bạn 1/${d1} số nhãn vở đó. Hỏi ${nm} đã tặng bạn bao nhiêu chiếc nhãn vở?`,
      [`Có: ${d1 * q1} nhãn vở`, `Đã tặng: 1/${d1} số nhãn vở`, `Đã tặng: ? nhãn vở`],
      `Số nhãn vở ${nm} đã tặng bạn là:`,
      `${d1 * q1} : ${d1} = ${q1} (nhãn vở)`,
      `Đáp số: ${q1} chiếc nhãn vở.`,
    )
    return [b1, b2, b3]
  }

  if (kind === 'g3_ch2_rev') {
    const p1 = rng.pick([3, 4, 6, 8])
    return [
      fillEqs('Tính nhẩm bảng nhân, bảng chia 6, 7, 8, 9:', [
        [`6 × ${rng.int(3, 9)}`, 0], [`7 × ${rng.int(3, 9)}`, 0], [`8 × ${rng.int(3, 9)}`, 0],
        [`${7 * rng.int(3, 9)} : 7`, 0], [`${8 * rng.int(3, 9)} : 8`, 0], [`${9 * rng.int(3, 9)} : 9`, 0],
      ].map(([l]) => {
        const m = l.match(/(\d+)\s*([×:])\s*(\d+)/)
        return [l, m[2] === '×' ? Number(m[1]) * Number(m[3]) : Number(m[1]) / Number(m[3])]
      })),
      vizRow('Quan sát hình và điền số thích hợp:', [
        { vizType: 'fraction', h: 112, params: { shape: rng.pick(['circle', 'square', 'rect']), parts: p1, hideAnswer: true }, caption: 'Đã tô màu mấy phần?' },
        { vizType: 'flowCalc', h: 112, params: { mode: 'triangle', top: 56, left: 7, right: 8, hide: rng.pick(['top', 'left', 'right']) }, caption: 'Tam giác tích số' },
      ]),
      word1(
        `Một cửa hàng có ${p1 * rng.int(4, 9)} kg đường, đã bán 1/${p1} số đường đó. Hỏi cửa hàng đã bán bao nhiêu ki-lô-gam đường?`,
        [`Có: ${p1 * 6} kg`, `Đã bán: 1/${p1} số đường`, `Đã bán: ? kg`],
        'Số ki-lô-gam đường cửa hàng đã bán là:',
        `${p1 * 6} : ${p1} = 6 (kg)`,
        'Đáp số: 6 kg đường.',
      ),
    ]
  }

  // ===== CHỦ ĐỀ 3: HÌNH PHẲNG, HÌNH KHỐI (Bài 16 – 22) =====
  if (kind === 'g3_midpoint') {
    const half1 = rng.int(3, 9), half2 = rng.int(4, 12)
    const b1 = vizRow('Quan sát trung điểm M của đoạn thẳng AB rồi điền số:', [
      { vizType: 'geo3dMid', h: 100, params: { mode: 'midpoint', segLen: half1 * 2 }, caption: 'M là trung điểm đoạn thẳng AB' },
      { vizType: 'geo3dMid', h: 100, params: { mode: 'midpoint', segLen: half2 * 2 }, caption: 'Tính độ dài đoạn AM' },
    ])
    const b2 = fillEqs('Cho M là trung điểm của đoạn thẳng AB. Điền số thích hợp:', [
      [`AB = ${half1 * 2} cm thì AM =`, half1, 'cm'],
      [`AM = ${half2} cm thì AB =`, half2 * 2, 'cm'],
      [`AB = ${(half1 + 2) * 2} dm thì MB =`, half1 + 2, 'dm'],
      [`MB = ${half2 + 3} cm thì AB =`, (half2 + 3) * 2, 'cm'],
    ])
    const b3 = tfBlk('Đúng ghi Đ, sai ghi S:', [
      ['Trung điểm của đoạn thẳng là điểm ở giữa và chia đoạn thẳng thành hai phần bằng nhau.', true],
      ['Mọi điểm ở giữa hai điểm A và B đều là trung điểm của đoạn thẳng AB.', false],
      [`Nếu M là trung điểm của đoạn thẳng AB dài ${half1 * 2} cm thì AM = MB = ${half1} cm.`, true],
    ])
    return [b1, b2, b3]
  }

  if (kind === 'g3_circle') {
    const r1 = rng.int(2, 7), r2 = rng.int(3, 9)
    const b1 = vizRow('Quan sát hình tròn tâm O dưới đây:', [
      { vizType: 'circleGeo', h: 145, params: { showDiameter: true, showRadius: true, radiusVal: `${r1} cm`, showLabels: true }, caption: `Hình tròn tâm O, bán kính ${r1} cm`, answerPrefix: 'Đường kính AB =', answerText: `${r1 * 2} cm` },
      { vizType: 'circleGeo', h: 145, params: { showDiameter: true, showRadius: true, radiusVal: `${r2} cm`, showLabels: true }, caption: `Hình tròn tâm O, bán kính ${r2} cm`, answerPrefix: 'Đường kính AB =', answerText: `${r2 * 2} cm` },
    ])
    const b2 = fillEqs('Tính bán kính hoặc đường kính của hình tròn (Số ?):', [
      [`Bán kính ${r1} cm → Đường kính`, r1 * 2, 'cm'],
      [`Đường kính ${r2 * 2} cm → Bán kính`, r2, 'cm'],
      [`Bán kính ${r1 + 4} dm → Đường kính`, (r1 + 4) * 2, 'dm'],
      [`Đường kính ${(r2 + 2) * 2} cm → Bán kính`, r2 + 2, 'cm'],
    ])
    const b3 = tfBlk('Đúng ghi Đ, sai ghi S:', [
      ['Trong một hình tròn, độ dài đường kính gấp 2 lần độ dài bán kính.', true],
      ['Tâm O là trung điểm của mọi đường kính của hình tròn đó.', true],
      ['Trong một hình tròn, tất cả các bán kính có độ dài khác nhau.', false],
    ])
    return [b1, b2, b3]
  }

  if (kind === 'g3_angle') {
    const types = rng.shuffle(['right', 'acute', 'obtuse'])
    const labelMap = { right: 'Góc vuông', acute: 'Góc không vuông (nhọn)', obtuse: 'Góc không vuông (tù)' }
    const b1 = vizRow('Dùng ê ke kiểm tra và gọi tên mỗi góc sau:', types.map((t, i) => ({
      vizType: 'angleGeo',
      h: 125,
      params: { angleType: t, showSetSquare: i === 0, vertex: ['O', 'M', 'K'][i] },
      caption: `Góc đỉnh ${['O', 'M', 'K'][i]}`,
      answerPrefix: 'Loại góc:',
      answerText: labelMap[t],
    })))
    const b2 = tfBlk('Đúng ghi Đ, sai ghi S:', [
      ['Ta dùng ê ke để kiểm tra một góc có phải là góc vuông hay không.', true],
      ['Hình chữ nhật có 4 góc vuông.', true],
      ['Mọi góc trong hình tam giác đều là góc vuông.', false],
    ])
    const b3 = mcqBlk(
      'Khoanh vào chữ đặt trước câu trả lời đúng:',
      rng.pick([
        'Lúc 3 giờ đúng, kim giờ và kim phút của đồng hồ tạo thành góc gì?',
        'Lúc 9 giờ đúng, kim giờ và kim phút của đồng hồ tạo thành góc gì?',
        'Góc ở 4 góc của tờ giấy A4 là góc gì?',
      ]),
      ['Góc vuông', 'Góc không vuông (nhọn)', 'Góc không vuông (tù)', 'Không tạo thành góc'],
      0,
    )
    return [b1, b2, b3]
  }

  if (kind === 'g3_poly_rect') {
    const w = rng.int(4, 6), h = rng.int(2, 4)
    const b1 = vizRow('Quan sát hình chữ nhật và hình vuông trên lưới ô vuông 1 cm²:', [
      { vizType: 'areaGrid', h: 145, params: { shape: 'rect', w, h }, caption: `Hình chữ nhật (${w} cm × ${h} cm)` },
      { vizType: 'areaGrid', h: 145, params: { shape: 'square', w: 4, h: 4 }, caption: 'Hình vuông cạnh 4 cm' },
    ])
    const b2 = fillBlanks('Điền số thích hợp vào chỗ chấm:', [
      ['Hình tam giác có', 3, 'đỉnh và 3 cạnh.'],
      ['Hình tứ giác có', 4, 'đỉnh và 4 cạnh.'],
      ['Hình chữ nhật có', 4, 'góc vuông, 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau.'],
      ['Hình vuông có 4 góc vuông và', 4, 'cạnh có độ dài bằng nhau.'],
    ])
    const b3 = mcqBlk(
      'Khoanh vào chữ đặt trước câu trả lời đúng:',
      `Một hình chữ nhật có chiều dài ${w * 3} cm, chiều rộng ${h * 2} cm. Độ dài cạnh dài đối diện là:`,
      [`${h * 2} cm`, `${w * 3} cm`, `${w * 3 + h * 2} cm`, `${w * 6} cm`],
      1,
    )
    return [b1, b2, b3]
  }

  if (kind === 'g3_draw_geo') {
    const r = rng.int(2, 5), w = rng.int(4, 6), h = rng.int(2, 4)
    const b1 = vizRow('Quan sát mẫu hình rồi thực hành vẽ vào vở ô ly:', [
      { vizType: 'angleGeo', h: 125, params: { angleType: 'right', showSetSquare: true, vertex: 'A' }, caption: 'Vẽ góc vuông đỉnh A bằng ê ke' },
      { vizType: 'circleGeo', h: 125, params: { showDiameter: false, showRadius: true, radiusVal: `${r} cm` }, caption: `Vẽ đường tròn tâm O, r = ${r} cm` },
      { vizType: 'areaGrid', h: 125, params: { shape: 'rect', w, h }, caption: `Vẽ hình CN ${w} cm × ${h} cm` },
    ])
    const b2 = fillEqs('Tính nhanh kích thước hình vẽ:', [
      [`Hình tròn bán kính ${r} cm → Đường kính`, r * 2, 'cm'],
      [`Hình vuông cạnh ${w} cm → Tổng độ dài 4 cạnh`, w * 4, 'cm'],
      [`Hình CN dài ${w} cm, rộng ${h} cm → Tổng 2 cạnh kề`, w + h, 'cm'],
      [`Hình tròn đường kính ${(r + 2) * 2} cm → Bán kính`, r + 2, 'cm'],
    ])
    return [b1, b2]
  }

  if (kind === 'g3_solid3d') {
    const c = rng.int(3, 8), l = rng.int(5, 10), w = rng.int(3, 6), h = rng.int(2, 5)
    const b1 = vizRow('Quan sát khối lập phương và khối hộp chữ nhật sau:', [
      { vizType: 'geo3dMid', h: 135, params: { mode: 'cube', len: `${c} cm` }, caption: `Khối lập phương cạnh ${c} cm` },
      { vizType: 'geo3dMid', h: 135, params: { mode: 'box', len: `${l} cm`, w: `${w} cm`, h: `${h} cm` }, caption: 'Khối hộp chữ nhật' },
    ])
    const b2 = fillBlanks('Điền số thích hợp vào chỗ chấm:', [
      ['Khối lập phương có', 6, 'mặt đều là hình vuông.'],
      ['Khối lập phương có', 8, 'đỉnh và 12 cạnh bằng nhau.'],
      ['Khối hộp chữ nhật có', 6, 'mặt đều là hình chữ nhật.'],
      ['Khối hộp chữ nhật có', 12, 'cạnh và 8 đỉnh.'],
    ])
    const b3 = tfBlk('Đúng ghi Đ, sai ghi S:', [
      ['Cả khối lập phương và khối hộp chữ nhật đều có 6 mặt, 8 đỉnh, 12 cạnh.', true],
      ['Mọi mặt của khối lập phương đều là hình tròn.', false],
      ['Con xúc xắc (xí ngầu) có dạng khối lập phương.', true],
    ])
    return [b1, b2, b3]
  }

  if (kind === 'g3_ch3_rev') {
    const r = rng.int(3, 7), half = rng.int(4, 9)
    return [
      vizRow('Quan sát các hình sau rồi trả lời câu hỏi:', [
        { vizType: 'geo3dMid', h: 115, params: { mode: 'midpoint', segLen: half * 2 }, caption: 'Trung điểm M của AB' },
        { vizType: 'circleGeo', h: 115, params: { showDiameter: true, showRadius: true, radiusVal: `${r} cm` }, caption: `Đường kính = ${r * 2} cm` },
        { vizType: 'angleGeo', h: 115, params: { angleType: rng.pick(['right', 'acute', 'obtuse']), showSetSquare: true, vertex: 'O' }, caption: 'Kiểm tra góc bằng ê ke' },
      ]),
      fillEqs('Điền số thích hợp:', [
        [`Bán kính ${r} cm → Đường kính`, r * 2, 'cm'],
        [`M là trung điểm AB (${half * 2} cm) → AM`, half, 'cm'],
        [`Số đỉnh của khối lập phương`, 8, 'đỉnh'],
        [`Số cạnh của khối hộp chữ nhật`, 12, 'cạnh'],
      ]),
      tfBlk('Đúng ghi Đ, sai ghi S:', [
        ['Hình vuông có 4 góc vuông và 4 cạnh bằng nhau.', true],
        ['Đường kính dài bằng một nửa bán kính.', false],
        ['Khối hộp chữ nhật có 6 mặt và 12 cạnh.', true],
      ]),
    ]
  }

  // ===== CHỦ ĐỀ 4: PHÉP NHÂN, PHÉP CHIA TRONG PHẠM VI 100 (Bài 23 – 29) =====
  if (kind === 'g3_mul2x1') {
    const pairs = [
      [rng.int(12, 32), rng.int(2, 3)],
      [rng.int(14, 24), rng.int(3, 4)],
      [rng.int(15, 29), rng.int(3, 4)],
      [rng.int(16, 48), rng.int(2, 3)],
    ]
    const b1 = vertBlock('Đặt tính rồi tính:', pairs.map(([a, b]) => [a, '×', b]))
    const b2 = fillEqs('Tính nhẩm:', [
      [`${rng.int(2, 4) * 10} × 2`, 0], [`${rng.int(2, 3) * 10} × 3`, 0],
      [`${rng.int(1, 2) * 10} × 4`, 0], [`${rng.int(1, 2) * 10} × 5`, 0],
    ].map(([l]) => {
      const [a, b] = l.split(' × ').map(Number)
      return [l, a * b]
    }))
    const per = rng.int(14, 28), cnt = rng.int(3, 4)
    const b3 = word1(
      `Mỗi thùng có ${per} hộp sữa. Hỏi ${cnt} thùng như thế có tất cả bao nhiêu hộp sữa?`,
      [`1 thùng: ${per} hộp sữa`, `${cnt} thùng: ? hộp sữa`, ''],
      `Số hộp sữa trong ${cnt} thùng là:`,
      `${per} × ${cnt} = ${per * cnt} (hộp)`,
      `Đáp số: ${per * cnt} hộp sữa.`,
    )
    return [b1, b2, b3]
  }

  if (kind === 'g3_times') {
    const a = rng.int(4, 15), k = rng.int(2, 5)
    const b1 = fillEqs('Điền số thích hợp (Gấp một số lên một số lần):', [
      [`Gấp ${a} lên ${k} lần`, a * k],
      [`Gấp ${rng.int(5, 18)} lên 3 lần`, 0],
      [`Gấp ${rng.int(6, 16)} lên 4 lần`, 0],
      [`Gấp ${rng.int(7, 15)} lên 5 lần`, 0],
    ].map(([l, v]) => {
      if (v) return [l, v]
      const m = l.match(/(\d+)\D+(\d+)/)
      return [l, Number(m[1]) * Number(m[2])]
    }))
    const b2 = vizRow('Điền số thích hợp vào sơ đồ:', [
      { vizType: 'flowCalc', h: 98, params: { mode: 'chain', start: rng.int(5, 14), op1: `gấp ${rng.int(2, 4)} lần`, op2: `+ ${rng.int(5, 15)}` } },
    ])
    const nm1 = rng.pick(NAMES), nm2 = rng.pick(NAMES.filter((x) => x !== nm1))
    const v1 = rng.int(7, 16), fac = rng.int(2, 4)
    const b3 = word2(
      `${nm1} gấp được ${v1} ngôi sao. ${nm2} gấp được số ngôi sao gấp ${fac} lần ${nm1}. Hỏi cả hai bạn gấp được tất cả bao nhiêu ngôi sao?`,
      [`${nm1}: ${v1} ngôi sao`, `${nm2}: gấp ${fac} lần ${nm1}`, `Cả hai bạn: ? ngôi sao`],
      `Số ngôi sao ${nm2} gấp được là:`,
      `${v1} × ${fac} = ${v1 * fac} (ngôi sao)`,
      'Số ngôi sao cả hai bạn gấp được là:',
      `${v1} + ${v1 * fac} = ${v1 + v1 * fac} (ngôi sao)`,
      `Đáp số: ${v1 + v1 * fac} ngôi sao.`,
      { mode: 'times', label1: nm1, label2: nm2, val1: String(v1), val2: String(fac), unit: 'sao', factor: fac, showTotal: true },
    )
    return [b1, b2, b3]
  }

  if (kind === 'g3_div_rem') {
    const mkDiv = (d, withRem) => {
      const q = rng.int(4, 15)
      const r = withRem ? rng.int(1, d - 1) : 0
      return [q * d + r, d]
    }
    const items = [
      mkDiv(rng.int(3, 6), false),
      mkDiv(rng.int(3, 7), true),
      mkDiv(rng.int(4, 8), true),
      mkDiv(rng.int(5, 9), true),
    ]
    const b1 = longDiv('Đặt tính rồi tính (phép chia hết và phép chia có dư):', items)
    const b2 = tfBlk('Đúng ghi Đ, sai ghi S (về phép chia có dư):', [
      ['Trong phép chia có dư, số dư luôn bé hơn số chia.', true],
      ['Phép chia cho 5 có thể có số dư bằng 6.', false],
      ['Số dư lớn nhất có thể trong phép chia cho 7 là 6.', true],
    ])
    const d = rng.int(4, 6), q = rng.int(5, 9), r = rng.int(1, d - 1), total = d * q + r
    const b3 = word1(
      `Có ${total} quả táo xếp vào các đĩa, mỗi đĩa ${d} quả. Hỏi xếp được nhiều nhất mấy đĩa và còn thừa mấy quả táo?`,
      [`Có: ${total} quả táo`, `Mỗi đĩa: ${d} quả`, `Xếp được: ? đĩa, thừa: ? quả`],
      `Ta có phép chia: ${total} : ${d} = ${q} (dư ${r}). Vậy:`,
      `Xếp được ${q} đĩa và còn thừa ${r} quả táo.`,
      `Đáp số: ${q} đĩa, thừa ${r} quả táo.`,
    )
    return [b1, b2, b3]
  }

  if (kind === 'g3_div2x1') {
    const mk2 = (d, rem) => {
      const q = rng.int(11, Math.floor(95 / d))
      const r = rem ? rng.int(1, d - 1) : 0
      return [Math.min(99, q * d + r), d]
    }
    const b1 = longDiv('Đặt tính rồi tính:', [
      mk2(2, false), mk2(3, false), mk2(4, true), mk2(5, true),
    ])
    const d1 = rng.int(2, 4), q1 = rng.int(11, 22)
    const b2 = fillEqs('Tính nhẩm:', [
      [`${rng.int(2, 4) * 20} : 2`, 0], [`${rng.int(1, 3) * 30} : 3`, 0],
      [`${rng.int(1, 2) * 40} : 4`, 0], [`${rng.int(1, 2) * 40} : 2`, 0],
    ].map(([l]) => {
      const [a, b] = l.split(' : ').map(Number)
      return [l, a / b]
    }))
    const b3 = word1(
      `Cô giáo có ${d1 * q1} quyển vở, chia đều cho ${d1} tổ. Hỏi mỗi tổ được chia bao nhiêu quyển vở?`,
      [`Có tất cả: ${d1 * q1} quyển`, `Chia đều: ${d1} tổ`, `Mỗi tổ: ? quyển`],
      'Số quyển vở mỗi tổ được chia là:',
      `${d1 * q1} : ${d1} = ${q1} (quyển)`,
      `Đáp số: ${q1} quyển vở.`,
    )
    return [b1, b2, b3]
  }

  if (kind === 'g3_reduce') {
    const f1 = rng.int(2, 5), q1 = rng.int(4, 15)
    const f2 = rng.int(2, 4), q2 = rng.int(6, 18)
    const b1 = fillEqs('Điền số thích hợp (Giảm một số đi một số lần):', [
      [`Giảm ${f1 * q1} đi ${f1} lần`, q1],
      [`Giảm ${f2 * q2} đi ${f2} lần`, q2],
      [`Giảm ${3 * rng.int(5, 14)} đi 3 lần`, 0],
      [`Giảm ${4 * rng.int(4, 12)} đi 4 lần`, 0],
    ].map(([l, v]) => {
      if (v) return [l, v]
      const m = l.match(/(\d+)\D+(\d+)/)
      return [l, Number(m[1]) / Number(m[2])]
    }))
    const b2 = vizRow('Điền số thích hợp vào sơ đồ:', [
      { vizType: 'flowCalc', h: 98, params: { mode: 'chain', start: f1 * q1, op1: `giảm ${f1} lần`, op2: `+ ${rng.int(6, 20)}` } },
    ])
    const b3 = word2(
      `Buổi sáng cửa hàng bán được ${f2 * q2} kg gạo. Buổi chiều số gạo bán được giảm đi ${f2} lần so với buổi sáng. Hỏi cả hai buổi cửa hàng bán được bao nhiêu ki-lô-gam gạo?`,
      [`Buổi sáng: ${f2 * q2} kg`, `Buổi chiều: giảm ${f2} lần`, `Cả hai buổi: ? kg`],
      'Số ki-lô-gam gạo buổi chiều bán được là:',
      `${f2 * q2} : ${f2} = ${q2} (kg)`,
      'Số ki-lô-gam gạo cả hai buổi bán được là:',
      `${f2 * q2} + ${q2} = ${f2 * q2 + q2} (kg)`,
      `Đáp số: ${f2 * q2 + q2} kg gạo.`,
      { mode: 'reduce', label1: 'Sáng', label2: 'Chiều', val1: String(f2 * q2), val2: String(f2), unit: 'kg', factor: f2, showTotal: true },
    )
    return [b1, b2, b3]
  }

  if (kind === 'g3_word2step') {
    const variant = rng.int(0, 3)
    const v1 = rng.int(12, 28)
    let wBlock
    if (variant === 0) {
      const k = rng.int(2, 4)
      wBlock = word2(
        `Thùng thứ nhất đựng ${v1} l dầu. Thùng thứ hai đựng số dầu gấp ${k} lần thùng thứ nhất. Hỏi cả hai thùng đựng tất cả bao nhiêu lít dầu?`,
        [`Thùng 1: ${v1} l`, `Thùng 2: gấp ${k} lần thùng 1`, `Cả hai thùng: ? l`],
        'Số lít dầu thùng thứ hai đựng là:', `${v1} × ${k} = ${v1 * k} (l)`,
        'Số lít dầu cả hai thùng đựng là:', `${v1} + ${v1 * k} = ${v1 + v1 * k} (l)`,
        `Đáp số: ${v1 + v1 * k} l dầu.`,
        { mode: 'times', label1: 'Thùng 1', label2: 'Thùng 2', val1: String(v1), val2: String(k), unit: 'l', factor: k, showTotal: true },
      )
    } else if (variant === 1) {
      const d = rng.int(8, 22)
      wBlock = word2(
        `Lớp 3A trồng được ${v1} cây xanh. Lớp 3B trồng được nhiều hơn lớp 3A là ${d} cây. Hỏi cả hai lớp trồng được tất cả bao nhiêu cây xanh?`,
        [`Lớp 3A: ${v1} cây`, `Lớp 3B: nhiều hơn ${d} cây`, `Cả hai lớp: ? cây`],
        'Số cây xanh lớp 3B trồng được là:', `${v1} + ${d} = ${v1 + d} (cây)`,
        'Số cây xanh cả hai lớp trồng được là:', `${v1} + ${v1 + d} = ${v1 * 2 + d} (cây)`,
        `Đáp số: ${v1 * 2 + d} cây xanh.`,
        { mode: 'more', label1: 'Lớp 3A', label2: 'Lớp 3B', val1: String(v1), val2: String(d), unit: 'cây', showTotal: true },
      )
    } else if (variant === 2) {
      const d = rng.int(4, Math.min(10, v1 - 4))
      wBlock = word2(
        `Tổ Một hái được ${v1} kg cam. Tổ Hai hái được ít hơn Tổ Một là ${d} kg cam. Hỏi cả hai tổ hái được tất cả bao nhiêu ki-lô-gam cam?`,
        [`Tổ Một: ${v1} kg`, `Tổ Hai: ít hơn ${d} kg`, `Cả hai tổ: ? kg`],
        'Số ki-lô-gam cam Tổ Hai hái được là:', `${v1} − ${d} = ${v1 - d} (kg)`,
        'Số ki-lô-gam cam cả hai tổ hái được là:', `${v1} + ${v1 - d} = ${v1 * 2 - d} (kg)`,
        `Đáp số: ${v1 * 2 - d} kg cam.`,
        { mode: 'less', label1: 'Tổ Một', label2: 'Tổ Hai', val1: String(v1), val2: String(d), unit: 'kg', showTotal: true },
      )
    } else {
      const k = rng.int(2, 4), q = rng.int(6, 15), big = k * q
      wBlock = word2(
        `Bể thứ nhất chứa ${big} l nước. Bể thứ hai chứa lượng nước giảm đi ${k} lần so với bể thứ nhất. Hỏi cả hai bể chứa tất cả bao nhiêu lít nước?`,
        [`Bể 1: ${big} l`, `Bể 2: giảm ${k} lần`, `Cả hai bể: ? l`],
        'Số lít nước bể thứ hai chứa là:', `${big} : ${k} = ${q} (l)`,
        'Số lít nước cả hai bể chứa là:', `${big} + ${q} = ${big + q} (l)`,
        `Đáp số: ${big + q} l nước.`,
        { mode: 'reduce', label1: 'Bể 1', label2: 'Bể 2', val1: String(big), val2: String(k), unit: 'l', factor: k, showTotal: true },
      )
    }
    const flow = vizRow('Hoàn thành sơ đồ phép tính liên hoàn:', [
      { vizType: 'flowCalc', h: 98, params: { mode: 'chain', start: rng.int(6, 15), op1: `× ${rng.int(2, 4)}`, op2: `+ ${rng.int(10, 30)}` } },
    ])
    return [flow, wBlock]
  }

  if (kind === 'g3_ch4_rev') {
    const a = rng.int(13, 32), b = rng.int(2, 3), d = rng.int(3, 5), q = rng.int(12, 18), r = rng.int(1, d - 1)
    return [
      vertBlock('Đặt tính rồi tính (phép nhân):', [[a, '×', b], [rng.int(15, 28), '×', 3], [rng.int(12, 24), '×', 4], [rng.int(18, 45), '×', 2]]),
      longDiv('Đặt tính rồi tính (phép chia):', [[d * q, d], [d * q + r, d], [78, 3], [95, 4]]),
      word2(
        `Một cửa hàng có ${a} hộp bánh. Số hộp kẹo gấp ${b} lần số hộp bánh. Hỏi cửa hàng có tất cả bao nhiêu hộp bánh và hộp kẹo?`,
        [`Bánh: ${a} hộp`, `Kẹo: gấp ${b} lần bánh`, `Tất cả: ? hộp`],
        'Số hộp kẹo cửa hàng có là:', `${a} × ${b} = ${a * b} (hộp)`,
        'Số hộp bánh và kẹo có tất cả là:', `${a} + ${a * b} = ${a + a * b} (hộp)`,
        `Đáp số: ${a + a * b} hộp.`,
        { mode: 'times', label1: 'Bánh', label2: 'Kẹo', val1: String(a), val2: String(b), unit: 'hộp', factor: b, showTotal: true },
      ),
    ]
  }

  // ===== CHỦ ĐỀ 5: ĐO ĐỘ DÀI, KHỐI LƯỢNG, DUNG TÍCH, NHIỆT ĐỘ (Bài 30 – 35) =====
  if (kind === 'g3_mm') {
    const mm1 = rng.int(22, 58), mm2 = rng.int(35, 76)
    const c1 = rng.int(2, 9), c2 = rng.int(3, 8)
    return [
      vizRow('Đọc độ dài mỗi băng giấy trên thước kẻ (theo mi-li-mét):', [
        { vizType: 'measure3', h: 115, params: { mode: 'rulerMm', mm: mm1 }, caption: 'Băng giấy A' },
        { vizType: 'measure3', h: 115, params: { mode: 'rulerMm', mm: mm2 }, caption: 'Băng giấy B' },
      ]),
      fillEqs('Đổi đơn vị đo độ dài (Số ?):', [
        [`${c1} cm`, c1 * 10, 'mm'],
        [`${c2 * 10} mm`, c2, 'cm'],
        [`1 dm`, 100, 'mm'],
        [`${mm1} mm + ${mm2} mm`, mm1 + mm2, 'mm'],
      ]),
      word1(
        `Sợi dây thứ nhất dài ${mm2} mm, sợi dây thứ hai ngắn hơn sợi dây thứ nhất ${rng.int(10, 20)} mm. Hỏi sợi dây thứ hai dài bao nhiêu mi-li-mét?`,
        [`Dây 1: ${mm2} mm`, `Dây 2: ngắn hơn 15 mm`, `Dây 2: ? mm`],
        'Độ dài sợi dây thứ hai là:',
        `${mm2} − 15 = ${mm2 - 15} (mm)`,
        `Đáp số: ${mm2 - 15} mm.`,
      ),
    ]
  }

  if (kind === 'g3_gram') {
    const g1 = rng.pick([200, 250, 300, 350, 400, 450])
    const g2 = rng.pick([500, 550, 600, 650, 750, 800])
    return [
      vizRow('Đọc số gam (g) chỉ trên mặt cân đồng hồ:', [
        { vizType: 'measure3', h: 145, params: { mode: 'dialScale', grams: g1 }, caption: 'Túi cam' },
        { vizType: 'measure3', h: 145, params: { mode: 'dialScale', grams: g2 }, caption: 'Quả bưởi' },
      ]),
      fillEqs('Tính và đổi đơn vị đo khối lượng:', [
        ['1 kg', 1000, 'g'],
        [`${g1} g + ${g2} g`, g1 + g2, 'g'],
        [`${g2} g − ${g1} g`, g2 - g1, 'g'],
        [`${rng.int(120, 240)} g × 3`, 0, 'g'],
      ].map(([l, v, u]) => {
        if (v) return [l, v, u]
        const m = l.match(/(\d+)\D+×\s*(\d+)/)
        return [l, Number(m[1]) * Number(m[2]), u]
      })),
      word1(
        `Một hộp bánh cân nặng ${g1} g, một túi kẹo cân nặng ${g2} g. Hỏi cả hộp bánh và túi kẹo cân nặng bao nhiêu gam?`,
        [`Hộp bánh: ${g1} g`, `Túi kẹo: ${g2} g`, `Cả hai: ? g`],
        'Cả hộp bánh và túi kẹo cân nặng là:',
        `${g1} + ${g2} = ${g1 + g2} (g)`,
        `Đáp số: ${g1 + g2} g.`,
      ),
    ]
  }

  if (kind === 'g3_ml') {
    const m1 = rng.pick([200, 250, 300, 350, 400])
    const m2 = rng.pick([500, 600, 700, 750, 850])
    return [
      vizRow('Quan sát ca đong rồi ghi lượng nước (ml):', [
        { vizType: 'measure3', h: 140, params: { mode: 'beakerMl', ml: m1 }, caption: 'Ca A' },
        { vizType: 'measure3', h: 140, params: { mode: 'beakerMl', ml: m2 }, caption: 'Ca B' },
      ]),
      fillEqs('Tính và đổi đơn vị đo dung tích:', [
        ['1 l', 1000, 'ml'],
        [`${m1} ml + ${m2} ml`, m1 + m2, 'ml'],
        [`${m2} ml − ${m1} ml`, m2 - m1, 'ml'],
        [`1 000 ml − ${m1} ml`, 1000 - m1, 'ml'],
      ]),
      word1(
        `Trong bình có 1 000 ml nước. Mai rót ra ${m1} ml để tưới hoa. Hỏi trong bình còn lại bao nhiêu mi-li-lít nước?`,
        [`Có: 1 000 ml`, `Rót ra: ${m1} ml`, `Còn lại: ? ml`],
        'Số mi-li-lít nước còn lại trong bình là:',
        `1000 − ${m1} = ${1000 - m1} (ml)`,
        `Đáp số: ${1000 - m1} ml nước.`,
      ),
    ]
  }

  if (kind === 'g3_temp') {
    const t1 = rng.int(16, 26), t2 = rng.int(29, 40)
    return [
      vizRow('Đọc nhiệt độ (°C) trên mỗi nhiệt kế sau:', [
        { vizType: 'measure3', h: 145, params: { mode: 'thermometer', temp: t1 }, caption: 'Nhiệt độ buổi sáng' },
        { vizType: 'measure3', h: 145, params: { mode: 'thermometer', temp: t2 }, caption: 'Nhiệt độ buổi trưa' },
      ]),
      tfBlk('Đúng ghi Đ, sai ghi S (về nhiệt độ):', [
        ['Đơn vị đo nhiệt độ thường dùng là độ C (kí hiệu: °C).', true],
        [`Nhiệt độ ${t2}°C lạnh hơn nhiệt độ ${t1}°C.`, false],
        ['Nước sôi ở nhiệt độ 100°C và nước đá đang tan ở 0°C.', true],
      ]),
      word1(
        `Buổi sáng nhiệt độ ngoài trời là ${t1}°C, đến buổi trưa nhiệt độ tăng lên ${t2}°C. Hỏi buổi trưa nóng hơn buổi sáng bao nhiêu độ C?`,
        [`Buổi sáng: ${t1}°C`, `Buổi trưa: ${t2}°C`, `Nóng hơn: ? °C`],
        'Buổi trưa nóng hơn buổi sáng số độ C là:',
        `${t2} − ${t1} = ${t2 - t1} (°C)`,
        `Đáp số: ${t2 - t1}°C.`,
      ),
    ]
  }

  if (kind === 'g3_meas_exp' || kind === 'g3_ch5_rev') {
    const mm = rng.int(30, 68), g = rng.pick([250, 350, 450, 550]), ml = rng.pick([400, 500, 650, 750]), tc = rng.int(22, 36)
    return [
      vizRow('Thực hành đọc số đo trên các dụng cụ đo lường:', [
        { vizType: 'measure3', h: 130, params: { mode: 'rulerMm', mm }, caption: 'Đo độ dài (mm)' },
        { vizType: 'measure3', h: 130, params: { mode: 'dialScale', grams: g }, caption: 'Cân khối lượng (g)' },
        { vizType: 'measure3', h: 130, params: { mode: kind === 'g3_meas_exp' ? 'thermometer' : 'beakerMl', temp: tc, ml }, caption: kind === 'g3_meas_exp' ? 'Đo nhiệt độ (°C)' : 'Đong dung tích (ml)' },
      ]),
      fillEqs('Đổi đơn vị và tính (Số ?):', [
        ['1 kg', 1000, 'g'], ['1 l', 1000, 'ml'],
        [`${rng.int(3, 8)} cm`, 0, 'mm'], [`${g} g + ${rng.pick([150, 200, 250])} g`, 0, 'g'],
      ].map(([l, v, u]) => {
        if (v) return [l, v, u]
        if (l.includes('cm')) return [l, parseInt(l, 10) * 10, 'mm']
        const m = l.match(/(\d+)\D+\+\D+(\d+)/)
        return [l, Number(m[1]) + Number(m[2]), u]
      })),
      cmpBlk('Điền dấu >, <, = thích hợp:', [
        ['1 kg', '950 g'], ['1 l', '1 000 ml'], ['5 cm', '55 mm'], [`${tc}°C`, `${tc - 5}°C`],
      ]),
    ]
  }

  // ===== CHỦ ĐỀ 6: PHÉP NHÂN, PHÉP CHIA TRONG PHẠM VI 1 000 (Bài 36 – 40) =====
  if (kind === 'g3_mul3x1') {
    const pairs = [
      [rng.int(112, 321), rng.int(2, 3)],
      [rng.int(124, 245), rng.int(3, 4)],
      [rng.int(105, 198), rng.int(4, 5)],
      [rng.int(132, 318), 3],
    ]
    const b1 = vertBlock('Đặt tính rồi tính:', pairs.map(([a, b]) => [a, '×', b]))
    const b2 = fillEqs('Tính nhẩm (số tròn trăm × số có 1 chữ số):', [
      [`${rng.int(2, 4) * 100} × 2`, 0], [`${rng.int(2, 3) * 100} × 3`, 0],
      [`${rng.int(1, 2) * 100} × 4`, 0], [`100 × ${rng.int(5, 9)}`, 0],
    ].map(([l]) => {
      const [a, b] = l.split(' × ').map(Number)
      return [l, a * b]
    }))
    const per = rng.int(115, 240), k = rng.int(3, 4)
    const b3 = word1(
      `Mỗi chuyến xe chở được ${per} thùng hàng. Hỏi ${k} chuyến xe như thế chở được tất cả bao nhiêu thùng hàng?`,
      [`1 chuyến: ${per} thùng`, `${k} chuyến: ? thùng`, ''],
      `Số thùng hàng ${k} chuyến xe chở được là:`,
      `${per} × ${k} = ${per * k} (thùng)`,
      `Đáp số: ${per * k} thùng hàng.`,
    )
    return [b1, b2, b3]
  }

  if (kind === 'g3_div3x1') {
    const mk3 = (d, rem) => {
      const q = rng.int(104, Math.min(245, Math.floor(960 / d)))
      const r = rem ? rng.int(1, d - 1) : 0
      return [Math.min(999, q * d + r), d]
    }
    const d1 = rng.int(3, 5), q1 = rng.int(112, 195)
    return [
      longDiv('Đặt tính rồi tính (chia số có 3 chữ số cho số có 1 chữ số):', [
        mk3(2, false), mk3(3, false), mk3(4, true), mk3(5, true),
      ]),
      fillEqs('Tính nhẩm:', [
        [`${rng.int(2, 4) * 200} : 2`, 0], [`${rng.int(2, 3) * 300} : 3`, 0],
        [`${rng.int(1, 2) * 400} : 4`, 0], [`${rng.int(1, 2) * 500} : 5`, 0],
      ].map(([l]) => {
        const [a, b] = l.split(' : ').map(Number)
        return [l, a / b]
      })),
      word1(
        `Một nhà máy đóng đều ${d1 * q1} hộp bánh vào ${d1} thùng lớn. Hỏi mỗi thùng lớn chứa bao nhiêu hộp bánh?`,
        [`Có tất cả: ${d1 * q1} hộp`, `Đóng đều: ${d1} thùng`, `Mỗi thùng: ? hộp`],
        'Số hộp bánh trong mỗi thùng lớn là:',
        `${d1 * q1} : ${d1} = ${q1} (hộp)`,
        `Đáp số: ${q1} hộp bánh.`,
      ),
    ]
  }

  if (kind === 'g3_expr' || kind === 'g3_hk1_expr') {
    const a = rng.int(110, 260), b = rng.int(14, 45), c = rng.int(2, 5)
    const d = rng.int(3, 6), q = rng.int(30, 95)
    const p1 = rng.int(25, 65), p2 = rng.int(15, 55), m = rng.int(3, 6)
    const big = rng.int(320, 680), s1 = rng.int(80, 180), s2 = rng.int(40, 120)
    return [
      exprBlk('Tính giá trị của biểu thức:', [
        `${a} + ${b} × ${c}`,
        `(${d * q} − ${d * 10}) : ${d}`,
        `${big} − ${s1} + ${s2}`,
        `${m} × (${p1} + ${p2})`,
      ]),
      tfBlk('Đúng ghi Đ, sai ghi S (quy tắc tính giá trị biểu thức):', [
        ['Trong biểu thức có dấu ngoặc (), ta thực hiện các phép tính trong ngoặc trước.', true],
        ['Trong biểu thức có cộng, trừ, nhân, chia, ta thực hiện cộng, trừ trước rồi mới nhân, chia.', false],
        ['Nếu biểu thức chỉ có phép cộng và phép trừ, ta tính lần lượt từ trái sang phải.', true],
      ]),
      cmpBlk('So sánh giá trị hai biểu thức (điền >, <, =):', [
        [`${p1} + ${p2} × 2`, `(${p1} + ${p2}) × 2`],
        [`${a} + ${b} × ${c}`, `${a + b * c}`],
      ]),
    ]
  }

  if (kind === 'g3_ratio') {
    const k1 = rng.int(2, 6), b1 = rng.int(4, 12)
    const k2 = rng.int(3, 7), b2 = rng.int(3, 11)
    const k3 = rng.int(2, 5), b3 = rng.int(5, 14)
    return [
      fillEqs('Số lớn gấp mấy lần số bé? (Điền số thích hợp):', [
        [`Số lớn ${k1 * b1}, số bé ${b1} → Gấp`, k1, 'lần'],
        [`Số lớn ${k2 * b2}, số bé ${b2} → Gấp`, k2, 'lần'],
        [`Số lớn ${k3 * b3}, số bé ${b3} → Gấp`, k3, 'lần'],
        [`Đoạn AB dài ${k1 * 6} cm, CD dài 6 cm → Gấp`, k1, 'lần'],
      ]),
      word1(
        `Con lợn cân nặng ${k2 * b2} kg, con gà cân nặng ${b2} kg. Hỏi con lợn cân nặng gấp mấy lần con gà?`,
        [`Con lợn: ${k2 * b2} kg`, `Con gà: ${b2} kg`, `Con lợn gấp ? lần con gà`],
        'Con lợn cân nặng gấp con gà số lần là:',
        `${k2 * b2} : ${b2} = ${k2} (lần)`,
        `Đáp số: ${k2} lần.`,
      ),
    ]
  }

  if (kind === 'g3_ch6_rev' || kind === 'g3_hk1_muldiv') {
    const a = rng.int(124, 295), m = rng.int(2, 3), d = rng.int(3, 6), q = rng.int(115, 155), r = rng.int(1, d - 1)
    return [
      vertBlock('Đặt tính rồi tính (phép nhân):', [[a, '×', m], [rng.int(115, 240), '×', 4], [rng.int(24, 48), '×', 3], [rng.int(108, 195), '×', 5]]),
      longDiv('Đặt tính rồi tính (phép chia):', [[d * q, d], [d * q + r, d], [84, 4], [648, 3]]),
      exprBlk('Tính giá trị của biểu thức:', [
        `${rng.int(120, 260)} + ${rng.int(18, 45)} × 3`,
        `(${rng.int(240, 420)} − ${rng.int(60, 120)}) : 3`,
      ]),
    ]
  }

  // ===== CHỦ ĐỀ 7: ÔN TẬP HỌC KÌ 1 (Bài 43 – 44) =====
  if (kind === 'g3_hk1_geomeas') {
    const r = rng.int(3, 6), mm = rng.int(32, 66), tc = rng.int(20, 35)
    return [
      vizRow('Ôn tập Hình học & Đo lường Học kì 1:', [
        { vizType: 'circleGeo', h: 128, params: { showDiameter: true, showRadius: true, radiusVal: `${r} cm` }, caption: `Hình tròn r = ${r} cm` },
        { vizType: 'angleGeo', h: 128, params: { angleType: rng.pick(['right', 'acute', 'obtuse']), showSetSquare: true, vertex: 'O' }, caption: 'Kiểm tra góc bằng ê ke' },
        { vizType: 'measure3', h: 128, params: { mode: 'thermometer', temp: tc }, caption: 'Đọc nhiệt kế (°C)' },
      ]),
      fillEqs('Đổi đơn vị đo và tính:', [
        ['1 kg', 1000, 'g'], ['1 l', 1000, 'ml'],
        [`${rng.int(4, 9)} cm`, 0, 'mm'], [`Bán kính ${r} cm → Đường kính`, r * 2, 'cm'],
      ].map(([l, v, u]) => (v ? [l, v, u] : [l, parseInt(l, 10) * 10, u]))),
      word1(
        `Một khúc gỗ dài ${mm * 10} mm. Chú thợ mộc cưa đi ${mm * 4} mm để đóng kệ sách. Hỏi khúc gỗ còn lại dài bao nhiêu mi-li-mét?`,
        [`Dài: ${mm * 10} mm`, `Cưa đi: ${mm * 4} mm`, `Còn lại: ? mm`],
        'Độ dài khúc gỗ còn lại là:',
        `${mm * 10} − ${mm * 4} = ${mm * 6} (mm)`,
        `Đáp số: ${mm * 6} mm.`,
      ),
    ]
  }

  // g3_hk1_all (Bài 44: Ôn tập chung cuối Học kì 1)
  const d = rng.int(3, 6), q = rng.int(112, 160), r = rng.int(1, d - 1)
  const v1 = rng.int(16, 32), k = rng.int(2, 4)
  return [
    longDiv('Đặt tính rồi tính (phép chia):', [[d * q, d], [d * q + r, d], [rng.int(48, 96), 4]]),
    exprBlk('Tính giá trị của biểu thức:', [
      `${rng.int(120, 320)} + ${rng.int(16, 42)} × 4`,
      `(${rng.int(300, 480)} − ${rng.int(60, 120)}) : 6`,
    ]),
    vizRow('Quan sát hình và điền số thích hợp:', [
      { vizType: 'fraction', h: 112, params: { shape: rng.pick(['circle', 'square', 'rect']), parts: rng.pick([3, 4, 5, 6]), hideAnswer: true }, caption: 'Một phần mấy?' },
      { vizType: 'measure3', h: 112, params: { mode: 'dialScale', grams: rng.pick([250, 350, 450, 550]) }, caption: 'Đọc cân đồng hồ (g)' },
    ]),
    word2(
      `Kho thứ nhất có ${v1} bao gạo. Kho thứ hai có số bao gạo gấp ${k} lần kho thứ nhất. Hỏi cả hai kho có tất cả bao nhiêu bao gạo?`,
      [`Kho 1: ${v1} bao`, `Kho 2: gấp ${k} lần kho 1`, `Cả hai kho: ? bao`],
      'Số bao gạo ở kho thứ hai là:', `${v1} × ${k} = ${v1 * k} (bao)`,
      'Số bao gạo ở cả hai kho là:', `${v1} + ${v1 * k} = ${v1 + v1 * k} (bao)`,
      `Đáp số: ${v1 + v1 * k} bao gạo.`,
      { mode: 'times', label1: 'Kho 1', label2: 'Kho 2', val1: String(v1), val2: String(k), unit: 'bao', factor: k, showTotal: true },
    ),
  ]
}
