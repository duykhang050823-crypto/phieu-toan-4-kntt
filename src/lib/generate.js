import { makeRng } from './rng'
import { evalExpr, hasBorrow, hasCarryAdd, shiftNumbers, minNumber } from './math'
import { THEMES } from './themes'
import { uid } from './id'
import { lessonByNo } from '../data/curriculum'
import { CURATED } from '../data/curated'
import { generateGrade3Vol1 } from './grade3Vol1'
import { generateGrade3Vol2 } from './grade3Vol2'
import { generateGrade4Vol1 } from './grade4Vol1'
import { generateGrade4Vol2 } from './grade4Vol2'

export { uid }

const NAMES = ['An', 'Bình', 'Lan', 'Hà', 'Nam', 'Mai', 'Minh', 'Hoa']
const THINGS = ['quả cam', 'bông hoa', 'con ong', 'quả táo', 'cái kẹo', 'viên bi', 'quyển vở', 'cây bút chì']
const PAIRS = [['cat', 'fish'], ['bee', 'flower'], ['rabbit', 'carrot']]

/* ---------- Hồ sơ dạng bài theo `kind` ---------- */
const P = {
  num100: { op: ['+', '-'], max: 100, mode: 'nocarry', visual: 'seq', word: 'add' },
  numline: { op: ['+', '-'], max: 100, mode: 'nocarry', visual: 'numline', word: 'sub' },
  addsub100: { op: ['+', '-'], max: 100, mode: 'nocarry', visual: 'split', word: 'add', vertical: true },
  diff: { op: ['-'], max: 100, mode: 'nocarry', visual: 'split', word: 'diff', vertical: true },
  add20: { op: ['+'], max: 20, mode: 'cross10', visual: 'split', word: 'add' },
  sub20: { op: ['-'], max: 18, mode: 'cross10', visual: 'split', word: 'sub' },
  addsub20: { op: ['+', '-'], max: 18, mode: 'cross10', visual: 'split', word: 'add' },
  moreless: { op: ['+', '-'], max: 20, mode: 'any', visual: 'count', word: 'more' },
  kg: { op: ['+', '-'], max: 50, mode: 'any', unit: 'kg', visual: 'numline', word: 'unit' },
  lit: { op: ['+', '-'], max: 50, mode: 'any', unit: 'l', visual: 'numline', word: 'unit' },
  add100c: { op: ['+'], max: 100, mode: 'carry', visual: 'split', word: 'add', vertical: true },
  sub100c: { op: ['-'], max: 100, mode: 'carry', visual: 'split', word: 'sub', vertical: true },
  addsub100c: { op: ['+', '-'], max: 100, mode: 'carry', visual: 'split', word: 'add', vertical: true },
  shape2d: { special: 'shape2d', op: ['+'], max: 30, mode: 'any', word: 'unit', unit: 'cm' },
  time: { special: 'time', op: ['+'], max: 30, mode: 'any', word: 'add' },
  mul2: { op: ['×'], table: [2], visual: 'groups', word: 'mul' },
  mul3: { op: ['×'], table: [3], visual: 'groups', word: 'mul' },
  mul4: { op: ['×'], table: [4], visual: 'groups', word: 'mul' },
  mul5: { op: ['×'], table: [5], visual: 'groups', word: 'mul' },
  div2: { op: ['÷'], table: [2], visual: 'groups', word: 'div' },
  div3: { op: ['÷'], table: [3], visual: 'groups', word: 'div' },
  div4: { op: ['÷'], table: [4], visual: 'groups', word: 'div' },
  div5: { op: ['÷'], table: [5], visual: 'groups', word: 'div' },
  solid: { special: 'solid', op: ['+'], max: 10, mode: 'any', word: 'add' },
  dm: { op: ['+', '-'], max: 50, mode: 'any', unit: 'dm', visual: 'numline', word: 'unit' },
  m: { op: ['+', '-'], max: 50, mode: 'any', unit: 'm', visual: 'numline', word: 'unit' },
  km: { op: ['+', '-'], max: 50, mode: 'any', unit: 'km', visual: 'numline', word: 'unit' },
  num1000: { op: ['+', '-'], max: 1000, mode: 'hundreds', visual: 'seq1000', word: 'add' },
  add1000: { op: ['+'], max: 1000, mode: 'nocarry', visual: 'seq1000', word: 'add', vertical: true },
  add1000c: { op: ['+'], max: 1000, mode: 'carry', visual: 'seq1000', word: 'add', vertical: true },
  sub1000: { op: ['-'], max: 1000, mode: 'nocarry', visual: 'seq1000', word: 'sub', vertical: true },
  sub1000c: { op: ['-'], max: 1000, mode: 'carry', visual: 'seq1000', word: 'sub', vertical: true },
  stats: { special: 'stats', op: ['+'], max: 10, mode: 'any', word: 'add' },
}

const unitVn = { kg: 'ki-lô-gam', l: 'lít', cm: 'xăng-ti-mét', dm: 'đề-xi-mét', m: 'mét', km: 'ki-lô-mét' }

function gen(rng, p, forceOp) {
  const op = forceOp || rng.pick(p.op)
  let a = 0, b = 0, r = 0
  const lo = p.max > 100 ? 100 : 1
  if (op === '+') {
    for (let i = 0; i < 300; i++) {
      if (p.mode === 'hundreds') { a = rng.int(1, 9) * 100; b = rng.int(1, 9) * 100 }
      else if (p.mode === 'cross10') { a = rng.int(2, 9); b = rng.int(2, 9); if (a + b <= 10) continue }
      else { a = rng.int(lo, p.max - 1); b = rng.int(lo, p.max - 1) }
      if (p.max > 100 && p.mode !== 'hundreds') { a = rng.int(1, 8) * 100 + rng.int(0, 99); b = rng.int(1, 8) * 100 + rng.int(0, 99) }
      if (a + b > p.max - (p.max > 100 ? 1 : 0)) continue
      if (p.mode === 'carry' && !hasCarryAdd(a, b)) continue
      if (p.mode === 'nocarry' && hasCarryAdd(a, b)) continue
      if (p.mode === 'carry' && p.max <= 100 && a < 10 && b < 10) continue
      break
    }
    r = a + b
  } else if (op === '-') {
    for (let i = 0; i < 300; i++) {
      if (p.mode === 'hundreds') { a = rng.int(2, 9) * 100; b = rng.int(1, a / 100 - 1) * 100 }
      else if (p.mode === 'cross10') { a = rng.int(11, p.max); b = rng.int((a % 10) + 1, 9); if (b > 9 || a - b >= 10) continue }
      else if (p.max > 100) { a = rng.int(2, 9) * 100 + rng.int(0, 99); b = rng.int(1, a - 1 > 899 ? 899 : a - 1) }
      else { a = rng.int(lo + 4, p.max - 1); b = rng.int(1, a - 1) }
      if (b >= a) continue
      if (p.mode === 'carry' && !hasBorrow(a, b)) continue
      if (p.mode === 'nocarry' && hasBorrow(a, b)) continue
      break
    }
    r = a - b
  } else if (op === '×') {
    a = rng.pick(p.table); b = rng.int(1, 10); r = a * b
  } else {
    const t = rng.pick(p.table); const q = rng.int(1, 10)
    a = t * q; b = t; r = q
  }
  return { a, b, op: op === '-' ? '−' : op, r }
}

/* ---------- Hàm dựng mục (item) ---------- */
export const eqItem = (e, unit) => ({ k: 'eq', left: unit ? `${e.a} ${unit} ${e.op} ${e.b}${['×', '÷'].includes(e.op) ? '' : ' ' + unit}` : `${e.a} ${e.op} ${e.b}`, unit: unit || '', ans: String(e.r) })
export const eq2Item = (pre, post, ans) => ({ k: 'eq2', pre, post, ans: String(ans) })
export const cellsItem = (vals, blanks, line) => ({ k: 'cells', line: !!line, cells: vals.map((v, i) => (blanks.includes(i) ? { a: String(v) } : { t: String(v) })) })
export const splitItem = (total, a, b, hide) => ({
  k: 'split',
  cells: [hide === 't' ? { a: String(total) } : { t: String(total) }, hide === 'a' ? { a: String(a) } : { t: String(a) }, hide === 'b' ? { a: String(b) } : { t: String(b) }],
})
export const countItem = (icon, n, label = '') => ({ k: 'count', icon, n, label })
export const groupsItem = (icon, per, groups) => ({ k: 'groups', icon, per, groups })

const block = (type, prompt, extra, goals = ['kp', 'hd', 'lt']) => ({ id: uid(), type, prompt, icon: null, goals, style: {}, ...extra })
export const fill = (prompt, items, icon) => ({ ...block('fill', prompt, { items }), icon: icon || null })
export const vertical = (prompt, items) => block('vertical', prompt, { items })
export const compare = (prompt, items) => block('compare', prompt, { items })
export const truefalse = (prompt, items) => block('truefalse', prompt, { items })
export const match = (prompt, left, right, map) => block('match', prompt, { left, right, map })
export const wordBlock = (w) => block('word', 'Giải bài toán', { sumLines: 3, lines: 4, ...w })

