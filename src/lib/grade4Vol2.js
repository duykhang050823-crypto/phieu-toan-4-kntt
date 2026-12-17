// Kho sinh bài tập động chuẩn SGK Toán 4 – Kết nối tri thức với cuộc sống (Tập 2: Chủ đề 8–13, Bài 38–73).
import { makeRng } from './rng'
import { uid } from './id'
import { fmtVN, gcd } from './math'

const mk = (type, prompt, extra = {}) => ({ id: uid(), type, prompt, icon: null, style: {}, ...extra })
const eq = (left, ans, unit = '') => ({ k: 'eq', left, ans: String(ans), unit })

export function generateGrade4Vol2(kind, goal, seed) {
  const rng = makeRng(seed)

  // ===== CHỦ ĐỀ 8: PHÉP NHÂN VÀ PHÉP CHIA (BÀI 38–48) =====
  if (kind === 'g4v2_mul1') {
    return [
      mk('vertical', 'Đặt tính rồi tính (nhân với số có một chữ số):', {
        items: [
          { a: String(rng.int(12045, 48900)), b: String(rng.int(3, 7)), op: '×' },
          { a: String(rng.int(105000, 245000)), b: String(rng.int(2, 4)), op: '×' },
          { a: String(rng.int(24018, 65024)), b: String(rng.int(4, 8)), op: '×' },
        ],
      }),
      mk('expr', 'Tính giá trị của biểu thức:', {
        items: [
          { label: 'a)', expr: `${rng.int(1200, 3500)} × ${rng.int(3, 6)} + ${rng.int(2500, 8000)}` },
          { label: 'b)', expr: `${rng.int(25000, 50000)} − ${rng.int(1500, 4200)} × ${rng.int(3, 5)}` },
        ],
      }),
    ]
  }

  if (kind === 'g4v2_div1') {
    return [
      mk('longdiv', 'Đặt tính rồi tính (chia cho số có một chữ số):', {
        items: [
          { dividend: String(rng.int(12000, 45000) * 4), divisor: '4' },
          { dividend: String(rng.int(15000, 62000) * 6 + rng.int(1, 5)), divisor: '6' },
          { dividend: String(rng.int(21000, 85000) * 7), divisor: '7' },
        ],
      }),
      mk('fill', 'Tính nhẩm nhanh:', {
        items: [
          eq(`${rng.int(12, 48) * 1000} : 4`, rng.int(12, 48) * 250),
          eq('36 000 : 6', 6000),
          eq('45 000 : 5', 9000),
          eq('72 000 : 8', 9000),
        ],
      }),
    ]
  }

  if (kind === 'g4v2_mul_props' || kind === 'g4v2_distrib') {
    const isDist = kind === 'g4v2_distrib'
    const a = rng.int(12, 48), b = rng.int(24, 65), c = 100 - b
    const m = rng.int(15, 75)
    return [
      mk('convenient', isDist ? 'Tính bằng cách thuận tiện (áp dụng tính chất phân phối):' : 'Tính bằng cách thuận tiện (giao hoán & kết hợp phép nhân):', {
        items: isDist
          ? [
              { label: 'a)', expr: `${a} × ${b} + ${a} × ${c}`, step1: `${a} × (${b} + ${c})`, step2: `${a} × 100`, step3: fmtVN(a * 100) },
              { label: 'b)', expr: `${m} × 145 − ${m} × 45`, step1: `${m} × (145 − 45)`, step2: `${m} × 100`, step3: fmtVN(m * 100) },
            ]
          : [
              { label: 'a)', expr: `25 × ${m} × 4`, step1: `(25 × 4) × ${m}`, step2: `100 × ${m}`, step3: fmtVN(100 * m) },
              { label: 'b)', expr: `125 × ${a} × 8`, step1: `(125 × 8) × ${a}`, step2: `1 000 × ${a}`, step3: fmtVN(1000 * a) },
            ],
      }),
      mk('fill', 'Tính nhanh:', {
        items: [
          eq(`5 × ${rng.int(12, 35)} × 2`, 0),
          eq(`20 × ${rng.int(11, 29)} × 5`, 0),
        ].map((it) => {
          const nums = it.left.match(/\d+/g).map(Number)
          return { ...it, ans: fmtVN(nums[0] * nums[1] * nums[2]) }
        }),
      }),
    ]
  }

  if (kind === 'g4v2_muldiv_10') {
    const a = rng.int(12, 95), b = rng.int(15, 88), c = rng.int(2, 45)
    return [
      mk('fill', 'Tính nhẩm (nhân, chia với 10, 100, 1 000):', {
        items: [
          eq(`${a} × 10`, fmtVN(a * 10)),
          eq(`${b} × 100`, fmtVN(b * 100)),
          eq(`${c} × 1 000`, fmtVN(c * 1000)),
          eq(`${fmtVN(a * 100)} : 10`, fmtVN(a * 10)),
          eq(`${fmtVN(b * 1000)} : 100`, fmtVN(b * 10)),
          eq(`${fmtVN(c * 1000)} : 1 000`, String(c)),
        ],
      }),
      mk('unitconv4', 'Áp dụng nhân, chia với 10, 100, 1 000 để đổi đơn vị:', {
        items: [
          { label: 'a)', left: `${a} tấn`, ans: fmtVN(a * 1000), unit: 'kg' },
          { label: 'b)', left: `${fmtVN(b * 100)} dm²`, ans: String(b), unit: 'm²' },
        ],
      }),
    ]
  }

  if (kind === 'g4v2_mul2') {
    return [
      mk('vertical', 'Đặt tính rồi tính (nhân với số có hai chữ số):', {
        items: [
          { a: String(rng.int(124, 486)), b: String(rng.int(12, 38)), op: '×' },
          { a: String(rng.int(215, 654)), b: String(rng.int(24, 57)), op: '×' },
          { a: String(rng.int(1205, 3420)), b: String(rng.int(15, 42)), op: '×' },
        ],
      }),
      mk('word', 'Giải bài toán thực tế:', {
        steps: 2, lines: 6,
        text: `Một trường tiểu học có ${rng.int(18, 28)} lớp, mỗi lớp có 34 học sinh. Nhà trường tặng mỗi học sinh 12 quyển vở. Hỏi nhà trường cần chuẩn bị bao nhiêu quyển vở?`,
        sum: ['Số lớp: 24 lớp', 'Mỗi lớp: 34 HS', 'Mỗi HS: 12 quyển · Tổng: ? quyển'],
        solutionStatement: 'Tổng số học sinh của trường là:',
        calculation: '24 × 34 = 816 (học sinh)',
        solutionStatement2: 'Số quyển vở nhà trường cần chuẩn bị là:',
        calculation2: '816 × 12 = 9 792 (quyển)',
        finalAnswer: 'Đáp số: 9 792 quyển vở.',
      }),
    ]
  }

  if (kind === 'g4v2_div2' || kind === 'g4v2_estimate') {
    const d1 = rng.int(14, 36), q1 = rng.int(12, 45)
    const d2 = rng.int(22, 48), q2 = rng.int(15, 52), rem2 = rng.int(3, d2 - 2)
    const d3 = rng.int(15, 34), q3 = rng.int(105, 240)
    return [
      mk('longdiv', 'Đặt tính rồi tính (chia cho số có hai chữ số – chia hết & chia có dư):', {
        items: [
          { dividend: String(d1 * q1), divisor: String(d1) },
          { dividend: String(d2 * q2 + rem2), divisor: String(d2) },
          { dividend: String(d3 * q3), divisor: String(d3) },
        ],
      }),
      mk('mcq', 'Ước lượng thương của phép chia:', {
        question: `Thương của phép chia ${d2 * q2} : ${d2} gần nhất với số nào sau đây?`,
        options: [
          { key: 'A', text: String(Math.round(q2 / 10) * 10) },
          { key: 'B', text: String(Math.round(q2 / 10) * 10 + 30) },
          { key: 'C', text: String(Math.max(10, Math.round(q2 / 10) * 10 - 20)) },
          { key: 'D', text: String(Math.round(q2 / 10) * 10 + 60) },
        ],
        correct: 0,
      }),
    ]
  }

  if (kind === 'g4v2_average') {
    const avg = rng.int(24, 58)
    const n1 = avg - 6, n2 = avg + 2, n3 = avg + 4
    const avg4 = rng.int(30, 65)
    const m1 = avg4 - 8, m2 = avg4 - 2, m3 = avg4 + 4, m4 = avg4 + 6
    return [
      mk('fill', 'Tìm số trung bình cộng của các số sau:', {
        items: [
          eq(`(${n1} + ${n2} + ${n3}) : 3`, avg),
          eq(`(${m1} + ${m2} + ${m3} + ${m4}) : 4`, avg4),
        ],
      }),
      mk('word', 'Giải bài toán tìm số trung bình cộng:', {
        steps: 2, lines: 6,
        text: `Bốn lớp khối 4 tham gia quyên góp sách: Lớp 4A góp ${m1} quyển, lớp 4B góp ${m2} quyển, lớp 4C góp ${m3} quyển, lớp 4D góp ${m4} quyển. Hỏi trung bình mỗi lớp quyên góp được bao nhiêu quyển sách?`,
        sum: [`4A: ${m1}; 4B: ${m2}; 4C: ${m3}; 4D: ${m4} quyển`, 'Trung bình mỗi lớp: ? quyển'],
        solutionStatement: 'Tổng số quyển sách cả bốn lớp quyên góp được là:',
        calculation: `${m1} + ${m2} + ${m3} + ${m4} = ${m1 + m2 + m3 + m4} (quyển)`,
        solutionStatement2: 'Trung bình mỗi lớp quyên góp được số quyển sách là:',
        calculation2: `${m1 + m2 + m3 + m4} : 4 = ${avg4} (quyển)`,
        finalAnswer: `Đáp số: ${avg4} quyển sách.`,
      }),
    ]
  }

  if (kind === 'g4v2_unitary' || kind === 'g4v2_ch8_rev') {
    const unitPrice = rng.int(12, 28) * 1000
    const q1 = rng.int(4, 7), q2 = rng.int(6, 12)
    return [
      mk('word', 'Giải bài toán liên quan đến rút về đơn vị:', {
        steps: 2, lines: 6,
        text: `Mua ${q1} hộp bút màu cùng loại phải trả ${fmtVN(q1 * unitPrice)} đồng. Hỏi mua ${q2} hộp bút màu như thế phải trả bao nhiêu tiền?`,
        sum: [`${q1} hộp: ${fmtVN(q1 * unitPrice)} đồng`, `${q2} hộp: ? đồng`],
        solutionStatement: 'Giá tiền của 1 hộp bút màu là:',
        calculation: `${q1 * unitPrice} : ${q1} = ${unitPrice} (đồng)`,
        solutionStatement2: `Mua ${q2} hộp bút màu phải trả số tiền là:`,
        calculation2: `${unitPrice} × ${q2} = ${unitPrice * q2} (đồng)`,
        finalAnswer: `Đáp số: ${fmtVN(unitPrice * q2)} đồng.`,
      }),
      mk('vertical', 'Đặt tính rồi tính:', {
        items: [
          { a: String(rng.int(215, 580)), b: String(rng.int(14, 36)), op: '×' },
          { a: String(rng.int(1204, 2450)), b: String(rng.int(21, 35)), op: '×' },
        ],
      }),
    ]
  }

  // ===== CHỦ ĐỀ 9: THỐNG KÊ VÀ XÁC SUẤT (BÀI 49–52) =====
  if (kind === 'g4v2_bar_chart' || kind === 'g4v2_data_seq' || kind === 'g4v2_ch9_rev') {
    const v1 = rng.int(4, 9) * 5
    const v2 = rng.int(5, 10) * 5
    const v3 = rng.int(3, 8) * 5
    const v4 = rng.int(6, 11) * 5
    const sum = v1 + v2 + v3 + v4
    const maxV = Math.max(v1, v2, v3, v4)
    const names = ['Tổ 1', 'Tổ 2', 'Tổ 3', 'Tổ 4']
    const vals = [v1, v2, v3, v4]
    const maxName = names[vals.indexOf(maxV)]
    return [
      mk('barchart', 'Quan sát biểu đồ cột sau rồi trả lời câu hỏi:', {
        chartTitle: 'Số cây xanh các tổ lớp 4A trồng được',
        unit: 'cây',
        hideValues: goal === 'lt',
        bars: names.map((label, i) => ({ label, value: vals[i] })),
        questions: [
          { q: 'Tổ nào trồng được nhiều cây xanh nhất?', ans: `${maxName} (${maxV} cây)` },
          { q: 'Cả bốn tổ trồng được tất cả bao nhiêu cây xanh?', ans: `${sum} cây` },
          { q: 'Trung bình mỗi tổ trồng được bao nhiêu cây?', ans: `${(sum / 4).toFixed(sum % 4 === 0 ? 0 : 1)} cây` },
        ],
      }),
      mk('tallyprob', 'Quan sát vòng quay và bảng kiểm đếm số lần xuất hiện:', {
        showSpinner: true,
        sectors: ['Đỏ', 'Xanh', 'Vàng', 'Đỏ', 'Xanh', 'Đỏ'],
        rows: [
          { label: 'Màu Đỏ', count: rng.int(6, 12) },
          { label: 'Màu Xanh', count: rng.int(4, 9) },
          { label: 'Màu Vàng', count: rng.int(2, 6) },
        ],
      }),
    ]
  }

  if (kind === 'g4v2_event_freq') {
    const c1 = rng.int(6, 13), c2 = rng.int(5, 11), c3 = rng.int(3, 8)
    return [
      mk('tallyprob', 'An quay vòng quay nhiều lần và ghi lại bảng kiểm đếm dưới đây. Em hãy điền số lần xuất hiện:', {
        showSpinner: true,
        sectors: ['Đỏ', 'Xanh', 'Vàng', 'Đỏ', 'Xanh', 'Đỏ'],
        rows: [
          { label: 'Kim chỉ vào phần màu Đỏ', count: c1 },
          { label: 'Kim chỉ vào phần màu Xanh', count: c2 },
          { label: 'Kim chỉ vào phần màu Vàng', count: c3 },
        ],
      }),
      mk('truefalse', 'Dựa vào bảng kiểm đếm trên, đúng ghi Đ, sai ghi S:', {
        items: [
          { text: `Tổng số lần An đã quay vòng quay là ${c1 + c2 + c3} lần.`, v: true },
          { text: `Số lần xuất hiện màu Đỏ nhiều hơn màu Vàng là ${c1 - c3} lần.`, v: true },
        ],
      }),
    ]
  }

  // ===== CHỦ ĐỀ 10: PHÂN SỐ (BÀI 53–59) =====
  if (kind === 'g4v2_frac_intro' || kind === 'g4v2_frac_div') {
    const pairs = [
      { shape: 'strip', num: rng.int(2, 4), den: 5 },
      { shape: 'circle', num: rng.int(3, 5), den: 8 },
      { shape: 'strip', num: rng.int(2, 5), den: 6 },
    ]
    return [
      mk('vizrow', 'Viết phân số chỉ phần đã tô màu trong mỗi hình dưới đây:', {
        items: pairs.map((p) => ({ vizType: 'fracModel4', h: 112, params: { ...p, showAnswer: true } })),
      }),
      mk('fracops', 'So sánh các phân số sau:', {
        mode: 'compare',
        items: [
          { label: 'a)', n1: 3, d1: 5, n2: 4, d2: 5 },
          { label: 'b)', n1: 7, d1: 8, n2: 5, d2: 8 },
          { label: 'c)', n1: 6, d1: 6, n2: 1, d2: 1 },
          { label: 'd)', n1: 9, d1: 7, n2: 1, d2: 1 },
        ],
      }),
    ]
  }

  if (kind === 'g4v2_frac_prop' || kind === 'g4v2_frac_reduce') {
    const isReduce = kind === 'g4v2_frac_reduce'
    const f1 = rng.pick([2, 3, 4]), f2 = rng.pick([3, 5])
    return [
      mk('fracops', isReduce ? 'Rút gọn các phân số sau về phân số tối giản:' : 'Điền số thích hợp vào ô trống (tính chất cơ bản của phân số):', {
        mode: isReduce ? 'reduce' : 'common',
        items: isReduce
          ? [
              { label: 'a)', n: 2 * f1, d: 3 * f1, factor: f1 },
              { label: 'b)', n: 3 * f2, d: 4 * f2, factor: f2 },
              { label: 'c)', n: 4 * f1, d: 5 * f1, factor: f1 },
              { label: 'd)', n: 5 * f2, d: 7 * f2, factor: f2 },
            ]
          : [
              { label: 'a)', n: 2, d: 3, factor: f1 },
              { label: 'b)', n: 3, d: 5, factor: f2 },
              { label: 'c)', n: 4, d: 7, factor: 2 },
              { label: 'd)', n: 5, d: 6, factor: 3 },
            ],
      }),
      mk('vizrow', 'Quan sát mô hình phân số trực quan và viết phân số tương ứng:', {
        items: [
          { vizType: 'fracModel4', h: 112, params: { shape: 'strip', num: 4, den: 6, showAnswer: true } },
          { vizType: 'fracModel4', h: 112, params: { shape: 'strip', num: 2, den: 3, showAnswer: true } },
        ],
      }),
    ]
  }

  if (kind === 'g4v2_frac_common' || kind === 'g4v2_frac_cmp' || kind === 'g4v2_ch10_rev') {
    return [
      mk('fracops', 'Quy đồng mẫu số các phân số sau (điền số thích hợp vào ô trống):', {
        mode: 'common',
        items: [
          { label: 'a)', n: 2, d: 3, factor: 4 },
          { label: 'b)', n: 3, d: 4, factor: 3 },
          { label: 'c)', n: 4, d: 5, factor: 2 },
          { label: 'd)', n: 5, d: 6, factor: 2 },
        ],
      }),
      mk('fracops', 'So sánh các cặp phân số sau (điền >, <, =):', {
        mode: 'compare',
        items: [
          { label: 'a)', n1: rng.int(2, 5), d1: 6, n2: rng.int(2, 5), d2: 6 },
          { label: 'b)', n1: 3, d1: 4, n2: 5, d2: 8 },
          { label: 'c)', n1: 2, d1: 3, n2: 4, d2: 6 },
          { label: 'd)', n1: 7, d1: 5, n2: 4, d2: 5 },
        ],
      }),
    ]
  }

  // ===== CHỦ ĐỀ 11: PHÉP CỘNG, PHÉP TRỪ PHÂN SỐ (BÀI 60–62) =====
  if (kind === 'g4v2_frac_add' || kind === 'g4v2_frac_sub' || kind === 'g4v2_ch11_rev') {
    const op = kind === 'g4v2_frac_sub' ? '−' : '+'
    const items = op === '+'
      ? [
          { label: 'a)', n1: rng.int(1, 3), d1: 7, op: '+', n2: rng.int(2, 4), d2: 7 },
          { label: 'b)', n1: rng.int(1, 3), d1: 4, op: '+', n2: rng.int(1, 3), d2: 8 },
          { label: 'c)', n1: rng.int(2, 4), d1: 5, op: '+', n2: rng.int(1, 3), d2: 10 },
          { label: 'd)', n1: rng.int(1, 2), d1: 3, op: '+', n2: rng.int(1, 5), d2: 6 },
        ]
      : [
          { label: 'a)', n1: 7, d1: 9, op: '−', n2: rng.int(2, 5), d2: 9 },
          { label: 'b)', n1: 5, d1: 6, op: '−', n2: 1, d2: 3 },
          { label: 'c)', n1: 7, d1: 8, op: '−', n2: 1, d2: 4 },
          { label: 'd)', n1: 9, d1: 10, op: '−', n2: 2, d2: 5 },
        ]
    return [
      mk('fracops', `Tính rồi rút gọn kết quả về phân số tối giản (${op === '+' ? 'phép cộng' : 'phép trừ'} phân số):`, {
        mode: 'arith',
        items,
      }),
      mk('vizrow', 'Quan sát băng giấy phân số trực quan:', {
        items: [
          { vizType: 'fracModel4', h: 105, params: { shape: 'strip', num: 3, den: 8, showAnswer: true } },
          { vizType: 'fracModel4', h: 105, params: { shape: 'strip', num: 2, den: 8, showAnswer: true } },
        ],
      }),
    ]
  }

  // ===== CHỦ ĐỀ 12: PHÉP NHÂN, PHÉP CHIA PHÂN SỐ (BÀI 63–66) =====
  if (['g4v2_frac_mul', 'g4v2_frac_div_op', 'g4v2_frac_of_num', 'g4v2_ch12_rev'].includes(kind)) {
    const isDiv = kind === 'g4v2_frac_div_op'
    const baseNum = rng.int(4, 12) * 5
    const fracN = rng.pick([2, 3, 4])
    const fracRes = (baseNum * fracN) / 5
    return [
      mk('fracops', isDiv ? 'Tính (phép chia phân số – nhân với phân số đảo ngược):' : 'Tính rồi rút gọn kết quả về phân số tối giản:', {
        mode: 'arith',
        items: isDiv
          ? [
              { label: 'a)', n1: 4, d1: 5, op: ':', n2: 2, d2: 3 },
              { label: 'b)', n1: 5, d1: 6, op: ':', n2: 5, d2: 8 },
              { label: 'c)', n1: 7, d1: 9, op: ':', n2: 2, d2: 3 },
              { label: 'd)', n1: 3, d1: 4, op: ':', n2: 3, d2: 1 },
            ]
          : [
              { label: 'a)', n1: 3, d1: 4, op: '×', n2: 2, d2: 5 },
              { label: 'b)', n1: 5, d1: 6, op: '×', n2: 3, d2: 7 },
              { label: 'c)', n1: 4, d1: 9, op: '×', n2: 3, d2: 2 },
              { label: 'd)', n1: 2, d1: 5, op: '×', n2: 10, d2: 1 },
            ],
      }),
      mk('word', 'Giải bài toán tìm phân số của một số:', {
        steps: 2, lines: 6,
        text: `Một mảnh vườn có diện tích ${baseNum} m². Người ta dành ${fracN}/5 diện tích mảnh vườn để trồng hoa hồng, phần còn lại trồng rau xanh. Tính diện tích trồng hoa hồng và diện tích trồng rau xanh.`,
        sum: [`Tổng diện tích: ${baseNum} m²`, `Trồng hoa: ${fracN}/5 mảnh vườn`, 'Hoa: ? m² · Rau: ? m²'],
        solutionStatement: 'Diện tích phần đất trồng hoa hồng là:',
        calculation: `${baseNum} × ${fracN} : 5 = ${fracRes} (m²)`,
        solutionStatement2: 'Diện tích phần đất trồng rau xanh là:',
        calculation2: `${baseNum} − ${fracRes} = ${baseNum - fracRes} (m²)`,
        finalAnswer: `Đáp số: Hoa hồng: ${fracRes} m²; Rau xanh: ${baseNum - fracRes} m².`,
      }),
    ]
  }

  // ===== CHỦ ĐỀ 13: ÔN TẬP CUỐI NĂM (BÀI 67–73) =====
  return [
    mk('vertical', 'Ôn tập cuối năm – Đặt tính rồi tính:', {
      items: [
        { a: String(rng.int(240000, 680000)), b: String(rng.int(125000, 290000)), op: '+' },
        { a: String(rng.int(215, 540)), b: String(rng.int(14, 38)), op: '×' },
      ],
    }),
    mk('longdiv', 'Đặt tính chia cho số có hai chữ số:', {
      items: [
        { dividend: String(24 * rng.int(18, 45)), divisor: '24' },
        { dividend: String(32 * rng.int(15, 38) + 5), divisor: '32' },
      ],
    }),
    mk('fracops', 'Tính các phép tính với phân số (rút gọn tối giản):', {
      mode: 'arith',
      items: [
        { label: 'a)', n1: 3, d1: 4, op: '+', n2: 5, d2: 8 },
        { label: 'b)', n1: 7, d1: 6, op: '−', n2: 2, d2: 3 },
        { label: 'c)', n1: 4, d1: 5, op: '×', n2: 5, d2: 8 },
        { label: 'd)', n1: 5, d1: 9, op: ':', n2: 2, d2: 3 },
      ],
    }),
  ]
}
