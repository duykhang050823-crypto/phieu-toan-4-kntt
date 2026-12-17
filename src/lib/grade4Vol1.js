// Kho sinh bài tập động chuẩn SGK Toán 4 – Kết nối tri thức với cuộc sống (Tập 1: Chủ đề 1–7, Bài 1–37).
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

function word3Step(prompt, text, sum, s1, c1, s2, c2, s3, c3, finalAnswer, diagram = null) {
  return mk('word', prompt || 'Giải bài toán sau (3 bước tính):', {
    steps: 3,
    lines: 8,
    showDiagram: !!diagram,
    diagram: diagram || undefined,
    text,
    sum,
    solutionStatement: s1,
    calculation: c1,
    solutionStatement2: s2,
    calculation2: c2,
    solutionStatement3: s3,
    calculation3: c3,
    finalAnswer,
  })
}

function wordSumDiff(rng) {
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
  return mk('word', 'Giải bài toán tìm hai số biết tổng và hiệu:', {
    steps: 2,
    lines: 6,
    showDiagram: true,
    diagram: { mode: 'sumdiff', label1: l1, label2: l2, val1: String(sum), val2: String(diff), unit: uShort, showTotal: true },
    text: `${c0} ${sum} ${uFull}. ${c1} ${diff} ${uFull}. Hỏi mỗi phần có bao nhiêu ${uFull}?`,
    sum: [`Tổng: ${sum} ${uShort}`, `Hiệu: ${diff} ${uShort}`, `${l1}: ? ${uShort} · ${l2}: ? ${uShort}`],
    solutionStatement: `Số ${uFull} của ${l1} là:`,
    calculation: `(${sum} + ${diff}) : 2 = ${big} (${uShort})`,
    solutionStatement2: `Số ${uFull} của ${l2} là:`,
    calculation2: `${sum} − ${big} = ${small} (${uShort})`,
    finalAnswer: `Đáp số: ${l1}: ${big} ${uShort}; ${l2}: ${small} ${uShort}.`,
  })
}

function makeWord3Step(rng) {
  const n1 = rng.int(12, 35)
  const k = rng.int(2, 4)
  const n2 = n1 * k
  const extra = rng.int(8, 25)
  const n3 = n2 + extra
  const total = n1 + n2 + n3
  return word3Step(
    'Giải bài toán có ba bước tính:',
    `Ngày thứ nhất cửa hàng bán được ${n1} kg gạo. Ngày thứ hai bán được gấp ${k} lần ngày thứ nhất. Ngày thứ ba bán được nhiều hơn ngày thứ hai ${extra} kg gạo. Hỏi cả ba ngày cửa hàng bán được tất cả bao nhiêu ki-lô-gam gạo?`,
    [`Ngày 1: ${n1} kg`, `Ngày 2: gấp ${k} lần ngày 1`, `Ngày 3: nhiều hơn ngày 2 là ${extra} kg`, `Cả 3 ngày: ? kg`],
    'Số ki-lô-gam gạo ngày thứ hai bán được là:',
    `${n1} × ${k} = ${n2} (kg)`,
    'Số ki-lô-gam gạo ngày thứ ba bán được là:',
    `${n2} + ${extra} = ${n3} (kg)`,
    'Số ki-lô-gam gạo cả ba ngày bán được là:',
    `${n1} + ${n2} + ${n3} = ${total} (kg)`,
    `Đáp số: ${total} kg gạo.`,
  )
}