/* ---------- 6 DẠNG BÀI TẬP SINH ĐỘNG MỚI ---------- */
export const chainBlock = (style = 'train', start = '18', steps = [{ op: '+ 7' }, { op: '− 9' }, { op: '+ 14' }], prompt) =>
  block('chain', prompt || 'Tính nhẩm rồi điền số thích hợp vào dấu ?', { style, start: String(start), steps })

export const mazeBlock = (opts = {}) => block('maze', opts.prompt || 'Mê cung toán học: Tô màu đường đi theo các ô có số tròn chục', {
  mazeTheme: opts.mazeTheme || 'mouse',
  size: opts.size || 3,
  cells: opts.cells || ['10', '15', '23', '20', '30', '47', '12', '40', '50'],
  path: opts.path || [0, 3, 4, 7, 8],
})

export const colorByBlock = (opts = {}) => block('colorby', opts.prompt || 'Tô màu theo kết quả phép tính', {
  shape: opts.shape || 'apple',
  threshold: opts.threshold ?? 15,
  hiColor: opts.hiColor || 'đỏ',
  loColor: opts.loColor || 'xanh',
  items: opts.items || [
    { expr: '9 + 8' }, { expr: '7 + 5' }, { expr: '8 + 9' },
    { expr: '6 + 7' }, { expr: '9 + 7' }, { expr: '8 + 4' },
  ],
})

export const spotFixBlock = (opts = {}) => block('spotfix', opts.prompt || 'Giúp Rô-bốt kiểm tra phép tính: Khoanh Đ/S rồi đặt tính lại cho đúng', {
  icon: 'robot',
  items: opts.items || [
    { a: '36', b: '27', op: '+', shown: '53', misaligned: false },
    { a: '45', b: '8', op: '+', shown: '125', misaligned: true },
    { a: '62', b: '19', op: '−', shown: '43', misaligned: false },
  ],
})

export const measureBlock = (opts = {}) => block('measure', opts.prompt || 'Quan sát hình rồi viết số thích hợp vào ô trống', {
  items: opts.items || [
    { kind: 'scale', itemIcon: 'apple', itemLabel: 'Túi táo', weights: [2, 1], unit: 'kg' },
    { kind: 'jug', count: 3, unit: 'l', label: 'Bình nước đựng' },
    { kind: 'ruler', length: 7, unit: 'cm', objIcon: 'pencil', label: 'Bút chì dài' },
  ],
})

export const mcqBlock = (opts = {}) => block('mcq', opts.prompt || 'Khoanh tròn vào chữ đặt trước đáp án đúng', {
  shape: opts.shape || 'cloud',
  question: opts.question || 'Kết quả của phép tính 28 + 15 là bao nhiêu?',
  options: opts.options || [
    { key: 'A', text: '33' },
    { key: 'B', text: '43' },
    { key: 'C', text: '42' },
    { key: 'D', text: '53' },
  ],
  correct: opts.correct ?? 1,
})

/* ---------- Khối bài tập sư phạm chuyên biệt Toán 3 – KNTT ---------- */
export const longDivBlock = (items) => block('longdiv', 'Đặt tính rồi tính:', {
  items: items || [
    { dividend: '847', divisor: '4' },
    { dividend: '635', divisor: '5' },
    { dividend: '2486', divisor: '3' },
    { dividend: '12456', divisor: '6' },
  ],
})

export const exprBlock = (items) => block('expr', 'Tính giá trị của biểu thức:', {
  items: items || [
    { label: 'a)', expr: '125 + 36 × 4' },
    { label: 'b)', expr: '(480 − 120) : 6' },
    { label: 'c)', expr: '840 : 4 + 195' },
    { label: 'd)', expr: '6 × (145 − 85)' },
  ],
})

export const word2StepBlock = () => block('word', 'Giải bài toán sau (2 bước tính):', {
  steps: 2,
  lines: 6,
  showDiagram: true,
  diagram: { mode: 'times', label1: 'Thùng nhỏ', label2: 'Thùng lớn', val1: '18', val2: '3', unit: 'l', factor: 3, showTotal: true },
  text: 'Thùng nhỏ đựng 18 l dầu. Thùng lớn đựng số dầu gấp 3 lần thùng nhỏ. Hỏi cả hai thùng đựng tất cả bao nhiêu lít dầu?',
  sum: ['Thùng nhỏ: 18 l dầu', 'Thùng lớn: gấp 3 lần thùng nhỏ', 'Cả hai thùng: ? l dầu'],
  solutionStatement: 'Số lít dầu thùng lớn đựng là:',
  calculation: '18 × 3 = 54 (l)',
  solutionStatement2: 'Số lít dầu cả hai thùng đựng là:',
  calculation2: '18 + 54 = 72 (l)',
  finalAnswer: 'Đáp số: 72 l dầu.',
})

export const statsTableBlock = () => block('statstable', 'Quan sát bảng số liệu sau rồi trả lời câu hỏi:', {
  headers: ['Tổ', 'Tổ 1', 'Tổ 2', 'Tổ 3', 'Tổ 4'],
  rows: [['Số quyển sách đọc trong tuần', '18', '24', '20', '26']],
  questions: [
    { q: 'Tổ nào đọc được nhiều sách nhất?', ans: 'Tổ 4' },
    { q: 'Cả 4 tổ đọc được tất cả bao nhiêu quyển sách?', ans: '88 quyển' },
  ],
  prob: {
    text: 'Trong hộp có 3 bi xanh và 2 bi đỏ. Lấy ngẫu nhiên 1 viên bi. Khả năng lấy được bi vàng là:',
    answer: 'Không thể',
  },
})

/* ---------- Khối Đánh giá & Khen thưởng (có thể xóa, ẩn/hiện, kéo thả) ---------- */
export const selfEvalBlock = () => block('selfeval', 'Góc tự đánh giá & Chinh phục', {
  evalNote: 'Bài em thấy thú vị nhất / cần hỏi thêm: …………………………',
  hidden: false,
})
export const praiseBlock = (praise = '', stars = 0) => block('praise', 'Lời nhận xét của thầy/cô', { praise, stars, hidden: false })
export const footerBlock = (praise = '', stars = 0) => block('footer', 'Đánh giá & Khen thưởng', {
  evalTitle: 'Góc tự đánh giá & Chinh phục',
  evalNote: 'Bài em thấy thú vị nhất / cần hỏi thêm: …………………………',
  praiseTitle: 'Lời nhận xét của thầy/cô',
  praise,
  stars,
  showEval: true,
  showPraise: true,
  hidden: false,
})

/* ---------- Bài toán có lời văn (chuẩn 3 dòng Toán Tiểu học VN – KNTT) ---------- */
export function makeWord(type, v) {
  const { a, b, th, nm, unit } = v
  switch (type) {
    case 'add':
      return {
        text: `${nm} có ${a} ${th}. ${nm} được cho thêm ${b} ${th}. Hỏi ${nm} có tất cả bao nhiêu ${th}?`,
        sum: [`Có: ${a} ${th}`, `Thêm: ${b} ${th}`, `Có tất cả: ? ${th}`],
        solutionStatement: `Số ${th} ${nm} có tất cả là:`,
        calculation: `${a} + ${b} = ${a + b} (${th})`,
        finalAnswer: `Đáp số: ${a + b} ${th}.`,
      }
    case 'sub':
      return {
        text: `${nm} có ${a} ${th}. ${nm} cho bạn ${b} ${th}. Hỏi ${nm} còn lại bao nhiêu ${th}?`,
        sum: [`Có: ${a} ${th}`, `Cho bạn: ${b} ${th}`, `Còn lại: ? ${th}`],
        solutionStatement: `Số ${th} ${nm} còn lại là:`,
        calculation: `${a} − ${b} = ${a - b} (${th})`,
        finalAnswer: `Đáp số: ${a - b} ${th}.`,
      }
    case 'more':
      return {
        text: `Hàng trên có ${a} ${th}. Hàng dưới nhiều hơn hàng trên ${b} ${th}. Hỏi hàng dưới có bao nhiêu ${th}?`,
        sum: [`Hàng trên: ${a} ${th}`, `Hàng dưới nhiều hơn: ${b} ${th}`, `Hàng dưới: ? ${th}`],
        solutionStatement: `Số ${th} hàng dưới có là:`,
        calculation: `${a} + ${b} = ${a + b} (${th})`,
        finalAnswer: `Đáp số: ${a + b} ${th}.`,
      }
    case 'less':
      return {
        text: `Hàng trên có ${a} ${th}. Hàng dưới ít hơn hàng trên ${b} ${th}. Hỏi hàng dưới có bao nhiêu ${th}?`,
        sum: [`Hàng trên: ${a} ${th}`, `Hàng dưới ít hơn: ${b} ${th}`, `Hàng dưới: ? ${th}`],
        solutionStatement: `Số ${th} hàng dưới có là:`,
        calculation: `${a} − ${b} = ${a - b} (${th})`,
        finalAnswer: `Đáp số: ${a - b} ${th}.`,
      }
    case 'diff': {
      const m2 = nm === 'Mai' ? 'Nam' : 'Mai'
      return {
        text: `${nm} có ${a} ${th}, ${m2} có ${b} ${th}. Hỏi ${nm} nhiều hơn ${m2} bao nhiêu ${th}?`,
        sum: [`${nm}: ${a} ${th}`, `${m2}: ${b} ${th}`, `${nm} nhiều hơn: ? ${th}`],
        solutionStatement: `Số ${th} ${nm} nhiều hơn ${m2} là:`,
        calculation: `${a} − ${b} = ${a - b} (${th})`,
        finalAnswer: `Đáp số: ${a - b} ${th}.`,
      }
    }
    case 'mul':
      return {
        text: `Mỗi hộp có ${a} ${th}. Hỏi ${b} hộp như vậy có tất cả bao nhiêu ${th}?`,
        sum: [`1 hộp: ${a} ${th}`, `${b} hộp: ? ${th}`],
        solutionStatement: `Số ${th} có tất cả là:`,
        calculation: `${a} × ${b} = ${a * b} (${th})`,
        finalAnswer: `Đáp số: ${a * b} ${th}.`,
      }
    case 'div':
      return {
        text: `Có ${a} ${th} chia đều vào ${b} hộp. Hỏi mỗi hộp có bao nhiêu ${th}?`,
        sum: [`${b} hộp: ${a} ${th}`, `1 hộp: ? ${th}`],
        solutionStatement: `Số ${th} trong mỗi hộp là:`,
        calculation: `${a} ÷ ${b} = ${a / b} (${th})`,
        finalAnswer: `Đáp số: ${a / b} ${th}.`,
      }
    case 'unit-add': {
      const s = {
        kg: `Bao gạo cân ${a} kg, bao ngô cân ${b} kg. Cả hai bao cân nặng bao nhiêu ki-lô-gam?`,
        l: `Thùng thứ nhất có ${a} l nước, thùng thứ hai có ${b} l nước. Cả hai thùng có bao nhiêu lít nước?`,
        cm: `Sợi dây xanh dài ${a} cm, sợi dây đỏ dài ${b} cm. Cả hai sợi dây dài bao nhiêu xăng-ti-mét?`,
      }[unit] || `Đoạn đường thứ nhất dài ${a} ${unit}, đoạn thứ hai dài ${b} ${unit}. Cả hai đoạn dài bao nhiêu ${unitVn[unit]}?`
      const stmt = {
        kg: 'Cả hai bao cân nặng số ki-lô-gam là:',
        l: 'Cả hai thùng có số lít nước là:',
        cm: 'Cả hai sợi dây dài số xăng-ti-mét là:',
      }[unit] || `Cả hai đoạn dài số ${unitVn[unit]} là:`
      return {
        text: s,
        sum: [`Thứ nhất: ${a} ${unit}`, `Thứ hai: ${b} ${unit}`, `Cả hai: ? ${unit}`],
        solutionStatement: stmt,
        calculation: `${a} + ${b} = ${a + b} (${unit})`,
        finalAnswer: `Đáp số: ${a + b} ${unit}.`,
      }
    }
    default: {
      const s = {
        kg: `Có ${a} kg gạo, đã dùng ${b} kg. Hỏi còn lại bao nhiêu ki-lô-gam gạo?`,
        l: `Can có ${a} l dầu, đã rót ra ${b} l. Hỏi trong can còn lại bao nhiêu lít dầu?`,
      }[unit] || `Đoạn dây dài ${a} ${unit}, cắt đi ${b} ${unit}. Hỏi đoạn dây còn lại dài bao nhiêu ${unitVn[unit]}?`
      const stmt = {
        kg: 'Số ki-lô-gam gạo còn lại là:',
        l: 'Số lít dầu trong can còn lại là:',
      }[unit] || `Đoạn dây còn lại dài số ${unitVn[unit]} là:`
      return {
        text: s,
        sum: [`Có: ${a} ${unit}`, `Bớt: ${b} ${unit}`, `Còn lại: ? ${unit}`],
        solutionStatement: stmt,
        calculation: `${a} − ${b} = ${a - b} (${unit})`,
        finalAnswer: `Đáp số: ${a - b} ${unit}.`,
      }
    }
  }
}

function autoWord(rng, p, easy) {
  const kind = p.word
  const nm = rng.pick(NAMES), th = rng.pick(THINGS)
  if (kind === 'unit') {
    const e = gen(rng, p, rng.pick(['+', '-']))
    return wordBlock(makeWord(e.op === '+' ? 'unit-add' : 'unit-sub', { a: e.a, b: e.b, nm, th, unit: p.unit }))
  }
  if (kind === 'mul' || kind === 'div') {
    const e = gen(rng, p, kind === 'mul' ? '×' : '÷')
    return wordBlock(makeWord(kind, { a: e.a, b: e.b, nm, th }))
  }
  if (kind === 'more') {
    const e = gen(rng, { ...p, op: ['+'], max: 20, mode: 'any' }, '+')
    const less = rng.next() > 0.5
    return wordBlock(makeWord(less ? 'less' : 'more', { a: Math.max(e.a, e.b), b: Math.min(e.a, e.b), nm, th: rng.pick(['cây', 'bông hoa', 'con gà']) }))
  }
  if (kind === 'diff') {
    const e = gen(rng, p, '-')
    return wordBlock(makeWord('diff', { a: e.a, b: e.b, nm, th }))
  }
  const op = easy ? '+' : kind === 'sub' ? '-' : rng.pick(p.op)
  const e = gen(rng, p, op)
  return wordBlock(makeWord(op === '+' ? 'add' : 'sub', { a: e.a, b: e.b, nm, th }))
}

const nOf = (rng, p, n, forceOp) => {
  const out = []
  const seen = new Set()
  let guard = 0
  while (out.length < n && guard++ < 250) {
    const e = gen(rng, p, forceOp)
    const key = `${e.a}${e.op}${e.b}`
    if (!seen.has(key)) {
      seen.add(key)
      out.push(e)
    }
  }
  while (out.length < n) out.push(gen(rng, p, forceOp))
  return out
}

const TIME_SCENARIOS = [
  [
    ['1 ngày có', 'giờ', 24],
    ['1 giờ có', 'phút', 60],
    ['2 giờ chiều còn gọi là', 'giờ', 14],
    ['5 giờ chiều còn gọi là', 'giờ', 17],
    ['Một tuần lễ có', 'ngày', 7],
    ['Một năm có', 'tháng', 12],
  ],
  [
    ['3 giờ chiều còn gọi là', 'giờ', 15],
    ['7 giờ tối còn gọi là', 'giờ', 19],
    ['Tháng 4 có', 'ngày', 30],
    ['Tháng 3 có', 'ngày', 31],
    ['1 giờ rưỡi gồm 1 giờ và', 'phút', 30],
    ['1 ngày đêm có', 'giờ', 24],
  ],
  [
    ['1 giờ chiều còn gọi là', 'giờ', 13],
    ['4 giờ chiều còn gọi là', 'giờ', 16],
    ['8 giờ tối còn gọi là', 'giờ', 20],
    ['Tháng 6 có', 'ngày', 30],
    ['Tháng 5 có', 'ngày', 31],
    ['Tháng 12 có', 'ngày', 31],
  ],
  [
    ['6 giờ chiều còn gọi là', 'giờ', 18],
    ['9 giờ tối còn gọi là', 'giờ', 21],
    ['10 giờ đêm còn gọi là', 'giờ', 22],
    ['Tháng 9 có', 'ngày', 30],
    ['Tháng 1 có', 'ngày', 31],
    ['Nửa giờ có', 'phút', 30],
  ],
]

const TIME_MCQS = [
  { q: 'Kim ngắn chỉ số 7, kim dài chỉ số 3. Đồng hồ chỉ mấy giờ?', opts: ['7 giờ 15 phút', '7 giờ 30 phút', '3 giờ 35 phút', '7 giờ 3 phút'], ans: 0 },
  { q: 'Kim ngắn chỉ giữa số 8 và 9, kim dài chỉ số 6. Đồng hồ chỉ mấy giờ?', opts: ['8 giờ 15 phút', '8 giờ 30 phút', '9 giờ 30 phút', '6 giờ 40 phút'], ans: 1 },
  { q: '15 giờ còn gọi là mấy giờ chiều?', opts: ['2 giờ chiều', '4 giờ chiều', '3 giờ chiều', '5 giờ chiều'], ans: 2 },
  { q: '20 giờ còn gọi là mấy giờ tối?', opts: ['7 giờ tối', '9 giờ tối', '6 giờ tối', '8 giờ tối'], ans: 3 },
  { q: 'Nếu thứ Ba là ngày 10 thì thứ Sáu cùng tuần là ngày bao nhiêu?', opts: ['Ngày 13', 'Ngày 12', 'Ngày 14', 'Ngày 15'], ans: 0 },
  { q: 'Tháng nào dưới đây có đúng 30 ngày?', opts: ['Tháng 1', 'Tháng 4', 'Tháng 5', 'Tháng 7'], ans: 1 },
]