export function generateGrade4Vol1(kind, goal, seed) {
  const rng = makeRng(seed)

  // ===== CHỦ ĐỀ 1: ÔN TẬP VÀ BỔ SUNG (BÀI 1–6) =====
  if (kind === 'g4_rev_num100k') {
    const n1 = rng.int(12, 89) * 1000 + rng.int(105, 985)
    const n2 = rng.int(20, 95) * 1000 + rng.int(10, 950)
    const n3 = rng.int(3, 9) * 10000 + rng.int(100, 900)
    const base = rng.int(20, 70) * 1000
    return [
      mk('placevalue', 'Hoàn thành bảng cấu tạo số (trong phạm vi 100 000):', {
        rows: [
          { num: String(n1), hide: 'read', read: readNumberVi(n1) },
          { num: String(n2), hide: 'num', read: readNumberVi(n2) },
          { num: String(n3), hide: 'digits', read: readNumberVi(n3) },
        ],
      }),
      mk('fill', 'Điền số thích hợp vào ô trống (dãy số tăng đều):', {
        items: [
          cells([fmtVN(base), fmtVN(base + 1000), fmtVN(base + 2000), fmtVN(base + 3000), fmtVN(base + 4000)], [2, 4], true),
        ],
      }),
      mk('compare', 'Điền dấu >, <, = thích hợp:', {
        items: [
          { l: fmtVN(n1), r: fmtVN(n2) },
          { l: fmtVN(n3), r: `${Math.floor(n3 / 1000) * 1000} + ${n3 % 1000}` },
          { l: fmtVN(rng.int(40000, 60000)), r: fmtVN(rng.int(40000, 60000)) },
          { l: fmtVN(rng.int(10000, 99000)), r: fmtVN(rng.int(10000, 99000)) },
        ],
      }),
    ]
  }

  if (kind === 'g4_rev_ops100k') {
    const a1 = rng.int(15000, 48000), b1 = rng.int(12000, 45000)
    const a2 = rng.int(52000, 95000), b2 = rng.int(15000, 48000)
    const m1 = rng.int(1200, 8500), k1 = rng.int(3, 8)
    const d1 = rng.int(1200, 6500) * 4
    return [
      mk('vertical', 'Đặt tính rồi tính:', {
        items: [
          { a: String(a1), b: String(b1), op: '+' },
          { a: String(a2), b: String(b2), op: '−' },
          { a: String(m1), b: String(k1), op: '×' },
        ],
      }),
      mk('longdiv', 'Đặt tính rồi tính (phép chia):', {
        items: [
          { dividend: String(d1), divisor: '4' },
          { dividend: String(rng.int(1000, 4500) * 6 + rng.int(1, 5)), divisor: '6' },
          { dividend: String(rng.int(2000, 9500) * 5), divisor: '5' },
        ],
      }),
      mk('expr', 'Tính giá trị của biểu thức:', {
        items: [
          { label: 'a)', expr: `${rng.int(1200, 3500)} + ${rng.int(200, 600)} × ${rng.int(3, 7)}` },
          { label: 'b)', expr: `(${rng.int(4500, 8500)} − ${rng.int(1200, 3000)}) : ${rng.pick([2, 3, 4, 5])}` },
        ],
      }),
    ]
  }

  if (kind === 'g4_even_odd') {
    const nums = Array.from({ length: 6 }, () => rng.int(102, 9987))
    const evens = nums.filter((x) => x % 2 === 0)
    const startE = rng.int(10, 40) * 2
    const startO = rng.int(10, 40) * 2 + 1
    return [
      mk('truefalse', 'Đúng ghi Đ, sai ghi S (nhận biết số chẵn, số lẻ):', {
        items: [
          { text: `Số ${nums[0]} là số ${nums[0] % 2 === 0 ? 'chẵn' : 'lẻ'}.`, v: true },
          { text: `Số ${nums[1]} là số ${nums[1] % 2 === 0 ? 'lẻ' : 'chẵn'}.`, v: false },
          { text: `Các số có chữ số tận cùng là 0, 2, 4, 6, 8 là số chẵn.`, v: true },
          { text: `Trong dãy số tự nhiên, hai số chẵn liên tiếp hơn kém nhau 1 đơn vị.`, v: false },
        ],
      }),
      mk('fill', 'Viết tiếp các số chẵn, số lẻ liên tiếp vào ô trống:', {
        items: [
          cells([startE, startE + 2, startE + 4, startE + 6, startE + 8], [2, 3, 4], true),
          cells([startO, startO + 2, startO + 4, startO + 6, startO + 8], [1, 3, 4], true),
        ],
      }),
      mk('mcq', 'Khoanh tròn vào chữ đặt trước câu trả lời đúng:', {
        question: `Trong các số ${nums.slice(0, 4).join('; ')}, có bao nhiêu số chẵn?`,
        options: [
          { key: 'A', text: `${evens.slice(0, 4).length} số` },
          { key: 'B', text: `${(evens.slice(0, 4).length + 1) % 5} số` },
          { key: 'C', text: `${(evens.slice(0, 4).length + 2) % 5} số` },
          { key: 'D', text: '4 số' },
        ],
        correct: 0,
      }),
    ]
  }

  if (kind === 'g4_letter_expr') {
    const a = rng.int(12, 45), b = rng.int(15, 55), c = rng.int(3, 8)
    const m = rng.int(20, 80), n = rng.int(10, 35)
    return [
      mk('convenient', 'Tính giá trị của biểu thức chứa chữ (trình bày 2–3 bước):', {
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
      mk('fill', 'Tính nhẩm giá trị biểu thức với a = 10, b = 5:', {
        items: [
          eq('10 + 5 × 2', 20),
          eq('(10 + 5) × 4', 60),
          eq('100 − 10 × 5', 50),
          eq('(10 − 5) × 12', 60),
        ],
      }),
      mk('word', 'Vận dụng công thức chu vi hình chữ nhật P = (a + b) × 2:', {
        steps: 1, lines: 4,
        text: `Một mảnh vườn hình chữ nhật có chiều dài a = ${a} m, chiều rộng b = ${Math.max(8, a - rng.int(5, 12))} m. Tính chu vi mảnh vườn đó.`,
        sum: [`Chiều dài a = ${a} m`, `Chiều rộng b = ${Math.max(8, a - 8)} m`, 'Chu vi P = ? m'],
        solutionStatement: 'Chu vi mảnh vườn hình chữ nhật là:',
        calculation: `(${a} + ${Math.max(8, a - 8)}) × 2 = ${(a + Math.max(8, a - 8)) * 2} (m)`,
        finalAnswer: `Đáp số: ${(a + Math.max(8, a - 8)) * 2} m.`,
      }),
    ]
  }

  if (kind === 'g4_word_3step' || kind === 'g4_ch1_rev') {
    const a = rng.int(25, 65), b = rng.int(15, 45), c = rng.int(3, 6)
    return [
      makeWord3Step(rng),
      mk('convenient', 'Tính giá trị biểu thức chữ:', {
        items: [
          { label: 'a)', expr: 'a + b × c', given: `Với a = ${a}, b = ${b}, c = ${c}`, step1: `${a} + ${b} × ${c}`, step2: `${a} + ${b * c}`, step3: String(a + b * c) },
          { label: 'b)', expr: '(a + b) × c', given: `Với a = ${a}, b = ${b}, c = ${c}`, step1: `(${a} + ${b}) × ${c}`, step2: `${a + b} × ${c}`, step3: String((a + b) * c) },
        ],
      }),
    ]
  }

  // ===== CHỦ ĐỀ 2: GÓC VÀ ĐƠN VỊ ĐO GÓC (BÀI 7–9) =====
  if (kind === 'g4_angle_deg' || kind === 'g4_angle_types' || kind === 'g4_ch2_rev') {
    const degs = rng.shuffle([30, 45, 60, 90, 120, 150, 180]).slice(0, 3)
    const classify = (d) => (d < 90 ? 'Góc nhọn' : d === 90 ? 'Góc vuông' : d < 180 ? 'Góc tù' : 'Góc bẹt')
    return [
      mk('vizrow', 'Quan sát thước đo góc, viết số đo độ (°) và gọi tên từng góc:', {
        items: degs.map((d, idx) => ({
          vizType: 'protractor',
          h: 135,
          params: { deg: d, showProtractor: true, vertex: ['O', 'M', 'A'][idx], ray1: 'x', ray2: 'y' },
        })),
      }),
      mk('truefalse', 'Đúng ghi Đ, sai ghi S:', {
        items: [
          { text: `Góc có số đo ${degs[0]}° là ${classify(degs[0]).toLowerCase()}.`, v: true },
          { text: 'Góc tù bé hơn góc vuông.', v: false },
          { text: 'Góc bẹt có số đo bằng 180° (bằng 2 góc vuông).', v: true },
          { text: 'Góc nhọn bé hơn góc vuông (bé hơn 90°).', v: true },
        ],
      }),
      mk('mcq', 'Khoanh tròn vào chữ đặt trước đáp án đúng:', {
        question: 'Lúc 3 giờ đúng, kim giờ và kim phút của đồng hồ tạo thành góc gì?',
        options: [
          { key: 'A', text: 'Góc nhọn (60°)' },
          { key: 'B', text: 'Góc vuông (90°)' },
          { key: 'C', text: 'Góc tù (120°)' },
          { key: 'D', text: 'Góc bẹt (180°)' },
        ],
        correct: 1,
      }),
    ]
  }

  // ===== CHỦ ĐỀ 3: SỐ CÓ NHIỀU CHỮ SỐ (BÀI 10–16) =====
  if (['g4_num_6digit', 'g4_place_class', 'g4_million_class', 'g4_ch3_rev'].includes(kind)) {
    const is6 = kind === 'g4_num_6digit'
    const n1 = is6 ? rng.int(120, 980) * 1000 + rng.int(105, 985) : rng.int(12, 480) * 1000000 + rng.int(100, 950) * 1000 + rng.int(10, 980)
    const n2 = is6 ? rng.int(200, 890) * 1000 + rng.int(15, 890) : rng.int(5, 85) * 1000000 + rng.int(20, 650) * 1000 + rng.int(100, 900)
    const n3 = is6 ? rng.int(300, 750) * 1000 + rng.int(100, 900) : rng.int(100, 750) * 1000000 + rng.int(100, 900) * 1000
    const abVal = is6 ? rng.int(1, 5) * 100000 + rng.int(1, 4) * 10000 + rng.int(1, 5) * 100 + rng.int(1, 4) : rng.int(1, 4) * 1000000 + rng.int(1, 5) * 100000 + rng.int(1, 4) * 1000 + rng.int(1, 5) * 10 + rng.int(1, 4)
    return [
      mk('placeclass', 'Hoàn thành bảng Hàng và Lớp (Lớp triệu – Lớp nghìn – Lớp đơn vị):', {
        rows: [
          { num: String(n1), hide: 'read', read: readNumberVi(n1) },
          { num: String(n2), hide: 'num', read: readNumberVi(n2) },
          { num: String(n3), hide: 'digits', read: readNumberVi(n3) },
        ],
      }),
      mk('vizrow', 'Quan sát bàn tính 3 lớp rồi viết số thích hợp:', {
        items: [{ vizType: 'abacus4', h: 145, params: { value: abVal } }],
      }),
    ]
  }

  if (kind === 'g4_round_100k') {
    const r1 = rng.int(12, 85) * 10000 + rng.int(1200, 8900)
    const r2 = rng.int(12, 89) * 100000 + rng.int(15000, 85000)
    return [
      mk('roundmachine', 'Tìm số đi ra khỏi Cỗ máy làm tròn đến hàng trăm nghìn:', {
        items: [
          { input: r2, unit: 100000, label: 'Làm tròn hàng trăm nghìn' },
          { input: rng.int(25, 92) * 100000 + rng.int(51000, 95000), unit: 100000, label: 'Làm tròn hàng trăm nghìn' },
        ],
      }),
      mk('fill', 'Làm tròn các số sau đến hàng trăm nghìn:', {
        items: [
          eq2(`${fmtVN(r1 * 10)} → `, '', fmtVN(Math.round((r1 * 10) / 100000) * 100000)),
          eq2(`${fmtVN(r2)} → `, '', fmtVN(Math.round(r2 / 100000) * 100000)),
        ],
      }),
    ]
  }

  if (kind === 'g4_cmp_multi' || kind === 'g4_nat_seq') {
    const base = rng.int(100, 800) * 1000
    const s1 = rng.int(1000000, 9500000), s2 = rng.int(1000000, 9500000)
    return [
      mk('compare', 'So sánh các số có nhiều chữ số (điền >, <, =):', {
        items: [
          { l: fmtVN(s1), r: fmtVN(s2) },
          { l: fmtVN(rng.int(400000, 999999)), r: fmtVN(rng.int(1000000, 2500000)) },
          { l: fmtVN(base + 5400), r: `${base} + 5400` },
          { l: fmtVN(rng.int(12000000, 88000000)), r: fmtVN(rng.int(12000000, 88000000)) },
        ],
      }),
      mk('fill', 'Viết số thích hợp vào chỗ chấm để có dãy số tự nhiên liên tiếp:', {
        items: [
          cells([fmtVN(base + 998), fmtVN(base + 999), fmtVN(base + 1000), fmtVN(base + 1001), fmtVN(base + 1002)], [2, 4], true),
        ],
      }),
    ]
  }

  // ===== CHỦ ĐỀ 4: MỘT SỐ ĐƠN VỊ ĐO ĐẠI LƯỢNG (BÀI 17–21) =====
  if (kind === 'g4_mass_units') {
    const a = rng.int(2, 9), b = rng.int(2, 8), c = rng.int(1, 6), d = rng.int(10, 85)
    return [
      mk('unitconv4', 'Viết số thích hợp vào ô trống (Yến, Tạ, Tấn):', {
        items: [
          { label: 'a)', left: `${a} tấn`, ans: fmtVN(a * 1000), unit: 'kg' },
          { label: 'b)', left: `${b} tạ`, ans: fmtVN(b * 100), unit: 'kg' },
          { label: 'c)', left: `${c} tấn ${b} tạ`, ans: fmtVN(c * 10 + b), unit: 'tạ' },
          { label: 'd)', left: `${d} yến`, ans: fmtVN(d * 10), unit: 'kg' },
          { label: 'e)', left: `${a * 1000} kg`, ans: String(a), unit: 'tấn' },
          { label: 'g)', left: `${c} tạ ${a} yến`, ans: String(c * 100 + a * 10), unit: 'kg' },
        ],
      }),
      mk('word', 'Giải bài toán về đơn vị đo khối lượng:', {
        steps: 2, lines: 6,
        text: `Một xe tải chở ${a} tấn gạo và ${b} tạ ngô. Hỏi xe tải đó chở tất cả bao nhiêu ki-lô-gam gạo và ngô?`,
        sum: [`Gạo: ${a} tấn = ${fmtVN(a * 1000)} kg`, `Ngô: ${b} tạ = ${fmtVN(b * 100)} kg`, 'Tổng cộng: ? kg'],
        solutionStatement: `Đổi: ${a} tấn = ${a * 1000} kg; ${b} tạ = ${b * 100} kg. Tổng số ki-lô-gam là:`,
        calculation: `${a * 1000} + ${b * 100} = ${a * 1000 + b * 100} (kg)`,
        solutionStatement2: 'Kiểm tra theo đơn vị tạ:',
        calculation2: `${a * 10} + ${b} = ${a * 10 + b} (tạ) = ${a * 1000 + b * 100} kg`,
        finalAnswer: `Đáp số: ${fmtVN(a * 1000 + b * 100)} kg.`,
      }),
    ]
  }

  if (kind === 'g4_area_units') {
    const a = rng.int(2, 9), b = rng.int(3, 8), c = rng.int(12, 45)
    return [
      mk('unitconv4', 'Đổi đơn vị đo diện tích (m², dm², cm², mm²):', {
        items: [
          { label: 'a)', left: `${a} m²`, ans: fmtVN(a * 100), unit: 'dm²' },
          { label: 'b)', left: `${b} dm²`, ans: fmtVN(b * 100), unit: 'cm²' },
          { label: 'c)', left: `${c} cm²`, ans: fmtVN(c * 100), unit: 'mm²' },
          { label: 'd)', left: `${a} m² ${b} dm²`, ans: fmtVN(a * 100 + b), unit: 'dm²' },
          { label: 'e)', left: `${b * 10000} cm²`, ans: String(b), unit: 'm²' },
          { label: 'g)', left: `${a} dm² ${c} cm²`, ans: fmtVN(a * 100 + c), unit: 'cm²' },
        ],
      }),
      mk('word', 'Giải bài toán thực tế về diện tích:', {
        steps: 2, lines: 6,
        text: `Một căn phòng hình chữ nhật có chiều dài ${a + 4} m, chiều rộng ${a} m. Người ta lát nền bằng các viên gạch hình vuông có diện tích 4 dm². Hỏi diện tích căn phòng bằng bao nhiêu đề-xi-mét vuông và cần bao nhiêu viên gạch?`,
        sum: [`Dài: ${a + 4} m, Rộng: ${a} m`, 'Mỗi viên gạch: 4 dm²', 'Số viên gạch: ? viên'],
        solutionStatement: 'Diện tích căn phòng hình chữ nhật là:',
        calculation: `${a + 4} × ${a} = ${(a + 4) * a} (m²) = ${(a + 4) * a * 100} dm²`,
        solutionStatement2: 'Số viên gạch cần dùng để lát kín nền là:',
        calculation2: `${(a + 4) * a * 100} : 4 = ${((a + 4) * a * 100) / 4} (viên)`,
        finalAnswer: `Đáp số: ${fmtVN(((a + 4) * a * 100) / 4)} viên gạch.`,
      }),
    ]
  }

  if (kind === 'g4_time_century' || kind === 'g4_meas_exp' || kind === 'g4_ch4_rev') {
    const yr1 = rng.pick([938, 1010, 1288, 1428, 1789, 1945, 1975, 2024])
    const yr2 = rng.pick([1075, 1258, 1890, 1911, 1954, 2000, 2026])
    const mins = rng.int(2, 7), secs = rng.int(10, 45)
    return [
      mk('unitconv4', 'Đổi đơn vị thời gian (Giây, Phút, Thế kỉ – viết số La Mã):', {
        items: [
          { label: 'a)', left: `${mins} phút`, ans: String(mins * 60), unit: 'giây' },
          { label: 'b)', left: `${mins} phút ${secs} giây`, ans: String(mins * 60 + secs), unit: 'giây' },
          { label: 'c)', left: '3 thế kỉ', ans: '300', unit: 'năm' },
          { label: 'd)', left: `Năm ${yr1} thuộc thế kỉ`, ans: toRomanCentury(yr1), unit: '' },
          { label: 'e)', left: `Năm ${yr2} thuộc thế kỉ`, ans: toRomanCentury(yr2), unit: '' },
          { label: 'g)', left: `${rng.int(2, 5)} tấn 5 tạ`, ans: fmtVN(rng.int(2, 5) * 1000 + 500), unit: 'kg' },
        ],
      }),
      mk('truefalse', 'Đúng ghi Đ, sai ghi S:', {
        items: [
          { text: `Năm ${yr1} thuộc thế kỉ ${toRomanCentury(yr1)}.`, v: true },
          { text: '1 thế kỉ bằng 1 000 năm.', v: false },
          { text: '1 m² = 100 dm² = 10 000 cm².', v: true },
        ],
      }),
    ]
  }

  // ===== CHỦ ĐỀ 5: PHÉP CỘNG VÀ PHÉP TRỪ (BÀI 22–26) =====
  if (kind === 'g4_add_multi' || kind === 'g4_sub_multi') {
    const isSub = kind === 'g4_sub_multi'
    const items = Array.from({ length: 4 }, () => {
      const a = rng.int(250000, 890000) + rng.int(100, 999)
      const b = isSub ? rng.int(110000, a - 50000) : rng.int(120000, 650000)
      return { a: String(a), b: String(b), op: isSub ? '−' : '+' }
    })
    return [
      mk('vertical', `Đặt tính rồi tính (${isSub ? 'phép trừ' : 'phép cộng'} các số có nhiều chữ số):`, { items }),
      wordSumDiff(rng),
    ]
  }

  if (kind === 'g4_add_props') {
    const a1 = rng.int(12, 48) * 10 + 4, c1 = rng.int(10, 40) * 10 + 6, b1 = rng.int(120, 450)
    const a2 = rng.int(15, 55) * 10 + 25, c2 = rng.int(10, 35) * 10 + 75, b2 = rng.int(210, 680)
    return [
      mk('convenient', 'Tính bằng cách thuận tiện nhất (áp dụng giao hoán & kết hợp):', {
        items: [
          {
            label: 'a)',
            expr: `${a1} + ${b1} + ${c1}`,
            step1: `(${a1} + ${c1}) + ${b1}`,
            step2: `${a1 + c1} + ${b1}`,
            step3: String(a1 + c1 + b1),
          },
          {
            label: 'b)',
            expr: `${a2} + ${b2} + ${c2}`,
            step1: `(${a2} + ${c2}) + ${b2}`,
            step2: `${a2 + c2} + ${b2}`,
            step3: String(a2 + c2 + b2),
          },
        ],
      }),
      mk('fill', 'Điền số thích hợp vào ô trống (tính chất giao hoán, kết hợp):', {
        items: [
          eq2('2 450 + 3 680 = ', ' + 2 450', '3 680'),
          eq2('(1 200 + 800) + 560 = 1 200 + (', ' + 560)', '800'),
        ],
      }),
    ]
  }

  if (kind === 'g4_sum_diff' || kind === 'g4_ch5_rev') {
    const a = rng.int(220000, 650000), b = rng.int(110000, 210000)
    return [
      wordSumDiff(rng),
      mk('vertical', 'Đặt tính rồi tính:', {
        items: [
          { a: String(a), b: String(b), op: '+' },
          { a: String(a + 150000), b: String(b), op: '−' },
          { a: String(rng.int(1200000, 4500000)), b: String(rng.int(350000, 980000)), op: '+' },
        ],
      }),
    ]
  }

  // ===== CHỦ ĐỀ 6: VUÔNG GÓC, SONG SONG, HÌNH BÌNH HÀNH, HÌNH THOI (BÀI 27–32) =====
  if (['g4_perp_lines', 'g4_draw_perp', 'g4_para_lines', 'g4_draw_para', 'g4_para_rhomb', 'g4_ch6_rev'].includes(kind)) {
    const modes = kind.includes('perp')
      ? ['perp', 'parallel']
      : kind.includes('para_lines') || kind.includes('draw_para')
        ? ['parallel', 'parallelogram']
        : ['parallelogram', 'rhombus', 'perp']
    return [
      mk('vizrow', 'Quan sát hình vẽ trên lưới ô vuông và nhận diện các yếu tố hình học:', {
        items: modes.map((m) => ({ vizType: 'geo4', h: 135, params: { mode: m, showMarks: true } })),
      }),
      mk('truefalse', 'Đúng ghi Đ, sai ghi S:', {
        items: [
          { text: 'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau.', v: true },
          { text: 'Hình thoi có hai cặp cạnh đối diện song song và bốn cạnh bằng nhau.', v: true },
          { text: 'Hai đường thẳng song song luôn cắt nhau tại một điểm.', v: false },
          { text: 'Hai đường thẳng vuông góc tạo thành bốn góc vuông tại giao điểm.', v: true },
        ],
      }),
    ]
  }

  // ===== CHỦ ĐỀ 7: ÔN TẬP HỌC KÌ 1 (BÀI 33–37) =====
  const bigA = rng.int(250000, 750000), bigB = rng.int(120000, 240000)
  return [
    mk('placeclass', 'Ôn tập học kì I – Hoàn thành bảng Hàng và Lớp:', {
      rows: [
        { num: String(rng.int(12, 85) * 1000000 + rng.int(100, 800) * 1000 + rng.int(10, 90)), hide: 'read', read: '' },
        { num: String(rng.int(2, 9) * 1000000 + rng.int(50, 450) * 1000 + 305), hide: 'digits', read: '' },
      ],
    }),
    mk('vertical', 'Đặt tính rồi tính:', {
      items: [
        { a: String(bigA), b: String(bigB), op: '+' },
        { a: String(bigA + 120000), b: String(bigB), op: '−' },
      ],
    }),
    wordSumDiff(rng),
  ]
}