const SHAPE2D_MCQS = [
  { q: 'Hình tứ giác có mấy cạnh và mấy đỉnh?', opts: ['3 cạnh, 3 đỉnh', '4 cạnh, 4 đỉnh', '5 cạnh, 5 đỉnh', '2 cạnh, 2 đỉnh'], ans: 1 },
  { q: 'Đường gấp khúc ABCD gồm mấy đoạn thẳng?', opts: ['2 đoạn thẳng', '4 đoạn thẳng', '3 đoạn thẳng', '5 đoạn thẳng'], ans: 2 },
  { q: 'Ba điểm thẳng hàng là ba điểm cùng nằm trên:', opts: ['Một đường thẳng', 'Một đường cong', 'Một hình tròn', 'Ba đường khác nhau'], ans: 0 },
  { q: 'Đường gấp khúc MNPQ có các đoạn dài 4 cm, 5 cm, 6 cm. Độ dài đường gấp khúc là:', opts: ['14 cm', '16 cm', '13 cm', '15 cm'], ans: 3 },
  { q: 'Hình nào sau đây KHÔNG phải là hình tứ giác?', opts: ['Hình chữ nhật', 'Hình vuông', 'Hình tam giác', 'Hình thang'], ans: 2 },
]

const SOLID_MCQS = [
  { q: 'Quả bóng đá có dạng hình khối nào?', opts: ['Khối trụ', 'Khối cầu', 'Khối lập phương', 'Khối hộp chữ nhật'], ans: 1 },
  { q: 'Lon sữa bò (hộp sữa đặc) có dạng hình khối nào?', opts: ['Khối trụ', 'Khối cầu', 'Khối lập phương', 'Hình tam giác'], ans: 0 },
  { q: 'Viên xúc xắc (con súc sắc) có dạng hình khối nào?', opts: ['Khối cầu', 'Khối trụ', 'Khối lập phương', 'Đường gấp khúc'], ans: 2 },
  { q: 'Hộp bút hình chữ nhật hoặc viên gạch có dạng hình khối nào?', opts: ['Khối cầu', 'Khối trụ', 'Khối lập phương', 'Khối hộp chữ nhật'], ans: 3 },
  { q: 'Hình khối nào có thể lăn được về mọi hướng?', opts: ['Khối lập phương', 'Khối hộp chữ nhật', 'Khối cầu', 'Hình tứ giác'], ans: 2 },
]

const STATS_MCQS = [
  { q: 'Trong hộp chỉ toàn bi màu đỏ. Nhắm mắt lấy ra 1 viên bi thì:', opts: ['Chắc chắn lấy được bi đỏ', 'Có thể lấy được bi xanh', 'Không thể lấy được bi đỏ', 'Chắc chắn lấy được bi vàng'], ans: 0 },
  { q: 'Trong túi có 3 quả táo và 2 quả cam. Nhắm mắt lấy 1 quả thì việc lấy được quả cam là:', opts: ['Chắc chắn', 'Có thể', 'Không thể', 'Sai'], ans: 1 },
  { q: 'Trong hộp chỉ có 5 bút chì màu xanh. Việc lấy ra 1 bút chì màu đỏ là:', opts: ['Chắc chắn', 'Có thể', 'Không thể', 'Đúng'], ans: 2 },
  { q: 'Mặt trời mọc ở hướng Đông vào buổi sáng là sự việc:', opts: ['Chắc chắn', 'Có thể', 'Không thể', 'Chưa rõ'], ans: 0 },
  { q: 'Khi tung một đồng xu, việc xuất hiện mặt ngửa là sự việc:', opts: ['Chắc chắn', 'Không thể', 'Có thể', 'Vô lý'], ans: 2 },
]

const STATS_SCENES = [
  { title: 'Kiểm đếm trái cây trong giỏ lớp 3A', items: [['apple', 'quả táo'], ['carrot', 'củ cà rốt'], ['flower', 'bông hoa'], ['star', 'ngôi sao']] },
  { title: 'Biểu đồ tranh các con vật yêu thích', items: [['cat', 'con mèo'], ['rabbit', 'con thỏ'], ['fish', 'con cá'], ['frog', 'con ếch']] },
  { title: 'Kiểm đếm đồ dùng học tập của tổ 1', items: [['book', 'quyển sách'], ['pencil', 'bút chì'], ['balloon', 'bóng bay'], ['kite', 'cánh diều']] },
  { title: 'Kiểm đếm đồ vật trong góc thiên nhiên', items: [['leaf', 'chiếc lá'], ['bee', 'con ong'], ['mushroom', 'cây nấm'], ['tree', 'cây xanh']] },
  { title: 'Biểu đồ tranh phương tiện & đồ chơi', items: [['train', 'tàu hỏa'], ['boat', 'thuyền'], ['rocket', 'tên lửa'], ['robot', 'rô-bốt']] },
]

function makeShuffledMcq(rng, spec, prompt) {
  const indexed = spec.opts.map((text, idx) => ({ text, ok: idx === spec.ans }))
  const shuffled = rng.shuffle(indexed)
  const keys = ['A', 'B', 'C', 'D']
  return mcqBlock({
    prompt: prompt || 'Khoanh tròn vào chữ đặt trước đáp án đúng',
    shape: rng.pick(['cloud', 'star', 'leaf']),
    question: spec.q,
    options: shuffled.map((o, i) => ({ key: keys[i], text: o.text })),
    correct: shuffled.findIndex((o) => o.ok),
  })
}

function coreFill(rng, p, n, prompt) {
  if (p.special === 'time') {
    const set = rng.pick(TIME_SCENARIOS)
    return fill(prompt || 'Số ? (Xem giờ & ngày tháng)', rng.shuffle(set).slice(0, Math.min(n, set.length)).map(([a, b, c]) => eq2Item(a, b, c)))
  }
  if (p.special === 'shape2d') {
    const unit = rng.pick(['cm', 'dm'])
    const items = []
    const seen = new Set()
    while (items.length < Math.min(n, 4)) {
      const segs = rng.next() > 0.4 ? [rng.int(2, 9), rng.int(2, 9), rng.int(2, 9)] : [rng.int(3, 12), rng.int(3, 12)]
      const left = segs.map((v) => `${v} ${unit}`).join(' + ')
      if (seen.has(left)) continue
      seen.add(left)
      items.push({ k: 'eq', left, unit, ans: String(segs.reduce((s, v) => s + v, 0)) })
    }
    return fill(prompt || 'Tính độ dài đường gấp khúc (Số ?)', items)
  }
  if (p.special === 'solid') {
    const shapes = [['cylinder', 'khối trụ'], ['sphere', 'khối cầu'], ['cube', 'khối lập phương'], ['box', 'khối hộp chữ nhật']]
    return fill(prompt || 'Đếm số hình khối rồi viết vào ô trống', rng.shuffle(shapes).slice(0, Math.min(n, 4)).map(([ic, nm]) => countItem(ic, rng.int(2, 8), nm)))
  }
  if (p.special === 'stats') {
    const scene = rng.pick(STATS_SCENES)
    return fill(prompt || scene.title, rng.shuffle(scene.items).slice(0, Math.min(n, 4)).map(([ic, lb]) => countItem(ic, rng.int(2, 9), lb)))
  }
  return fill(prompt || 'Số ?', nOf(rng, p, n).map((e) => eqItem(e, p.unit)))
}

function visualFill(rng, p) {
  const v = p.visual
  if (p.special) return coreFill(rng, p, 4, 'Quan sát rồi viết số vào ô trống')
  if (v === 'groups') {
    const t = p.table[0]
    const ic = rng.pick(['apple', 'carrot', 'bee', 'flower'])
    return fill('Quan sát hình rồi viết số vào ô trống', [groupsItem(ic, t, rng.int(2, 4)), groupsItem(rng.pick(['star', 'fish', 'balloon']), t, rng.int(3, 5))])
  }
  if (v === 'count') {
    const e = gen(rng, { ...p, op: ['+'], max: 12, mode: 'any' }, '+')
    return fill('Đếm rồi viết số vào ô trống', [countItem('flower', Math.min(e.a, e.b) + 2), countItem('bee', Math.max(e.a, e.b) + 1)])
  }
  if (v === 'numline' || v === 'seq') {
    const step = p.unit ? 5 : 1
    const s = rng.int(0, 90)
    return fill('Số ? trên tia số', [cellsItem([s, s + step, s + 2 * step, s + 3 * step, s + 4 * step, s + 5 * step], [1, 4], true), cellsItem([s + 10, s + 11, s + 12, s + 13, s + 14, s + 15], [2, 5], false)])
  }
  if (v === 'seq1000') {
    const s = rng.int(1, 6) * 100
    return fill('Viết số thích hợp vào ô trống', [cellsItem([s, s + 100, s + 200, s + 300, s + 400], [1, 3], true), cellsItem([s + 10, s + 20, s + 30, s + 40, s + 50], [2, 4], false)])
  }
  const items = []
  const hides = ['t', 'b', 'a']
  for (let i = 0; i < 3; i++) {
    const e = gen(rng, { ...p, op: p.op, max: Math.min(p.max, 20), mode: p.max <= 20 ? p.mode : 'any' })
    if (e.op === '+') items.push(splitItem(e.r, e.a, e.b, hides[i]))
    else items.push(splitItem(e.a, e.b, e.r, hides[i]))
  }
  return fill('Tách – gộp số (Số ?)', items)
}

function compareBlock(rng, p, n = 4) {
  const items = []
  const sp = p.special ? { op: ['+', '-'], max: 20, mode: 'any' } : p
  for (let i = 0; i < n; i++) {
    const e = gen(rng, sp)
    const e2 = gen(rng, sp)
    const roll = rng.int(0, 2)
    const r = roll === 0 ? String(e2.r) : roll === 1 ? String(e.r) : `${e2.a} ${e2.op} ${e2.b}`
    items.push({ l: `${e.a} ${e.op} ${e.b}`, r })
  }
  return compare('Điền dấu >, <, = vào chỗ chấm', items)
}

function tfBlock(rng, p, n = 3) {
  const sp = p.special ? { op: ['+', '-'], max: 20, mode: 'any' } : p
  const items = Array.from({ length: n }, () => {
    const e = gen(rng, sp)
    const wrong = rng.next() > 0.5
    const r = wrong ? e.r + rng.pick([-2, -1, 1, 2, 10].filter((d) => e.r + d > 0)) : e.r
    return { text: `${e.a} ${e.op} ${e.b} = ${r}` }
  })
  return truefalse('Đúng ghi Đ, sai ghi S', items)
}

function verticalBlock(rng, p, n = 4) {
  const ops = p.op.filter((o) => o === '+' || o === '-')
  const items = nOf(rng, p, n, ops.length === 1 ? ops[0] : undefined).map((e) => ({
    a: String(e.a),
    b: String(e.b),
    op: e.op,
  }))
  return vertical('Đặt tính rồi tính', items)
}

function matchBlock(rng, p) {
  if (p.special === 'solid') return solidMatch(rng)
  if (p.special === 'time') {
    const pairs = rng.shuffle([
      ['1 giờ chiều', '13 giờ'], ['2 giờ chiều', '14 giờ'], ['3 giờ chiều', '15 giờ'],
      ['4 giờ chiều', '16 giờ'], ['5 giờ chiều', '17 giờ'], ['7 giờ tối', '19 giờ'],
      ['8 giờ tối', '20 giờ'], ['9 giờ tối', '21 giờ'],
    ]).slice(0, 3)
    const order = rng.shuffle([0, 1, 2])
    const left = pairs.map(([l]) => ({ icon: 'sun', label: l }))
    const right = order.map((i) => ({ icon: 'star', label: pairs[i][1] }))
    const map = left.map((_, i) => order.indexOf(i))
    return match('Nối giờ buổi chiều/tối với giờ tương ứng trên đồng hồ 24 giờ', left, right, map)
  }
  const pairs = rng.shuffle(PAIRS)
  const used = new Set()
  const es = []
  let guard = 0
  const sp = p.special ? { op: ['+', '-'], max: 20, mode: 'any' } : p
  while (es.length < 3 && guard++ < 150) {
    const e = gen(rng, sp)
    if (!used.has(e.r)) { used.add(e.r); es.push(e) }
  }
  const order = rng.shuffle([0, 1, 2])
  const left = es.map((e, i) => ({ icon: pairs[i][0], label: `${e.a} ${e.op} ${e.b}` }))
  const right = order.map((i) => ({ icon: pairs[i][1], label: String(es[i].r) }))
  const map = left.map((_, i) => order.indexOf(i))
  return match('Nối phép tính với kết quả đúng (mèo tìm cá, ong tìm hoa, thỏ tìm cà rốt)', left, right, map)
}
export function solidMatch(rng) {
  const pool = [
    { icon: 'cylinder', name: 'khối trụ' },
    { icon: 'sphere', name: 'khối cầu' },
    { icon: 'cube', name: 'khối lập phương' },
    { icon: 'box', name: 'khối hộp chữ nhật' },
  ]
  const picked = rng ? rng.shuffle(pool).slice(0, 3) : pool.slice(0, 3)
  const order = rng ? rng.shuffle([0, 1, 2]) : [1, 2, 0]
  const l = picked.map((x) => ({ icon: x.icon, label: '' }))
  const r = order.map((i) => ({ icon: null, label: picked[i].name }))
  const map = l.map((_, i) => order.indexOf(i))
  return match('Nối mỗi hình với tên gọi đúng', l, r, map)
}

function makeDynamicMeasure(rng, unit) {
  const items = []
  if (unit === 'kg') {
    const labels = rng.shuffle(['Túi táo', 'Quả dưa hấu', 'Bao gạo nhỏ', 'Túi cam'])
    const wSets = [[1, 2], [2, 2], [5, 1], [5, 2], [1, 1, 2]]
    items.push(
      { kind: 'scale', itemIcon: 'apple', itemLabel: labels[0], weights: rng.pick(wSets), unit: 'kg' },
      { kind: 'scale', itemIcon: 'carrot', itemLabel: labels[1], weights: rng.pick(wSets), unit: 'kg' },
    )
  } else if (unit === 'l') {
    const labels = rng.shuffle(['Bình nước đựng', 'Can mật ong đựng', 'Xô nước đựng'])
    items.push(
      { kind: 'jug', count: rng.int(2, 6), unit: 'l', label: labels[0] },
      { kind: 'jug', count: rng.int(2, 6), unit: 'l', label: labels[1] },
    )
  } else {
    const objs = rng.shuffle([['pencil', 'Bút chì dài'], ['carrot', 'Băng giấy dài'], ['leaf', 'Chiếc lá dài']])
    items.push(
      { kind: 'ruler', length: rng.int(4, 11), unit: 'cm', objIcon: objs[0][0], label: objs[0][1] },
      { kind: 'ruler', length: rng.int(4, 11), unit: 'cm', objIcon: objs[1][0], label: objs[1][1] },
    )
  }
  return measureBlock({ items })
}

export function generateBlocks(kind, goal, seed) {
  if (typeof kind === 'string' && kind.startsWith('g4v2_')) {
    return generateGrade4Vol2(kind, goal, seed)
  }
  if (typeof kind === 'string' && kind.startsWith('g4_')) {
    return generateGrade4Vol1(kind, goal, seed)
  }
  if (typeof kind === 'string' && kind.startsWith('g3v2_')) {
    return generateGrade3Vol2(kind, goal, seed)
  }
  if (typeof kind === 'string' && kind.startsWith('g3_')) {
    return generateGrade3Vol1(kind, goal, seed)
  }
  const rng = makeRng(seed)
  const p = P[kind] || P.add20
  const vert = p.vertical && p.max >= 50

  // Các chuyên đề đặc thù: Thời gian, Hình phẳng, Hình khối, Thống kê & Xác suất
  if (p.special === 'time') {
    const mcq = makeShuffledMcq(rng, rng.pick(TIME_MCQS))
    if (goal === 'kp') return [coreFill(rng, p, 4, 'Điền số thích hợp (Ngày – giờ – phút)'), mcq, autoWord(rng, P.add20, true)]
    if (goal === 'hd') return [coreFill(rng, p, 4, 'Số ?'), matchBlock(rng, p), mcq]
    return [coreFill(rng, p, 4, 'Số ? (Xem giờ & ngày tháng)'), matchBlock(rng, p), mcq, autoWord(rng, P.addsub20)]
  }
  if (p.special === 'shape2d') {
    const mcq = makeShuffledMcq(rng, rng.pick(SHAPE2D_MCQS))
    const meas = makeDynamicMeasure(rng, 'cm')
    if (goal === 'kp') return [meas, coreFill(rng, p, 3, 'Tính độ dài đường gấp khúc'), mcq]
    if (goal === 'hd') return [coreFill(rng, p, 4, 'Tính độ dài đường gấp khúc (Số ?)'), meas, mcq]
    return [coreFill(rng, p, 4, 'Tính độ dài đường gấp khúc (Số ?)'), meas, mcq, autoWord(rng, p)]
  }
  if (p.special === 'solid') {
    const mcq = makeShuffledMcq(rng, rng.pick(SOLID_MCQS))
    if (goal === 'kp') return [coreFill(rng, p, 4, 'Đếm số hình khối'), solidMatch(rng), mcq]
    if (goal === 'hd') return [solidMatch(rng), coreFill(rng, p, 4, 'Đếm số hình khối rồi điền số'), mcq]
    return [coreFill(rng, p, 4, 'Đếm số hình khối rồi điền số'), solidMatch(rng), mcq, compareBlock(rng, P.add20, 4)]
  }
  if (p.special === 'stats') {
    const mcq = makeShuffledMcq(rng, rng.pick(STATS_MCQS), 'Chọn khả năng xảy ra (Chắc chắn / Có thể / Không thể)')
    if (goal === 'kp') return [coreFill(rng, p, 4), mcq, autoWord(rng, P.add20, true)]
    if (goal === 'hd') return [coreFill(rng, p, 4), mcq, compareBlock(rng, P.add20, 4)]
    return [coreFill(rng, p, 4), mcq, tfBlock(rng, P.add20, 3), autoWord(rng, P.moreless)]
  }

  // Các bài đo lường kg / lít: kèm hình vẽ cân đĩa / bình lít động
  if (p.unit === 'kg' || p.unit === 'l') {
    const meas = makeDynamicMeasure(rng, p.unit)
    if (goal === 'kp') return [meas, coreFill(rng, p, 4, 'Tính (Số ?)'), autoWord(rng, p, true)]
    if (goal === 'hd') return [meas, coreFill(rng, p, 6, 'Số ?'), compareBlock(rng, p, 4)]
    return [meas, coreFill(rng, p, 6, 'Số ?'), compareBlock(rng, p, 4), autoWord(rng, p)]
  }

  if (goal === 'kp') return [visualFill(rng, p), coreFill(rng, p, 4, 'Tính nhẩm (Số ?)'), autoWord(rng, p, true)]
  if (goal === 'hd') return [coreFill(rng, p, 6, 'Số ?'), matchBlock(rng, p), compareBlock(rng, p, 4), vert ? tfBlock(rng, p, 3) : null].filter(Boolean)
  const out = [coreFill(rng, p, 6, 'Số ?')]
  if (vert) out.push(verticalBlock(rng, p, 4))
  out.push(compareBlock(rng, p, 4))
  if (!vert) out.push(tfBlock(rng, p, 3))
  out.push(autoWord(rng, p))
  return out
}

export const defaultMeta = () => ({
  lessonNo: 1, goal: 'lt', theme: 'space', orientation: 'portrait', fontPt: 13, margin: 10,
  school: '', className: '', studentName: '', date: '', title: 'PHIẾU HỌC TẬP – TOÁN 4', praise: '', stars: 0,
  deco: [...THEMES.space.deco], showDeco: true, bw: false, photocopy: false, seed: 1,
  layoutMode: 'auto', // 'auto' | 'freeform'
  lineStyle: 'dotted', // 'dotted' | 'oly4'
  bgType: 'solid', // 'solid' | 'gradient'
  paperBg: '',
  bgGrad1: '#fffbeb',
  bgGrad2: '#fce7f3',
  bgGradDir: '180deg',
  bgPattern: 'none',
  bgOpacity: 1,
  patternOpacity: 0.55,
  bgImage: '',
  bgImageMode: 'cover', // 'cover' | 'contain' | 'tile'
  frameBorderStyle: 'auto', // 'auto' | 'solid' | 'dashed' | 'wave' | 'vines' | 'stars' | 'fence' | 'lanterns' | 'none'
  frameBorderWidth: 3,
  frameBorderColor: '',
  printKeepBg: true,
  printEco: false,
  showQr: false,
})

export const createPage = (label = 'Trang 1 – Phiếu bài tập', blocks = [], opts = {}) => ({
  id: uid(),
  label,
  showHeader: opts.showHeader ?? true,
  forceAnswer: opts.forceAnswer ?? false,
  blocks,
  canvasItems: opts.canvasItems || [],
})

export function generateSheet(lessonNo, goal, base = {}, seed = 7) {
  const lesson = lessonByNo(lessonNo)
  const isDynamic = typeof lesson.kind === 'string' && (lesson.kind.startsWith('g4_') || lesson.kind.startsWith('g4v2_') || lesson.kind.startsWith('g3_') || lesson.kind.startsWith('g3v2_'))
  const curated = !isDynamic ? CURATED[lessonNo] : null
  const rawBlocks = curated && seed === 7
    ? curated(goal)
    : generateBlocks(lesson.kind, goal, seed * 977 + lessonNo * 31 + goal.charCodeAt(0))
  const blocks = [...rawBlocks, footerBlock(base.praise || '', base.stars || 0)]
  const meta = { ...defaultMeta(), ...base, lessonNo, goal, seed, kind: lesson.kind }
  return {
    meta,
    pages: [createPage('Trang 1 – Phiếu bài tập', blocks, { showHeader: true, canvasItems: base.canvasItems || [] })],
  }
}

// Cập nhật động toàn bộ hình Toán SVG trên canvas khi bấm "Sinh đề số liệu mới"
export function refreshMathVizItems(canvasItems = [], seed = 17) {
  const rng = makeRng(seed * 131 + 19)
  return (canvasItems || []).map((item) => {
    if (item.kind !== 'mathviz' || !item.params) return item
    const v = { ...item.params }
    if (item.vizType === 'clock') {
      v.hour = rng.int(1, 12)
      v.minute = rng.pick([0, 5, 10, 15, 20, 25, 30, 35, 43, 45, 50, 55])
    } else if (item.vizType === 'numline') {
      const step = v.step || 10
      v.start = step >= 100 ? rng.int(1, 5) * 100 : step >= 10 ? rng.int(1, 5) * 10 : rng.int(0, 40)
    } else if (item.vizType === 'scale') {
      v.rightWeights = [rng.pick([1, 2, 5]), rng.pick([1, 2])]
    } else if (item.vizType === 'partwhole') {
      const a = rng.int(15, 65), b = rng.int(15, 65)
      v.partA = a; v.partB = b; v.total = a + b
    } else if (item.vizType === 'fraction') {
      v.parts = rng.pick([2, 3, 4, 5, 6, 8, 9])
      v.shape = rng.pick(['circle', 'square', 'rect', 'hex'])
    } else if (item.vizType === 'flowCalc') {
      const l = rng.int(3, 9), r = rng.int(3, 9)
      v.start = rng.int(4, 18); v.left = l; v.right = r; v.top = l * r
    } else if (item.vizType === 'circleGeo') {
      v.radiusVal = `${rng.int(2, 8)} cm`
    } else if (item.vizType === 'angleGeo') {
      v.angleType = rng.pick(['right', 'acute', 'obtuse'])
    } else if (item.vizType === 'areaGrid') {
      v.w = rng.int(4, 6); v.h = rng.int(3, 5)
    } else if (item.vizType === 'geo3dMid') {
      v.segLen = rng.int(3, 10) * 2; v.len = `${rng.int(3, 9)} cm`
    } else if (item.vizType === 'measure3') {
      v.mm = rng.int(18, 74); v.grams = rng.pick([150, 250, 350, 450, 550, 650, 750])
      v.ml = rng.pick([200, 350, 500, 650, 800]); v.temp = rng.int(14, 42)
    } else if (item.vizType === 'calendar') {
      v.month = rng.int(1, 12); v.highlightDay = rng.int(1, 28)
    } else if (item.vizType === 'vnMoney') {
      v.bills = [rng.pick([10000, 20000, 50000, 100000]), rng.pick([5000, 10000, 20000]), rng.pick([1000, 2000, 5000])]
    } else if (item.vizType === 'shapeRuler') {
      v.ab = rng.int(3, 9); v.bc = rng.int(3, 9); v.cd = rng.int(3, 9); v.rulerLen = rng.int(3, 9)
    } else if (item.vizType === 'protractor') {
      v.deg = rng.pick([30, 45, 60, 90, 120, 150, 180])
    } else if (item.vizType === 'abacus4') {
      v.value = rng.int(1, 5) * 1000000 + rng.int(1, 5) * 100000 + rng.int(1, 5) * 1000 + rng.int(1, 5) * 10 + rng.int(1, 5)
    } else if (item.vizType === 'geo4') {
      v.mode = rng.pick(['perp', 'parallel', 'parallelogram', 'rhombus'])
    } else if (item.vizType === 'fracModel4') {
      const den = rng.pick([4, 5, 6, 8, 10])
      v.den = den; v.num = rng.int(1, den - 1)
    } else if (item.vizType === 'barChart4') {
      v.bars = (v.bars || []).map((b) => ({ ...b, value: rng.int(3, 12) * 5 }))
    }
    return { ...item, params: v }
  })
}

export function blocksFingerprint(pages = []) {
  return JSON.stringify(
    (pages || [])
      .filter((pg) => !pg.forceAnswer && !pg.isAnswerSheet)
      .map((pg) => (pg.blocks || []).filter((b) => !['selfeval', 'praise', 'footer'].includes(b.type)).map(({ id, box, ...rest }) => rest)),
  )
}

export function newBlockOfType(type, meta) {
  const kind = meta?.kind && P[meta.kind] ? meta.kind : 'add100c'
  const rng = makeRng(Date.now() % 100000)
  const p = P[kind]
  const pp = p.special ? P.add100c : p
  const big = pp.max < 50 ? P.add100c : pp
  switch (type) {
    case 'placeclass':
      return {
        id: uid(), type: 'placeclass', prompt: 'Hoàn thành bảng Hàng và Lớp đến Lớp triệu:',
        rows: [
          { num: '325410800', hide: 'read', read: 'Ba trăm hai mươi lăm triệu bốn trăm mười nghìn tám trăm' },
          { num: '48050602', hide: 'num', read: 'Bốn mươi tám triệu không trăm năm mươi nghìn sáu trăm linh hai' },
          { num: '7500420', hide: 'digits', read: 'Bảy triệu năm trăm nghìn bốn trăm hai mươi' },
        ],
      }
    case 'mul2':
      return {
        id: uid(), type: 'vertical', prompt: 'Đặt tính rồi tính (nhân với số có hai chữ số):',
        items: [
          { a: '248', b: '35', op: '×' },
          { a: '416', b: '27', op: '×' },
          { a: '1205', b: '42', op: '×' },
        ],
      }
    case 'div2':
      return {
        id: uid(), type: 'longdiv', prompt: 'Đặt tính rồi tính (chia cho số có hai chữ số):',
        items: [
          { dividend: '672', divisor: '21' },
          { dividend: '1485', divisor: '34' },
          { dividend: '4256', divisor: '28' },
        ],
      }
    case 'word3sumdiff':
      return {
        id: uid(), type: 'word', prompt: 'Giải bài toán Tìm hai số biết tổng và hiệu (có sơ đồ đoạn thẳng):',
        steps: 2, lines: 6, showDiagram: true,
        diagram: { mode: 'sumdiff', label1: 'Số lớn', label2: 'Số bé', val1: '120', val2: '24', unit: '', showTotal: true },
        text: 'Tổng của hai số là 120. Hiệu của hai số là 24. Tìm hai số đó.',
        sum: ['Tổng hai số: 120', 'Hiệu hai số: 24', 'Số lớn: ? · Số bé: ?'],
        solutionStatement: 'Số lớn là:',
        calculation: '(120 + 24) : 2 = 72',
        solutionStatement2: 'Số bé là:',
        calculation2: '120 − 72 = 48',
        finalAnswer: 'Đáp số: Số lớn: 72; Số bé: 48.',
      }
    case 'barchart':
      return {
        id: uid(), type: 'barchart', prompt: 'Quan sát biểu đồ cột rồi trả lời câu hỏi:',
        chartTitle: 'Số quyển sách các tổ lớp 4A quyên góp',
        unit: 'quyển',
        hideValues: false,
        bars: [
          { label: 'Tổ 1', value: 25 },
          { label: 'Tổ 2', value: 35 },
          { label: 'Tổ 3', value: 20 },
          { label: 'Tổ 4', value: 40 },
        ],
        questions: [
          { q: 'Tổ nào quyên góp nhiều sách nhất?', ans: 'Tổ 4 (40 quyển)' },
          { q: 'Trung bình mỗi tổ quyên góp bao nhiêu quyển sách?', ans: '30 quyển' },
        ],
      }
    case 'tallyprob':
      return {
        id: uid(), type: 'tallyprob', prompt: 'Quan sát vòng quay và bảng kiểm đếm số lần xuất hiện của mỗi sự kiện:',
        showSpinner: true,
        sectors: ['Đỏ', 'Xanh', 'Vàng', 'Đỏ', 'Xanh', 'Đỏ'],
        rows: [
          { label: 'Màu Đỏ', count: 9 },
          { label: 'Màu Xanh', count: 6 },
          { label: 'Màu Vàng', count: 4 },
        ],
      }
    case 'fracreduce':
      return {
        id: uid(), type: 'fracops', prompt: 'Rút gọn & Quy đồng phân số (điền số thích hợp vào ô trống):',
        mode: 'reduce',
        items: [
          { label: 'a)', n: 8, d: 12, factor: 4 },
          { label: 'b)', n: 15, d: 25, factor: 5 },
          { label: 'c)', n: 18, d: 24, factor: 6 },
          { label: 'd)', n: 14, d: 21, factor: 7 },
        ],
      }
    case 'fracops':
      return {
        id: uid(), type: 'fracops', prompt: 'Tính rồi rút gọn kết quả về phân số tối giản:',
        mode: 'arith',
        items: [
          { label: 'a)', n1: 3, d1: 4, op: '+', n2: 5, d2: 8 },
          { label: 'b)', n1: 7, d1: 6, op: '−', n2: 1, d2: 3 },
          { label: 'c)', n1: 4, d1: 5, op: '×', n2: 5, d2: 6 },
          { label: 'd)', n1: 5, d1: 8, op: ':', n2: 3, d2: 4 },
        ],
      }
    case 'unitconv4':
      return {
        id: uid(), type: 'unitconv4', prompt: 'Viết số thích hợp vào ô trống (Đổi đơn vị đo đại lượng Lớp 4):',
        items: [
          { label: 'a)', left: '3 tấn 5 tạ', ans: '3 500', unit: 'kg' },
          { label: 'b)', left: '4 m² 25 dm²', ans: '425', unit: 'dm²' },
          { label: 'c)', left: '6 dm² 8 cm²', ans: '608', unit: 'cm²' },
          { label: 'd)', left: 'Năm 1945 thuộc thế kỉ', ans: 'XX', unit: '' },
        ],
      }
    case 'convenient':
      return {
        id: uid(), type: 'convenient', prompt: 'Tính bằng cách thuận tiện nhất & Tính giá trị biểu thức chữ:',
        items: [
          { label: 'a)', expr: '25 × 47 × 4', step1: '(25 × 4) × 47', step2: '100 × 47', step3: '4 700' },
          { label: 'b)', expr: '(a + b) × c', given: 'Với a = 36, b = 64, c = 8', step1: '(36 + 64) × 8', step2: '100 × 8', step3: '800' },
        ],
      }
    case 'g4_crossword':
      return {
        id: uid(), type: 'g4_crossword', prompt: 'Tính rồi ghép chữ cái tương ứng để giải ô chữ tên Nhà Toán học nổi tiếng Việt Nam:',
        items: [
          { letter: 'L', expr: '25 × 4', ans: '100' },
          { letter: 'Ê', expr: '480 : 6', ans: '80' },
          { letter: 'V', expr: '125 × 8', ans: '1000' },
          { letter: 'Ă', expr: '360 : 9', ans: '40' },
          { letter: 'N', expr: '150 × 2', ans: '300' },
          { letter: 'T', expr: '720 : 8', ans: '90' },
          { letter: 'H', expr: '45 × 10', ans: '450' },
          { letter: 'I', expr: '560 : 7', ans: '80' },
          { letter: 'Ê', expr: '200 × 3', ans: '600' },
          { letter: 'M', expr: '900 : 3', ans: '300' },
        ],
      }
    case 'g4_unitstation':
      return {
        id: uid(), type: 'g4_unitstation', prompt: 'Hoàn thành Trạm đổi đơn vị đa tầng sau:',
        stations: [
          { unit: 'tấn', val: '4', rule: '× 10' },
          { unit: 'tạ', val: '40', rule: '× 10' },
          { unit: 'yến', val: '400', rule: '× 10' },
          { unit: 'kg', val: '4 000', rule: '' },
        ],
      }
    case 'g4_fracwheel':
      return {
        id: uid(), type: 'g4_fracwheel', prompt: 'Hoàn thành Bánh xe Phân số bằng nhau (điền tử số hoặc mẫu số còn thiếu):',
        baseN: 2, baseD: 3,
        spokes: [
          { k: 2, hide: 'n' }, { k: 3, hide: 'd' }, { k: 4, hide: 'n' },
          { k: 5, hide: 'd' }, { k: 6, hide: 'n' }, { k: 8, hide: 'd' },
        ],
      }
    case 'g4_balance':
      return {
        id: uid(), type: 'g4_balance', prompt: 'So sánh hai vế trên cân thăng bằng (điền >, <, =):',
        items: [
          { kind: 'frac', n1: 3, d1: 4, n2: 5, d2: 8 },
          { kind: 'unit', left: '1 tạ 20 kg', right: '120 kg', sym: '=' },
          { kind: 'frac', n1: 2, d1: 3, n2: 5, d2: 6 },
          { kind: 'unit', left: '3 m² 5 dm²', right: '350 dm²', sym: '<' },
        ],
      }
    case 'g4_robotest':
      return {
        id: uid(), type: 'g4_robotest', prompt: 'Thử thách "Rô-bốt ước lượng": Khoanh tròn vào kết quả ước lượng gần đúng nhất:',
        items: [
          { question: 'Làm tròn số 468 250 đến hàng trăm nghìn:', options: ['400 000', '460 000', '500 000', '470 000'], correct: 2 },
          { question: 'Ước lượng tổng 39 850 + 50 210 khoảng:', options: ['80 000', '90 000', '100 000', '70 000'], correct: 1 },
        ],
      }
    case 'g4_maze4':
      return {
        id: uid(), type: 'g4_maze4', prompt: 'Mê cung Phân số tối giản: Tô màu đường đi qua các phân số tối giản để về đích:',
        cols: 4,
        cells: [
          { n: 2, d: 3, ok: true }, { n: 4, d: 6, ok: false }, { n: 6, d: 9, ok: false }, { n: 8, d: 10, ok: false },
          { n: 3, d: 5, ok: true }, { n: 5, d: 7, ok: true }, { n: 9, d: 12, ok: false }, { n: 10, d: 15, ok: false },
          { n: 6, d: 8, ok: false }, { n: 4, d: 9, ok: true }, { n: 7, d: 8, ok: true }, { n: 5, d: 9, ok: true },
        ],
      }
    case 'g4_boardrace':
      return {
        id: uid(), type: 'g4_boardrace', prompt: 'Đường đua Số đo mini (Hoạt động nhóm – tính nhanh qua 8 chặng):',
        tiles: [
          { q: '2 tấn = ? kg', ans: '2 000 kg' },
          { q: '5 m² = ? dm²', ans: '500 dm²' },
          { q: '3 phút = ? giây', ans: '180 giây' },
          { q: 'Năm 2024: Thế kỉ?', ans: 'XXI' },
          { q: '25 × 4 = ?', ans: '100' },
          { q: '450 : 9 = ?', ans: '50' },
          { q: '3 tạ 5 kg = ? kg', ans: '305 kg' },
          { q: '125 × 8 = ?', ans: '1 000' },
        ],
      }
    case 'g4_invoice':
      return {
        id: uid(), type: 'g4_invoice', prompt: 'Phiếu Hóa đơn Siêu thị Tương lai: Tính thành tiền, tổng cộng và tiền thừa:',
        paid: 1000000,
        items: [
          { name: 'Bộ dụng cụ Hình học Pro', qty: 2, price: 85000 },
          { name: 'Kính thiên văn học sinh', qty: 1, price: 450000 },
          { name: 'Balo STEM chống gù', qty: 1, price: 320000 },
        ],
      }
    case 'g4_logicquiz':
      return {
        id: uid(), type: 'g4_logicquiz', prompt: 'Thử thách Tư duy Logic cuối phiếu:',
        question: 'Từ sáu thẻ số 0, 2, 4, 5, 7, 9, hãy lập số chẵn lớn nhất có 6 chữ số khác nhau và số lẻ bé nhất có 6 chữ số khác nhau.',
        answer: 'Số chẵn lớn nhất: 975 420 · Số lẻ bé nhất: 204 579.',
      }
    case 'g4_selfeval4':
      return { id: uid(), type: 'g4_selfeval4', prompt: 'Góc Tự đánh giá & Chinh phục Lớp 4', tipNote: '' }
    case 'longdiv': return longDivBlock()
    case 'expr': return exprBlock()
    case 'word2': return word2StepBlock()
    case 'statstable': return statsTableBlock()
    case 'placevalue':
      return {
        id: uid(), type: 'placevalue', prompt: 'Hoàn thành bảng cấu tạo số (đến 100 000):',
        rows: [
          { num: '42815', hide: 'read', read: 'Bốn mươi hai nghìn tám trăm mười lăm' },
          { num: '60530', hide: 'num', read: 'Sáu mươi nghìn năm trăm ba mươi' },
          { num: '9407', hide: 'digits', read: 'Chín nghìn bốn trăm linh bảy' },
        ],
      }
    case 'cipher':
      return {
        id: uid(), type: 'cipher', prompt: 'Tính rồi viết chữ cái tương ứng vào ô trống để giải mã tên di tích Việt Nam:',
        items: [
          { letter: 'H', expr: '120 × 3' },
          { letter: 'Ạ', expr: '450 − 180' },
          { letter: 'L', expr: '84 : 4' },
          { letter: 'O', expr: '25 × 4' },
          { letter: 'N', expr: '630 : 7' },
          { letter: 'G', expr: '150 + 250' },
        ],
      }
    case 'roundmachine':
      return {
        id: uid(), type: 'roundmachine', prompt: 'Tìm số đi ra khỏi Cỗ máy làm tròn số:',
        items: [
          { input: 3468, unit: 100, label: 'Làm tròn hàng trăm' },
          { input: 47250, unit: 1000, label: 'Làm tròn hàng nghìn' },
        ],
      }
    case 'mulwheel':
      return {
        id: uid(), type: 'mulwheel', prompt: 'Tính nhẩm nhanh theo vòng quay bảng nhân, bảng chia:',
        items: [
          { op: '×', factor: 7, nums: [3, 5, 6, 8, 9, 4] },
          { op: ':', factor: 8, nums: [24, 40, 56, 72, 64, 32] },
        ],
      }
    case 'pyramid':
      return {
        id: uid(), type: 'pyramid', prompt: 'Điền số thích hợp vào ô trống (mỗi ô bằng tổng hai ô ngay dưới):',
        mode: 'pyramid', base: [12, 18, 15, 25], tri: [4, 6, 5],
      }
    case 'romanmaze':
      return {
        id: uid(), type: 'romanmaze', prompt: 'Khoanh tròn đường đi qua các số La Mã theo thứ tự tăng dần từ I đến XX:',
        steps: [
          { q: 'I', ok: true }, { q: 'IV', ok: true }, { q: 'VI', ok: false },
          { q: 'IX', ok: true }, { q: 'XI', ok: false }, { q: 'XIV', ok: true },
          { q: 'XV', ok: false }, { q: 'XIX', ok: true }, { q: 'XX', ok: true },
        ],
      }
    case 'racechain':
      return {
        id: uid(), type: 'racechain', prompt: 'Hoàn thành đường đua Gấp – Giảm liên hoàn:',
        start: 12,
        hops: [
          { label: 'gấp 4 lần', op: 'mul', val: 4 },
          { label: 'giảm 2 lần', op: 'div', val: 2 },
          { label: 'thêm 16', op: 'add', val: 16 },
          { label: 'giảm 4 lần', op: 'div', val: 4 },
        ],
      }
    case 'areacompare':
      return {
        id: uid(), type: 'areacompare', prompt: 'Đếm số ô vuông 1 cm² rồi điền dấu >, <, = so sánh diện tích hai hình:',
        left: { shape: 'L', w: 5, h: 4, cutW: 2, cutH: 2 },
        right: { shape: 'rect', w: 4, h: 4 },
      }
    case 'minimarket':
      return {
        id: uid(), type: 'minimarket', prompt: 'Quan sát quầy hàng siêu thị mini, tính tổng tiền mua và tiền thừa trả lại:',
        paid: 100000,
        items: [
          { name: 'Quyển truyện tranh', price: 18000 },
          { name: 'Hộp bút màu 12 cây', price: 24000 },
          { name: 'Chiếc thước ê ke', price: 8000 },
        ],
      }
    case 'probbox':
      return {
        id: uid(), type: 'probbox', prompt: 'Đánh dấu ✓ vào khả năng xảy ra của mỗi sự kiện (Chắc chắn / Có thể / Không thể):',
        items: [
          { text: 'Gieo xúc xắc 6 mặt, xuất hiện mặt có số chấm nhỏ hơn 7.', ans: 'Chắc chắn' },
          { text: 'Gieo xúc xắc 6 mặt, xuất hiện mặt có 5 chấm.', ans: 'Có thể' },
          { text: 'Gieo xúc xắc 6 mặt, xuất hiện mặt có 8 chấm.', ans: 'Không thể' },
        ],
      }
    case 'robotquiz':
      return {
        id: uid(), type: 'robotquiz', prompt: 'Thử thách tư duy mở rộng cùng Rô-bốt:',
        question: 'Từ bốn thẻ số 0, 3, 5, 8, hãy lập số lớn nhất có 4 chữ số khác nhau và số bé nhất có 4 chữ số khác nhau.',
        answer: 'Số lớn nhất: 8 530 · Số bé nhất: 3 058.',
      }
    case 'vertical': return verticalBlock(rng, ['+', '−', '-'].some((o) => big.op.includes(o)) ? big : P.add100c, 4)
    case 'fill': return coreFill(rng, pp, 4, 'Số ?')
    case 'compare': return compareBlock(rng, pp, 4)
    case 'truefalse': return tfBlock(rng, pp, 3)
    case 'match': return matchBlock(rng, pp)
    case 'chain': return chainBlock(rng.pick(['train', 'lotus', 'sprout']), rng.int(12, 35), [{ op: '+ 8' }, { op: '− 6' }, { op: '+ 15' }])
    case 'maze': return mazeBlock({ mazeTheme: rng.pick(['mouse', 'bee', 'seahorse']) })
    case 'colorby': return colorByBlock({ shape: rng.pick(['apple', 'flower', 'kite', 'ball']) })
    case 'spotfix': return spotFixBlock()
    case 'measure': return measureBlock()
    case 'mcq': return mcqBlock({ shape: rng.pick(['cloud', 'star', 'leaf']) })
    case 'selfeval': return selfEvalBlock()
    case 'praise': return praiseBlock()
    case 'footer': return footerBlock()
    default: return autoWord(rng, pp.word === 'unit' || pp.special ? { ...P.add20 } : pp)
  }
}

export function cloneItemBumped(item) {
  if (!item || typeof item !== 'object') return { k: 'eq', left: '5 + 5', unit: '', ans: '10' }
  const it = JSON.parse(JSON.stringify(item))
  const keys = ['left', 'l', 'r', 'text', 'a', 'b', 'pre', 'post', 'expr', 'shown', 'dividend']
  const nums = []
  keys.forEach((k) => { if (typeof it[k] === 'string') nums.push(minNumber(it[k])) })
  if (it.cells) it.cells.forEach((c) => nums.push(minNumber(c.t ?? c.a)))
  const low = Math.min(...nums.filter((x) => Number.isFinite(x)), 99)
  const d = Math.max(Math.floor(Math.random() * 5) - 2 || 1, -low + 1 > 0 ? -low : -99)
  if (it.k === 'split') return it
  keys.forEach((k) => { if (typeof it[k] === 'string' && !['pre', 'post'].includes(k)) it[k] = shiftNumbers(it[k], d) })
  if (it.k === 'eq2') it.ans = shiftNumbers(it.ans, d)
  if (it.cells) it.cells = it.cells.map((c) => (c.t != null ? { t: shiftNumbers(c.t, d) } : { a: shiftNumbers(c.a, d) }))
  if (it.k === 'count') it.n = Math.max(1, it.n + d)
  if (it.k === 'groups') it.groups = Math.max(1, Math.min(6, it.groups + (d > 0 ? 1 : -1)))
  if (it.k === 'eq') { const v = evalExpr(it.left); if (v != null) it.ans = String(v) }
  return it
}
