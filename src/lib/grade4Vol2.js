// Kho sinh bài tập động phân hóa 3 mục tiêu (Khám phá · Hoạt động · Luyện tập)
// chuẩn SGK Toán 4 – Kết nối tri thức với cuộc sống (Tập 2: Chủ đề 8–13, Bài 38–73).
import { makeRng } from './rng'
import { uid } from './id'
import { fmtVN, simplifyFraction } from './math'

const mk = (type, prompt, extra = {}) => ({ id: uid(), type, prompt, icon: null, style: {}, ...extra })
const eq = (left, ans, unit = '') => ({ k: 'eq', left, ans: String(ans), unit })
const eq2 = (pre, post, ans) => ({ k: 'eq2', pre, post, ans: String(ans) })
const cells = (vals, blanks, line = false) => ({
  k: 'cells',
  line,
  cells: vals.map((v, i) => (blanks.includes(i) ? { a: String(v) } : { t: String(v) })),
})

function fmtFrac(n, d) {
  const s = simplifyFraction(n, d)
  return s.d === 1 ? String(s.n) : `${s.n}/${s.d}`
}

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

export function generateGrade4Vol2(kind, goal = 'lt', seed = 7) {
  const rng = makeRng(seed)

  // =========================================================================
  // CHỦ ĐỀ 8: PHÉP NHÂN VÀ PHÉP CHIA (BÀI 38–48)
  // =========================================================================
  if (kind === 'g4v2_mul1') {
    const a1 = rng.int(12045, 48900), k1 = rng.int(3, 7)
    const a2 = rng.int(105000, 245000), k2 = rng.int(2, 4)
    const a3 = rng.int(24018, 65024), k3 = rng.int(4, 8)
    const exA = rng.int(12104, 31205), exK = rng.int(3, 6)

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Cách nhân số có nhiều chữ số với số có một chữ số:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: `Mẫu: ${fmtVN(exA)} × ${exK} = ${fmtVN(exA * exK)}`,
          steps: [
            'Bước 1: Đặt tính thẳng cột, thừa số có một chữ số đặt dưới chữ số hàng đơn vị của thừa số kia.',
            'Bước 2: Nhân lần lượt từ phải sang trái (từ hàng đơn vị đến hàng cao nhất).',
            'Lưu ý: Khi tích ở một hàng từ 10 trở lên, viết chữ số hàng đơn vị rồi nhớ hàng chục cộng vào lượt nhân kế tiếp.',
          ],
          formula: 'a × 1 = a   |   a × 0 = 0   |   Nhân theo thứ tự từ phải sang trái.',
          blanks: [
            { pre: `Tính nhẩm mẫu: 20 000 × ${exK} =`, post: '', ans: fmtVN(20000 * exK) },
          ],
        }),
        mk('fill', 'Tính nhẩm nhanh các số tròn nghìn, tròn trăm nghìn:', {
          items: [
            eq(`12 000 × 3`, '36 000'),
            eq(`25 000 × 4`, '100 000'),
            eq(`110 000 × 5`, '550 000'),
            eq(`300 000 × 3`, '900 000'),
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: `Kết quả phép nhân ${fmtVN(exA)} × ${exK} là ${fmtVN(exA * exK)}.`, v: true },
            { text: 'Mọi số nhân với 0 đều bằng chính số đó.', v: false },
            { text: 'Khi nhân với số có một chữ số, ta nhân từ hàng đơn vị sang trái.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      const boxQty = rng.int(1250, 2850), boxes = rng.int(4, 7)
      return [
        mk('vertical', 'Đặt tính rồi tính (nhân với số có một chữ số):', {
          items: [
            { a: String(a1), b: String(k1), op: '×' },
            { a: String(a2), b: String(k2), op: '×' },
            { a: String(a3), b: String(k3), op: '×' },
          ],
        }),
        mk('expr', 'Tính giá trị của biểu thức:', {
          items: [
            { label: 'a)', expr: `${rng.int(1200, 3500)} × ${rng.int(3, 6)} + ${rng.int(2500, 8000)}` },
            { label: 'b)', expr: `${rng.int(35000, 55000)} − ${rng.int(1500, 4200)} × ${rng.int(3, 5)}` },
          ],
        }),
        word2Step(
          'Giải bài toán cơ bản về phép nhân:',
          `Mỗi xe chở ${fmtVN(boxQty)} kg gạo. Một đoàn gồm ${boxes} xe chở gạo như thế giao vào kho đã có sẵn 12 000 kg gạo. Hỏi sau khi giao, trong kho có tất cả bao nhiêu ki-lô-gam gạo?`,
          [`1 xe: ${fmtVN(boxQty)} kg`, `Đoàn xe: ${boxes} xe · Sẵn có: 12 000 kg`, 'Tổng trong kho: ? kg'],
          `Số ki-lô-gam gạo ${boxes} xe chở được là:`,
          `${fmtVN(boxQty)} × ${boxes} = ${fmtVN(boxQty * boxes)} (kg)`,
          'Tổng số ki-lô-gam gạo trong kho sau khi giao là:',
          `${fmtVN(boxQty * boxes)} + 12 000 = ${fmtVN(boxQty * boxes + 12000)} (kg)`,
          `Đáp số: ${fmtVN(boxQty * boxes + 12000)} kg gạo.`,
        ),
      ]
    }

    // lt
    const chStart = rng.pick([12500, 15000, 18000, 22500])
    const chK = rng.pick([4, 5, 6])
    return [
      mk('compare', 'So sánh giá trị các tích và biểu thức (điền >, <, =):', {
        items: [
          { l: `${fmtVN(chStart)} × 4`, r: `${fmtVN(chStart * 2)} × 2` },
          { l: '18 000 × 3', r: '60 000 − 5 000' },
          { l: `${fmtVN(a1)} × ${k1}`, r: `${fmtVN(a1)} × ${k1 + 1}` },
          { l: '45 000 × 2', r: '30 000 × 3' },
        ],
      }),
      mk('chain', 'Hoàn thành chuỗi phép tính nhân – cộng nhiều chặng:', {
        chainStyle: 'train',
        start: fmtVN(chStart),
        steps: [{ op: `× ${chK}` }, { op: '− 15 000' }, { op: '× 2' }],
      }),
      mk('g4_invoice', 'Hoàn thành hóa đơn mua sắm thiết bị lớp học:', {
        paid: 500000,
        items: [
          { name: 'Bộ thước gỗ giáo viên', qty: rng.int(3, 5), price: 32000 },
          { name: 'Hộp phấn không bụi', qty: rng.int(4, 7), price: 18500 },
          { name: 'Bảng nhóm từ tính', qty: rng.int(3, 5), price: 45000 },
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tìm số ban đầu):', {
        question: `Tìm số tự nhiên biết rằng khi nhân số đó với ${chK} thì được ${fmtVN(chK * 2500)}.`,
        answer: `${fmtVN(chK * 2500)} : ${chK} = 2 500.`,
      }),
    ]
  }

  if (kind === 'g4v2_div1') {
    const q1 = rng.int(12000, 42000), d1 = q1 * 4
    const q2 = rng.int(14000, 52000), rem2 = rng.int(1, 5), d2 = q2 * 6 + rem2
    const q3 = rng.int(21000, 75000), d3 = q3 * 7
    const m1 = rng.int(12, 44) * 4000

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Quy tắc chia số có nhiều chữ số cho số có một chữ số:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: `Mẫu chia hết và chia có dư cho số có một chữ số`,
          steps: [
            'Chia lần lượt từ trái sang phải (từ hàng cao nhất đến hàng đơn vị).',
            'Mỗi lần hạ một chữ số xuống để chia; nếu số bị chia từng lượt bé hơn số chia thì viết 0 vào thương.',
            'Trong phép chia có dư, số dư luôn bé hơn số chia. Thử lại: Thương × Số chia + Số dư = Số bị chia.',
          ],
          formula: 'Số bị chia = Thương × Số chia + Số dư  (0 ≤ Số dư < Số chia)',
          blanks: [
            { pre: `Tính nhẩm mẫu: ${fmtVN(m1)} : 4 =`, post: '', ans: fmtVN(m1 / 4) },
          ],
        }),
        mk('fill', 'Tính nhẩm nhanh các số tròn nghìn chia cho số có một chữ số:', {
          items: [
            eq(`${fmtVN(m1)} : 4`, fmtVN(m1 / 4)),
            eq('36 000 : 6', '6 000'),
            eq('45 000 : 5', '9 000'),
            eq('72 000 : 8', '9 000'),
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: 'Trong phép chia cho 7, số dư lớn nhất có thể là 6.', v: true },
            { text: 'Khi đặt tính chia, ta chia lần lượt từ phải sang trái.', v: false },
            { text: '42 000 : 6 = 7 000.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      const packs = rng.int(6, 9), perPack = rng.int(1250, 3450), totItems = packs * perPack
      return [
        mk('longdiv', 'Đặt tính rồi tính (chia cho số có một chữ số – chia hết & có dư):', {
          items: [
            { dividend: String(d1), divisor: '4' },
            { dividend: String(d2), divisor: '6' },
            { dividend: String(d3), divisor: '7' },
          ],
        }),
        mk('fill', 'Tìm thành phần chưa biết trong phép chia (Số ?):', {
          items: [
            eq2('? × 5 = 35 000 → ? =', '', '7 000'),
            eq2('48 000 : ? = 6 000 → ? =', '', '8'),
            eq2('? : 4 = 12 500 → ? =', '', '50 000'),
          ],
        }),
        word2Step(
          'Giải bài toán cơ bản về phép chia:',
          `Một nhà máy sản xuất được ${fmtVN(totItems)} chiếc bút, đóng đều vào ${packs} thùng. Đợt đầu nhà máy đã giao đi 3 thùng. Hỏi đợt đầu nhà máy đã giao bao nhiêu chiếc bút?`,
          [`${packs} thùng: ${fmtVN(totItems)} chiếc`, 'Giao đi: 3 thùng', 'Số bút đã giao: ? chiếc'],
          'Số chiếc bút có trong mỗi thùng là:',
          `${fmtVN(totItems)} : ${packs} = ${fmtVN(perPack)} (chiếc)`,
          'Số chiếc bút nhà máy đã giao trong đợt đầu là:',
          `${fmtVN(perPack)} × 3 = ${fmtVN(perPack * 3)} (chiếc)`,
          `Đáp số: ${fmtVN(perPack * 3)} chiếc bút.`,
        ),
      ]
    }

    // lt
    const totalStudents = rng.int(125, 215)
    const buses = Math.floor(totalStudents / 7)
    const remStu = totalStudents % 7
    const minCars = remStu === 0 ? buses : buses + 1
    return [
      mk('expr', 'Tính giá trị biểu thức kết hợp chia và ngoặc:', {
        items: [
          { label: 'a)', expr: `(48 600 − 12 600) : 6` },
          { label: 'b)', expr: `72 000 : 8 + 14 500` },
          { label: 'c)', expr: `96 000 : 4 − 12 000` },
          { label: 'd)', expr: `(25 000 + 35 000) : 5` },
        ],
      }),
      makeMatch(rng, 'Nối phép chia với thương đúng:', [
        ['42 000 : 6', '7 000'],
        ['56 000 : 7', '8 000'],
        ['81 000 : 9', '9 000'],
        ['36 000 : 6', '6 000'],
      ]),
      word2Step(
        'Bài toán thực tế nâng cao — Phép chia có dư trong đời sống:',
        `Khối lớp 4 có ${totalStudents} học sinh đi tham quan bằng xe 7 chỗ (không kể tài xế). Hỏi cần thuê ít nhất bao nhiêu xe để chở hết số học sinh đó?`,
        [`Tổng số HS: ${totalStudents} HS`, 'Mỗi xe chở tối đa: 7 HS', 'Ít nhất: ? xe'],
        'Thực hiện phép chia số học sinh cho số chỗ mỗi xe:',
        `${totalStudents} : 7 = ${buses} (xe)${remStu > 0 ? ` dư ${remStu} học sinh` : ''}`,
        remStu > 0 ? `Vì còn dư ${remStu} học sinh nên cần thêm 1 xe nữa. Số xe ít nhất cần thuê là:` : 'Vì chia hết nên số xe ít nhất cần thuê là:',
        remStu > 0 ? `${buses} + 1 = ${minCars} (xe)` : `${minCars} (xe)`,
        `Đáp số: Ít nhất ${minCars} xe.`,
      ),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tìm số bị chia):', {
        question: 'Trong một phép chia cho 8, thương là 1 250 và số dư là số dư lớn nhất có thể. Tìm số bị chia.',
        answer: 'Số dư lớn nhất khi chia cho 8 là 7. Số bị chia: 1 250 × 8 + 7 = 10 007.',
      }),
    ]
  }

  if (kind === 'g4v2_mul_props' || kind === 'g4v2_distrib') {
    const isDist = kind === 'g4v2_distrib'
    const a = rng.int(12, 46), b = rng.int(24, 65), c = 100 - b
    const m = rng.int(15, 72)

    if (goal === 'kp') {
      return [
        mk('discovery', isDist ? 'Khám phá · Tính chất phân phối của phép nhân đối với phép cộng:' : 'Khám phá · Tính chất giao hoán và kết hợp của phép nhân:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: isDist ? `Mẫu: ${a} × ${b} + ${a} × ${c} = ${a} × (${b} + ${c})` : `Mẫu nhóm thừa số tròn trăm, tròn nghìn`,
          steps: isDist
            ? [
                'Khi nhân một số với một tổng, ta có thể nhân số đó với từng số hạng của tổng rồi cộng các kết quả lại.',
                `Ngược lại, đặt thừa số chung ra ngoài: ${a} × ${b} + ${a} × ${c} = ${a} × (${b} + ${c}) = ${a} × 100 = ${fmtVN(a * 100)}.`,
                'Tương tự đối với phép trừ: a × (b − c) = a × b − a × c.',
              ]
            : [
                'Giao hoán: a × b = b × a.  |  Kết hợp: (a × b) × c = a × (b × c).',
                'Các cặp số vàng tạo số tròn chục/trăm/nghìn: 2 × 5 = 10;  4 × 25 = 100;  8 × 125 = 1 000.',
                `Mẫu: 25 × ${m} × 4 = (25 × 4) × ${m} = 100 × ${m} = ${fmtVN(100 * m)}.`,
              ],
          formula: isDist ? 'a × (b + c) = a × b + a × c   |   a × (b − c) = a × b − a × c' : '2 × 5 = 10   |   4 × 25 = 100   |   8 × 125 = 1 000',
          blanks: [
            isDist
              ? { pre: `Điền số: 15 × (6 + 4) = 15 × 6 + 15 ×`, post: '', ans: '4' }
              : { pre: `Điền số: 4 × ${m} × 25 = (4 ×`, post: `) × ${m}`, ans: '25' },
          ],
        }),
        mk('fill', 'Điền số thích hợp vào ô trống (vận dụng tính chất phép nhân):', {
          items: isDist
            ? [
                eq2('8 × (12 + 8) = 8 × 12 + ', ' × 8', '8'),
                eq2('24 × 35 + 24 × 65 = 24 × (35 + ', ')', '65'),
                eq2('45 × 120 − 45 × 20 = 45 × ', '', '100'),
              ]
            : [
                eq2('35 × 12 = 12 × ', '', '35'),
                eq2('(2 × 5) × 47 = ', ' × 47', '10'),
                eq2('25 × 4 × 19 = ', ' × 19', '100'),
              ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: '25 × 17 × 4 = (25 × 4) × 17.', v: true },
            { text: '12 × (5 + 3) = 12 × 5 + 3.', v: false },
            { text: '125 × 8 = 1 000.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      const k1 = rng.int(12, 35), k2 = rng.int(11, 29)
      return [
        mk('convenient', isDist ? 'Tính bằng cách thuận tiện (áp dụng tính chất phân phối):' : 'Tính bằng cách thuận tiện (giao hoán & kết hợp):', {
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
        mk('fill', 'Tính nhẩm nhanh:', {
          items: [
            eq(`5 × ${k1} × 2`, fmtVN(10 * k1)),
            eq(`20 × ${k2} × 5`, fmtVN(100 * k2)),
            eq(`4 × 25 × ${a}`, fmtVN(100 * a)),
            eq(`8 × ${b} × 125`, fmtVN(1000 * b)),
          ],
        }),
        word1Step(
          'Vận dụng tính chất phép nhân giải bài toán bằng 1 phép tính gọn:',
          `Khối lớp 4 có 4 lớp, mỗi lớp chia thành ${rng.int(3, 5)} tổ, mỗi tổ trồng được 25 cây hoa. Hỏi cả khối 4 trồng được tất cả bao nhiêu cây hoa?`,
          ['4 lớp · mỗi tổ: 25 cây', 'Áp dụng: (4 × 25) × số tổ', 'Tổng số cây: ? cây'],
          'Số cây hoa cả khối lớp 4 trồng được (tính thuận tiện) là:',
          `4 × 25 × 4 = 100 × 4 = 400 (cây)`,
          'Đáp số: 400 cây hoa.',
          {
            text: 'Khối lớp 4 có 4 lớp, mỗi lớp chia thành 4 tổ, mỗi tổ trồng được 25 cây hoa. Hỏi cả khối lớp 4 trồng được tất cả bao nhiêu cây hoa?',
            sum: ['4 lớp · mỗi lớp 4 tổ', 'Mỗi tổ: 25 cây hoa', 'Tổng số cây: ? cây'],
          },
        ),
      ]
    }

    // lt
    const x1 = rng.int(24, 68)
    return [
      mk('convenient', 'Tính nhanh nâng cao (tách số hoặc đặt nhân tử chung):', {
        items: [
          { label: 'a)', expr: `${x1} × 99 + ${x1}`, step1: `${x1} × (99 + 1)`, step2: `${x1} × 100`, step3: fmtVN(x1 * 100) },
          { label: 'b)', expr: `${a} × 101 − ${a}`, step1: `${a} × (101 − 1)`, step2: `${a} × 100`, step3: fmtVN(a * 100) },
        ],
      }),
      mk('compare', 'Không cần tính hết, so sánh hai biểu thức (điền >, <, =):', {
        items: [
          { l: '25 × 36 × 4', r: '36 × 100' },
          { l: '125 × 8 × 12', r: '1 000 × 11' },
          { l: '45 × 64 + 45 × 36', r: '45 × 100' },
          { l: '38 × 52 − 38 × 42', r: '38 × 10' },
        ],
      }),
      makeMatch(rng, 'Nối hai biểu thức có giá trị bằng nhau:', [
        ['25 × 18 × 4', '18 × 100'],
        ['125 × 7 × 8', '7 × 1 000'],
        ['34 × 62 + 34 × 38', '34 × 100'],
        ['50 × 29 × 2', '29 × 100'],
      ]),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tính nhanh siêu tốc):', {
        question: 'Tính nhanh giá trị biểu thức: 2026 × 67 + 2026 × 33.',
        answer: '2026 × (67 + 33) = 2026 × 100 = 202 600.',
      }),
    ]
  }

  if (kind === 'g4v2_muldiv_10') {
    const a = rng.int(12, 92), b = rng.int(15, 84), c = rng.int(3, 45)

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Quy tắc nhân, chia nhẩm với 10, 100, 1 000:', {
          badge: 'KHÁM PHÁ',
          exampleTitle: 'Thêm hoặc bớt chữ số 0 ở tận cùng bên phải',
          steps: [
            'Nhân số tự nhiên với 10; 100; 1 000: viết thêm 1; 2; 3 chữ số 0 vào bên phải số đó.',
            'Chia số tròn chục, tròn trăm, tròn nghìn cho 10; 100; 1 000: bỏ bớt 1; 2; 3 chữ số 0 ở bên phải số đó.',
            `Ví dụ: ${a} × 100 = ${fmtVN(a * 100)};   ${fmtVN(b * 1000)} : 1 000 = ${b}.`,
          ],
          formula: '× 10 → thêm 1 số 0   |   × 100 → thêm 2 số 0   |   × 1 000 → thêm 3 số 0',
          blanks: [
            { pre: `${c} × 1 000 =`, post: '', ans: fmtVN(c * 1000) },
            { pre: `${fmtVN(a * 100)} : 100 =`, post: '', ans: String(a) },
          ],
        }),
        mk('g4_unitstation', 'Quan sát quy luật nhân 10 qua Trạm đổi bậc thập phân:', {
          stations: [
            { unit: 'Số đầu', val: String(c), rule: '× 10' },
            { unit: '× 10', val: fmtVN(c * 10), rule: '× 10' },
            { unit: '× 100', val: fmtVN(c * 100), rule: '× 10' },
            { unit: '× 1 000', val: fmtVN(c * 1000), rule: '' },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: `${a} × 100 = ${fmtVN(a * 100)}.`, v: true },
            { text: '45 000 : 100 = 4 500.', v: false },
            { text: 'Khi chia số tròn nghìn cho 1 000, ta bỏ bớt 3 chữ số 0 ở tận cùng bên phải.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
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
        mk('unitconv4', 'Áp dụng nhân, chia với 10, 100, 1 000 để đổi đơn vị đo:', {
          items: [
            { label: 'a)', left: `${a} tấn`, ans: fmtVN(a * 1000), unit: 'kg' },
            { label: 'b)', left: `${fmtVN(b * 100)} dm²`, ans: String(b), unit: 'm²' },
            { label: 'c)', left: `${c} tạ`, ans: fmtVN(c * 100), unit: 'kg' },
            { label: 'd)', left: `${fmtVN(a * 10)} kg`, ans: String(a), unit: 'yến' },
          ],
        }),
        word1Step(
          'Giải bài toán vận dụng nhân với 100:',
          `Mỗi thùng sữa có 100 hộp sữa. Một đại lí nhập về ${b} thùng sữa như thế. Hỏi đại lí đó đã nhập tất cả bao nhiêu hộp sữa?`,
          ['1 thùng: 100 hộp', `Nhập về: ${b} thùng`, 'Tổng cộng: ? hộp'],
          'Số hộp sữa đại lí đó đã nhập về là:',
          `${b} × 100 = ${fmtVN(b * 100)} (hộp)`,
          `Đáp số: ${fmtVN(b * 100)} hộp sữa.`,
        ),
      ]
    }

    // lt
    return [
      mk('compare', 'So sánh biểu thức nhân, chia với 10, 100, 1 000 (điền >, <, =):', {
        items: [
          { l: `${a} × 100`, r: `${a * 10} × 10` },
          { l: '450 000 : 1 000', r: '45 × 10' },
          { l: `${c} × 1 000`, r: `${c * 10} × 100` },
          { l: '80 000 : 100', r: '8 000 : 10' },
        ],
      }),
      mk('chain', 'Hoàn thành chuỗi phép tính nhân – chia 10, 100, 1 000:', {
        chainStyle: 'lotus',
        start: String(c),
        steps: [{ op: '× 1 000' }, { op: ': 10' }, { op: ': 100' }],
      }),
      mk('g4_boardrace', 'Đường đua Tính nhẩm siêu tốc:', {
        tiles: [
          { q: '35 × 100 = ?', ans: '3 500' },
          { q: '42 000 : 10 = ?', ans: '4 200' },
          { q: '18 × 1 000 = ?', ans: '18 000' },
          { q: '900 000 : 1 000 = ?', ans: '900' },
          { q: '25 × 40 = ?', ans: '1 000' },
          { q: '640 000 : 100 = ?', ans: '6 400' },
          { q: '70 × 300 = ?', ans: '21 000' },
          { q: '120 000 : 100 = ?', ans: '1 200' },
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Thay đổi số chữ số 0):', {
        question: 'Khi viết thêm hai chữ số 0 vào bên phải một số tự nhiên thì số đó tăng gấp mấy lần? Nếu số ban đầu là 37 thì số mới lớn hơn số cũ bao nhiêu đơn vị?',
        answer: 'Tăng gấp 100 lần. Số mới là 3 700, lớn hơn số cũ: 3 700 − 37 = 3 663 đơn vị.',
      }),
    ]
  }

  if (kind === 'g4v2_mul2') {
    const a1 = rng.int(124, 486), b1 = rng.int(12, 38)
    const a2 = rng.int(215, 654), b2 = rng.int(24, 57)
    const a3 = rng.int(1205, 3420), b3 = rng.int(15, 42)
    const classes = rng.int(18, 28), perClass = 34, perStu = 12
    const totStu = classes * perClass, totBooks = totStu * perStu

    if (goal === 'kp') {
      const mA = rng.int(112, 245), mB = rng.int(12, 28)
      const tens = Math.floor(mB / 10), ones = mB % 10
      return [
        mk('discovery', 'Khám phá · Quy tắc đặt tính nhân với số có hai chữ số:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: `Mẫu: ${mA} × ${mB} = ${fmtVN(mA * mB)}`,
          steps: [
            `Bước 1 (Tích riêng thứ nhất): Nhân ${mA} với chữ số hàng đơn vị (${ones}) → ${mA} × ${ones} = ${mA * ones}.`,
            `Bước 2 (Tích riêng thứ hai): Nhân ${mA} với chữ số hàng chục (${tens}) → ${mA} × ${tens} = ${mA * tens}, viết LÙI SANG TRÁI MỘT CỘT so với tích riêng thứ nhất (vì là ${tens} chục).`,
            `Bước 3 (Cộng hai tích riêng): ${mA * ones} + ${fmtVN(mA * tens * 10)} = ${fmtVN(mA * mB)}.`,
          ],
          formula: 'Lưu ý quan trọng: Tích riêng thứ hai luôn viết lùi sang trái 1 cột so với tích riêng thứ nhất!',
          blanks: [
            { pre: `Trong phép nhân ${mA} × ${mB}, tích riêng thứ hai (${mA * tens}) thực chất có giá trị là:`, post: '', ans: fmtVN(mA * tens * 10) },
          ],
        }),
        mk('fill', 'Tính nhẩm tách tích riêng (chuẩn bị nhân 2 chữ số):', {
          items: [
            eq('120 × 10 + 120 × 2', '1 440'),
            eq('250 × 20 + 250 × 4', '6 000'),
            eq('300 × 15', '4 500'),
            eq(`${mA} × 10`, fmtVN(mA * 10)),
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: 'Khi nhân với số có hai chữ số, tích riêng thứ hai viết lùi sang trái một cột so với tích riêng thứ nhất.', v: true },
            { text: 'Nếu viết hai tích riêng thẳng cột nhau thì kết quả vẫn đúng.', v: false },
            { text: `${mA} × 10 = ${fmtVN(mA * 10)}.`, v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      const mh1 = rng.int(14, 38), mh2 = rng.int(22, 48)
      return [
        mk('vertical', 'Đặt tính rồi tính (nhân với số có hai chữ số):', {
          items: [
            { a: String(a1), b: String(b1), op: '×' },
            { a: String(a2), b: String(b2), op: '×' },
            { a: String(a3), b: String(b3), op: '×' },
          ],
        }),
        mk('fill', 'Tính nhẩm nhân với số tròn chục:', {
          items: [
            eq(`${mh1} × 20`, fmtVN(mh1 * 20)),
            eq(`${mh2} × 30`, fmtVN(mh2 * 30)),
            eq('120 × 40', '4 800'),
            eq('150 × 60', '9 000'),
          ],
        }),
        word2Step(
          'Giải bài toán cơ bản chuẩn SGK:',
          `Một trường tiểu học có ${classes} lớp, mỗi lớp có ${perClass} học sinh. Nhà trường tặng mỗi học sinh ${perStu} quyển vở. Hỏi nhà trường cần chuẩn bị tất cả bao nhiêu quyển vở?`,
          [`Số lớp: ${classes} lớp`, `Mỗi lớp: ${perClass} HS`, `Mỗi HS: ${perStu} quyển · Tổng: ? quyển`],
          'Tổng số học sinh của trường tiểu học là:',
          `${classes} × ${perClass} = ${fmtVN(totStu)} (học sinh)`,
          'Số quyển vở nhà trường cần chuẩn bị là:',
          `${fmtVN(totStu)} × ${perStu} = ${fmtVN(totBooks)} (quyển)`,
          `Đáp số: ${fmtVN(totBooks)} quyển vở.`,
        ),
      ]
    }

    // lt
    const mFast = rng.int(24, 72)
    return [
      mk('convenient', 'Tính nhanh (nhân nhẩm với 11 và tính chất phân phối):', {
        items: [
          { label: 'a)', expr: `${mFast} × 11`, step1: `${mFast} × (10 + 1)`, step2: `${mFast * 10} + ${mFast}`, step3: fmtVN(mFast * 11) },
          { label: 'b)', expr: `${a1} × 24 + ${a1} × 76`, step1: `${a1} × (24 + 76)`, step2: `${a1} × 100`, step3: fmtVN(a1 * 100) },
        ],
      }),
      mk('compare', 'So sánh các tích (điền >, <, =):', {
        items: [
          { l: '24 × 15', r: '12 × 30' },
          { l: '125 × 16', r: '1 000 × 2' },
          { l: '35 × 22', r: '35 × 20 + 35' },
          { l: '48 × 25', r: '12 × 100' },
        ],
      }),
      mk('g4_invoice', 'Hoàn thành hóa đơn đặt đồng phục khối lớp 4:', {
        paid: 5000000,
        items: [
          { name: 'Áo đồng phục học sinh', qty: 24, price: 85000 },
          { name: 'Mũ ca-lô đồng phục', qty: 24, price: 25000 },
          { name: 'Balo đồng phục', qty: 12, price: 145000 },
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Lỗi đặt thẳng cột tích riêng):', {
        question: 'Khi nhân một số với 23, một bạn đặt hai tích riêng thẳng cột nhau nên tìm được kết quả là 125. Hãy tìm số ban đầu và tích đúng của phép nhân đó.',
        answer: 'Đặt thẳng cột tức là nhân với (2 + 3) = 5. Số ban đầu: 125 : 5 = 25. Tích đúng: 25 × 23 = 575.',
      }),
    ]
  }

  if (kind === 'g4v2_div2' || kind === 'g4v2_estimate') {
    const isEst = kind === 'g4v2_estimate'
    const d1 = rng.int(14, 34), q1 = rng.int(12, 42)
    const d2 = rng.int(22, 46), q2 = rng.int(16, 48), rem2 = rng.int(3, d2 - 2)
    const d3 = rng.int(15, 32), q3 = rng.int(105, 220)
    const estRound = Math.round(q2 / 10) * 10

    if (goal === 'kp') {
      return [
        mk('discovery', isEst ? 'Khám phá · Cách ước lượng thương và kết quả tính toán:' : 'Khám phá · Quy tắc chia cho số có hai chữ số:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: isEst ? 'Làm tròn số để ước lượng thương nhanh chóng' : `Mẫu chia cho số có hai chữ số: ${d1 * q1} : ${d1} = ${q1}`,
          steps: [
            'Bước 1 (Ước lượng thương): Làm tròn số bị chia và số chia đến hàng chục gần nhất để nhẩm nhanh chữ số thương.',
            'Bước 2 (Nhân ngược và trừ): Nhân chữ số thương với số chia rồi trừ đi để tìm số dư của lượt chia đó.',
            'Lưu ý: Nếu số dư lớn hơn hoặc bằng số chia thì tăng thương thêm 1; nếu tích lớn hơn số bị chia thì giảm thương đi 1.',
          ],
          formula: 'Ví dụ ước lượng: 288 : 32 → làm tròn 290 : 30 → nhẩm 29 : 3 ≈ 9 (thử 9 × 32 = 288, đúng!).',
          blanks: [
            { pre: 'Ước lượng nhanh: 240 : 29 gần nhất với thương là:', post: '', ans: '8' },
          ],
        }),
        mk('g4_robotest', 'Thực hành ước lượng thương cùng Rô-bốt:', {
          items: [
            { question: `Thương của ${d2 * q2} : ${d2} gần nhất với số nào?`, options: [String(estRound), String(estRound + 30), String(Math.max(10, estRound - 20))], correct: 0 },
            { question: 'Ước lượng thương của phép chia 364 : 52 là:', options: ['5', '7', '9'], correct: 1 },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: 'Khi chia cho 24, số dư lớn nhất có thể là 23.', v: true },
            { text: 'Thương của 180 : 30 bằng 60.', v: false },
            { text: 'Ước lượng giúp nhẩm nhanh chữ số thương khi chia cho số có hai chữ số.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('longdiv', 'Đặt tính rồi tính (chia cho số có hai chữ số – chia hết & chia có dư):', {
          items: [
            { dividend: String(d1 * q1), divisor: String(d1) },
            { dividend: String(d2 * q2 + rem2), divisor: String(d2) },
            { dividend: String(d3 * q3), divisor: String(d3) },
          ],
        }),
        mk('fill', 'Tính nhẩm chia hai số có tận cùng là chữ số 0:', {
          items: [
            eq('480 : 12', 40),
            eq('750 : 25', 30),
            eq('1 200 : 40', 30),
            eq('3 600 : 18', 200),
          ],
        }),
        word1Step(
          'Giải bài toán cơ bản về phép chia cho số có hai chữ số:',
          `Một kho có ${fmtVN(d1 * q1)} quyển vở xếp đều vào các thùng, mỗi thùng đựng ${d1} quyển vở. Hỏi xếp được tất cả bao nhiêu thùng vở?`,
          [`Tổng số vở: ${fmtVN(d1 * q1)} quyển`, `Mỗi thùng: ${d1} quyển`, 'Số thùng: ? thùng'],
          'Số thùng vở xếp được tất cả là:',
          `${d1 * q1} : ${d1} = ${q1} (thùng)`,
          `Đáp số: ${q1} thùng vở.`,
        ),
      ]
    }

    // lt
    return [
      mk('expr', 'Tính giá trị biểu thức có phép chia cho số có hai chữ số:', {
        items: [
          { label: 'a)', expr: `${d1 * q1} : ${d1} + 245` },
          { label: 'b)', expr: `(1 500 − 300) : 24` },
          { label: 'c)', expr: `2 400 : 16 − 75` },
          { label: 'd)', expr: `48 × 25 : 12` },
        ],
      }),
      mk('chain', 'Hoàn thành chuỗi phép tính nhân – chia 2 chữ số:', {
        chainStyle: 'train',
        start: String(d1 * 20),
        steps: [{ op: `: ${d1}` }, { op: '× 15' }, { op: ': 10' }],
      }),
      mk('g4_crossword', 'Trò chơi giải ô chữ — Tìm tên danh nhân Toán học Việt Nam:', {
        items: [
          { letter: 'L', expr: '240 : 12', ans: '20' },
          { letter: 'Ư', expr: '450 : 15', ans: '30' },
          { letter: 'Ơ', expr: '720 : 18', ans: '40' },
          { letter: 'N', expr: '960 : 16', ans: '60' },
          { letter: 'G', expr: '840 : 12', ans: '70' },
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Ước lượng thực tế):', {
        question: 'Mỗi quyển truyện giá 19 000 đồng. Bạn Nam mang 200 000 đồng. Không cần đặt tính chia, hãy ước lượng xem Nam mua được tối đa khoảng bao nhiêu quyển truyện?',
        answer: 'Làm tròn 19 000 ≈ 20 000; 200 000 : 20 000 = 10 quyển (thực tế 10 × 19 000 = 190 000 đồng, dư 10 000 đồng).',
      }),
    ]
  }

  if (kind === 'g4v2_average') {
    const avg3 = rng.int(24, 54)
    const n1 = avg3 - 6, n2 = avg3 + 2, n3 = avg3 + 4
    const avg4 = rng.int(30, 62)
    const m1 = avg4 - 8, m2 = avg4 - 2, m3 = avg4 + 4, m4 = avg4 + 6

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Quy tắc tìm số trung bình cộng của nhiều số:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: `Mẫu: Tìm số trung bình cộng của ba số ${n1}; ${n2}; ${n3}`,
          steps: [
            `Bước 1 (Tính tổng): ${n1} + ${n2} + ${n3} = ${n1 + n2 + n3}.`,
            `Bước 2 (Chia cho số các số hạng): Có 3 số hạng nên lấy tổng chia cho 3: ${n1 + n2 + n3} : 3 = ${avg3}.`,
            `Vậy số trung bình cộng của ${n1}; ${n2}; ${n3} là ${avg3}.`,
          ],
          formula: 'Trung bình cộng = (Tổng các số) : (Số các số hạng)   |   Tổng các số = Trung bình cộng × Số các số hạng',
          blanks: [
            { pre: 'Trung bình cộng của hai số 20 và 40 là:', post: '', ans: '30' },
          ],
        }),
        mk('barchart', 'Quan sát biểu đồ cột mẫu rồi tính trung bình cộng:', {
          chartTitle: 'Số quyển truyện 3 tổ đọc trong tuần',
          unit: 'quyển',
          hideValues: false,
          bars: [
            { label: 'Tổ 1', value: n1 },
            { label: 'Tổ 2', value: n2 },
            { label: 'Tổ 3', value: n3 },
          ],
          questions: [
            { q: 'Tổng số quyển truyện cả 3 tổ đọc được là bao nhiêu?', ans: `${n1 + n2 + n3} quyển` },
            { q: 'Trung bình mỗi tổ đọc được bao nhiêu quyển truyện?', ans: `${avg3} quyển` },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: 'Muốn tìm trung bình cộng của 4 số, ta tính tổng của 4 số đó rồi chia cho 4.', v: true },
            { text: 'Trung bình cộng của 10; 20 và 30 là 30.', v: false },
            { text: 'Biết trung bình cộng của 3 số là 15 thì tổng của 3 số đó là 45.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('fill', 'Tính nhanh số trung bình cộng của các dãy số sau:', {
          items: [
            eq(`(${n1} + ${n2} + ${n3}) : 3`, avg3),
            eq(`(${m1} + ${m2} + ${m3} + ${m4}) : 4`, avg4),
            eq('(18 + 24 + 30) : 3', 24),
            eq('(15 + 25 + 35 + 45) : 4', 30),
          ],
        }),
        word2Step(
          'Giải bài toán tìm số trung bình cộng chuẩn SGK:',
          `Bốn lớp khối 4 tham gia quyên góp sách: Lớp 4A góp ${m1} quyển, lớp 4B góp ${m2} quyển, lớp 4C góp ${m3} quyển, lớp 4D góp ${m4} quyển. Hỏi trung bình mỗi lớp quyên góp được bao nhiêu quyển sách?`,
          [`4A: ${m1}; 4B: ${m2}; 4C: ${m3}; 4D: ${m4} quyển`, 'Trung bình mỗi lớp: ? quyển'],
          'Tổng số quyển sách cả bốn lớp quyên góp được là:',
          `${m1} + ${m2} + ${m3} + ${m4} = ${m1 + m2 + m3 + m4} (quyển)`,
          'Trung bình mỗi lớp quyên góp được số quyển sách là:',
          `${m1 + m2 + m3 + m4} : 4 = ${avg4} (quyển)`,
          `Đáp số: ${avg4} quyển sách.`,
        ),
        mk('statstable', 'Tính trung bình cộng số kg giấy vụn thu gom của 3 ngày:', {
          headers: ['Ngày', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư'],
          rows: [['Giấy vụn (kg)', String(n1), String(n2), String(n3)]],
          questions: [
            { q: 'Trung bình mỗi ngày thu gom được bao nhiêu ki-lô-gam giấy vụn?', ans: `${avg3} kg` },
          ],
        }),
      ]
    }

    // lt
    const tAvg = rng.int(32, 56), firstVal = tAvg - rng.int(4, 10), secVal = tAvg * 2 - firstVal
    const smallCar = rng.pick([20, 25, 30]), bigCar = smallCar + 15
    const fleetTotal = smallCar * 2 + bigCar * 3
    return [
      mk('compare', 'So sánh số trung bình cộng các nhóm số (điền >, <, =):', {
        items: [
          { l: `(${n1} + ${n2} + ${n3}) : 3`, r: String(avg3) },
          { l: '(12 + 18 + 24) : 3', r: '18' },
          { l: '(40 + 60) : 2', r: '(30 + 40 + 50) : 3' },
          { l: '(10 + 20 + 30 + 40) : 4', r: '24' },
        ],
      }),
      word2Step(
        'Bài toán ngược nâng cao — Biết trung bình cộng tìm số còn thiếu:',
        `Trung bình cộng của hai số là ${tAvg}. Biết số thứ nhất là ${firstVal}, hãy tìm số thứ hai.`,
        [`Trung bình cộng 2 số: ${tAvg}`, `Số thứ nhất: ${firstVal}`, 'Số thứ hai: ?'],
        'Tổng của hai số đó là:',
        `${tAvg} × 2 = ${tAvg * 2}`,
        'Số thứ hai là:',
        `${tAvg * 2} − ${firstVal} = ${secVal}`,
        `Đáp số: ${secVal}.`,
      ),
      word3Step(
        'Bài toán vận dụng thực tế (3 bước tính kết hợp trung bình cộng):',
        `Một đoàn xe có 2 xe nhỏ, mỗi xe chở ${smallCar} tạ hàng và 3 xe lớn, mỗi xe chở ${bigCar} tạ hàng. Hỏi trung bình mỗi xe trong đoàn chở được bao nhiêu tạ hàng?`,
        [`2 xe nhỏ: ${smallCar} tạ/xe`, `3 xe lớn: ${bigCar} tạ/xe`, 'Trung bình mỗi xe: ? tạ'],
        'Tổng số tạ hàng 2 xe nhỏ và 3 xe lớn chở được là:',
        `${smallCar} × 2 + ${bigCar} × 3 = ${smallCar * 2} + ${bigCar * 3} = ${fleetTotal} (tạ)`,
        'Tổng số xe trong đoàn là:',
        `2 + 3 = 5 (xe)`,
        'Trung bình mỗi xe chở được số tạ hàng là:',
        `${fleetTotal} : 5 = ${fleetTotal / 5} (tạ)`,
        `Đáp số: ${fleetTotal / 5} tạ hàng.`,
      ),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Trung bình cộng dãy cách đều):', {
        question: `Tìm nhanh số trung bình cộng của 5 số lẻ liên tiếp: ${avg3 - 4}; ${avg3 - 2}; ${avg3}; ${avg3 + 2}; ${avg3 + 4}.`,
        answer: `Là số ở chính giữa dãy: ${avg3}.`,
      }),
    ]
  }

  if (kind === 'g4v2_unitary' || kind === 'g4v2_ch8_rev') {
    const unitPrice = rng.int(12, 26) * 1000
    const q1 = rng.int(4, 7), q2 = rng.int(6, 11)
    const perBox = rng.int(6, 9), bCnt = rng.int(4, 6), targetItems = perBox * rng.int(7, 10)

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Hai dạng bài toán Rút về đơn vị:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: 'Bước 1 luôn tìm giá trị của 1 đơn vị (phép chia)',
          steps: [
            `Dạng 1 (Chia → Nhân): ${q1} hộp bút giá ${fmtVN(q1 * unitPrice)} đ → Giá 1 hộp = ${fmtVN(q1 * unitPrice)} : ${q1} = ${fmtVN(unitPrice)} đ → Giá ${q2} hộp = ${fmtVN(unitPrice)} × ${q2}.`,
            `Dạng 2 (Chia → Chia): ${bCnt} hộp có ${bCnt * perBox} bánh → 1 hộp có ${perBox} bánh → ${targetItems} bánh đóng vào ${targetItems} : ${perBox} = ${targetItems / perBox} hộp.`,
          ],
          formula: 'Bước 1 (Rút về đơn vị): Tìm giá trị 1 phần bằng phép CHIA  |  Bước 2: Dùng NHÂN (Dạng 1) hoặc CHIA (Dạng 2).',
          blanks: [
            { pre: 'Mua 5 quyển vở hết 45 000 đồng. Vậy 1 quyển vở giá:', post: 'đồng', ans: '9 000' },
          ],
        }),
        mk('word', 'Thực hành có gợi ý mờ — Giải bài toán rút về đơn vị (Dạng 1):', {
          steps: 2,
          lines: 6,
          displayMode: 'hint',
          text: `Có 4 thùng chứa đều 48 lít dầu. Hỏi 7 thùng như thế chứa bao nhiêu lít dầu?`,
          sum: ['4 thùng: 48 lít dầu', '7 thùng: ? lít dầu'],
          solutionStatement: 'Số lít dầu trong 1 thùng là:',
          calculation: '48 : 4 = 12 (l)',
          solutionStatement2: 'Số lít dầu trong 7 thùng là:',
          calculation2: '12 × 7 = 84 (l)',
          finalAnswer: 'Đáp số: 84 l dầu.',
        }),
        shuffleMcq(
          rng,
          'Nhận diện dạng bài rút về đơn vị:',
          'Có 36 quả cam xếp đều vào 4 túi. Hỏi 63 quả cam xếp đều vào mấy túi như thế? Bước 2 ta thực hiện phép tính nào?',
          'Phép chia: 63 : (36 : 4) = 7 túi',
          ['Phép nhân: 63 × 9', 'Phép cộng: 63 + 9', 'Phép trừ: 63 − 36'],
        ),
      ]
    }

    if (goal === 'hd') {
      return [
        word2Step(
          'Giải bài toán rút về đơn vị (Dạng 1: Chia → Nhân):',
          `Mua ${q1} hộp bút màu cùng loại phải trả ${fmtVN(q1 * unitPrice)} đồng. Hỏi mua ${q2} hộp bút màu như thế phải trả bao nhiêu tiền?`,
          [`${q1} hộp: ${fmtVN(q1 * unitPrice)} đồng`, `${q2} hộp: ? đồng`],
          'Giá tiền của 1 hộp bút màu là:',
          `${fmtVN(q1 * unitPrice)} : ${q1} = ${fmtVN(unitPrice)} (đồng)`,
          `Mua ${q2} hộp bút màu phải trả số tiền là:`,
          `${fmtVN(unitPrice)} × ${q2} = ${fmtVN(unitPrice * q2)} (đồng)`,
          `Đáp số: ${fmtVN(unitPrice * q2)} đồng.`,
        ),
        word2Step(
          'Giải bài toán rút về đơn vị (Dạng 2: Chia → Chia):',
          `Có ${bCnt * perBox} chiếc bánh xếp đều vào ${bCnt} hộp. Hỏi có ${targetItems} chiếc bánh cùng loại thì xếp được vào bao nhiêu hộp như thế?`,
          [`${bCnt * perBox} bánh: ${bCnt} hộp`, `${targetItems} bánh: ? hộp`],
          'Số chiếc bánh trong mỗi hộp là:',
          `${bCnt * perBox} : ${bCnt} = ${perBox} (chiếc)`,
          `Số hộp cần để xếp hết ${targetItems} chiếc bánh là:`,
          `${targetItems} : ${perBox} = ${targetItems / perBox} (hộp)`,
          `Đáp số: ${targetItems / perBox} hộp bánh.`,
        ),
        mk('vertical', 'Đặt tính rồi tính (Củng cố phép nhân 2 chữ số):', {
          items: [
            { a: String(rng.int(215, 580)), b: String(rng.int(14, 36)), op: '×' },
            { a: String(rng.int(1204, 2450)), b: String(rng.int(21, 35)), op: '×' },
          ],
        }),
      ]
    }

    // lt
    const dailyM = rng.pick([25, 30, 35, 40]), dA = 5, dB = 8
    const cFactor = rng.int(24, 68)
    return [
      mk('convenient', 'Tính bằng cách thuận tiện (Tổng hợp Chủ đề 8):', {
        items: [
          { label: 'a)', expr: `25 × ${cFactor} × 4`, step1: `(25 × 4) × ${cFactor}`, step2: `100 × ${cFactor}`, step3: fmtVN(100 * cFactor) },
          { label: 'b)', expr: `${cFactor + 9} × 68 + ${cFactor + 9} × 32`, step1: `${cFactor + 9} × (68 + 32)`, step2: `${cFactor + 9} × 100`, step3: fmtVN((cFactor + 9) * 100) },
        ],
      }),
      word3Step(
        'Bài toán thực tế nâng cao (Rút về đơn vị 3 bước tính):',
        `Một đội công nhân trong ${dA} ngày sửa được ${dailyM * dA} m đường. Hỏi trong ${dB} ngày đội đó sửa được nhiều hơn trong ${dA} ngày bao nhiêu mét đường (biết năng suất mỗi ngày như nhau)?`,
        [`${dA} ngày: ${dailyM * dA} m đường`, `${dB} ngày hơn ${dA} ngày: ? m`],
        'Số mét đường đội công nhân sửa được trong 1 ngày là:',
        `${dailyM * dA} : ${dA} = ${dailyM} (m)`,
        `Số mét đường đội công nhân sửa được trong ${dB} ngày là:`,
        `${dailyM} × ${dB} = ${dailyM * dB} (m)`,
        `Trong ${dB} ngày đội sửa được nhiều hơn trong ${dA} ngày số mét đường là:`,
        `${dailyM * dB} − ${dailyM * dA} = ${dailyM * (dB - dA)} (m)`,
        `Đáp số: ${dailyM * (dB - dA)} m đường.`,
      ),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tư duy rút về đơn vị):', {
        question: `An mua ${q1} quyển vở hết ${fmtVN(q1 * 9000)} đồng. Bình có ${fmtVN(q1 * 18000)} đồng. Không cần tính giá 1 quyển, em hãy giải thích nhanh xem Bình mua được mấy quyển vở?`,
        answer: `${fmtVN(q1 * 18000)} đồng gấp đôi ${fmtVN(q1 * 9000)} đồng, nên Bình mua được ${q1} × 2 = ${q1 * 2} quyển vở.`,
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 9: THỐNG KÊ VÀ XÁC SUẤT (BÀI 49–52)
  // =========================================================================
  if (['g4v2_data_seq', 'g4v2_bar_chart', 'g4v2_event_freq', 'g4v2_ch9_rev'].includes(kind)) {
    const v1 = rng.int(4, 8) * 5
    const v2 = rng.int(5, 9) * 5
    const v3 = rng.int(3, 7) * 5
    const v4 = rng.int(6, 10) * 5
    const sum = v1 + v2 + v3 + v4
    const vals = [v1, v2, v3, v4]
    const names = ['Tổ 1', 'Tổ 2', 'Tổ 3', 'Tổ 4']
    const maxV = Math.max(...vals), minV = Math.min(...vals)
    const maxName = names[vals.indexOf(maxV)], minName = names[vals.indexOf(minV)]
    const c1 = rng.int(6, 12), c2 = rng.int(4, 10), c3 = rng.int(2, 7)

    if (goal === 'kp') {
      return [
        mk('discovery', 'Khám phá · Đọc dãy số liệu, Biểu đồ cột và Kiểm đếm sự kiện:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: kind === 'g4v2_event_freq' ? 'Kiểm đếm số lần lặp lại của một sự kiện' : 'Cách đọc dãy số liệu thống kê & biểu đồ cột',
          steps: [
            'Dãy số liệu thống kê ghi lại các giá trị đo được theo thứ tự (có thể sắp xếp từ bé đến lớn hoặc ngược lại).',
            'Trên biểu đồ cột: trục ngang ghi tên các đối tượng, trục dọc ghi số liệu; cột càng cao thì số liệu càng lớn.',
            'Khi lặp lại một thí nghiệm nhiều lần (tung đồng xu, quay vòng quay), bảng kiểm đếm cho biết số lần xuất hiện của mỗi sự kiện.',
          ],
          formula: 'Mỗi bó gạch chéo kiểm đếm (||||/) tương ứng với đúng 5 lần xuất hiện.',
          blanks: [
            { pre: `Trong dãy số liệu ${vals.join('; ')}, số lớn nhất là:`, post: '', ans: String(maxV) },
          ],
        }),
        kind === 'g4v2_event_freq'
          ? mk('tallyprob', 'Quan sát vòng quay và bảng kiểm đếm mẫu:', {
              showSpinner: true,
              sectors: ['Đỏ', 'Xanh', 'Vàng', 'Đỏ', 'Xanh', 'Đỏ'],
              rows: [
                { label: 'Kim chỉ vào phần màu Đỏ', count: c1 },
                { label: 'Kim chỉ vào phần màu Xanh', count: c2 },
                { label: 'Kim chỉ vào phần màu Vàng', count: c3 },
              ],
            })
          : mk('barchart', 'Quan sát biểu đồ cột mẫu rồi đọc trực tiếp số liệu:', {
              chartTitle: 'Số cây xanh các tổ lớp 4A trồng được',
              unit: 'cây',
              hideValues: false,
              bars: names.map((label, i) => ({ label, value: vals[i] })),
              questions: [
                { q: 'Tổ nào trồng được nhiều cây xanh nhất?', ans: `${maxName} (${maxV} cây)` },
                { q: 'Tổ nào trồng được ít cây xanh nhất?', ans: `${minName} (${minV} cây)` },
              ],
            }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: `Dãy số liệu ${vals.join('; ')} gồm có 4 số liệu.`, v: true },
            { text: 'Khi tung một đồng xu, chỉ có thể xuất hiện mặt sấp hoặc mặt ngửa.', v: true },
            { text: 'Trên biểu đồ cột, hai cột cao bằng nhau biểu diễn hai số liệu khác nhau.', v: false },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('barchart', 'Phân tích biểu đồ cột và thực hiện phép tính thống kê:', {
          chartTitle: 'Số quyển sách các tổ lớp 4B quyên góp',
          unit: 'quyển',
          hideValues: false,
          bars: names.map((label, i) => ({ label, value: vals[i] })),
          questions: [
            { q: 'Cả bốn tổ quyên góp được tất cả bao nhiêu quyển sách?', ans: `${sum} quyển` },
            { q: 'Tổ nhiều nhất góp nhiều hơn tổ ít nhất bao nhiêu quyển?', ans: `${maxV - minV} quyển` },
            { q: 'Trung bình mỗi tổ quyên góp được bao nhiêu quyển sách?', ans: `${sum % 4 === 0 ? sum / 4 : (sum / 4).toFixed(1)} quyển` },
          ],
        }),
        mk('tallyprob', 'Hoàn thành bảng kiểm đếm số lần xuất hiện khi quay vòng quay:', {
          showSpinner: true,
          sectors: ['Đỏ', 'Xanh', 'Vàng', 'Đỏ', 'Xanh', 'Đỏ'],
          rows: [
            { label: 'Màu Đỏ', count: c1 },
            { label: 'Màu Xanh', count: c2 },
            { label: 'Màu Vàng', count: c3 },
          ],
        }),
        mk('statstable', 'Xử lí dãy số liệu thống kê (chiều cao 4 bạn tổ 1, đơn vị: cm):', {
          headers: ['Bạn', 'An', 'Bình', 'Chi', 'Dũng'],
          rows: [['Chiều cao (cm)', '132', '138', '134', '140']],
          questions: [
            { q: 'Viết tên các bạn theo thứ tự chiều cao từ thấp đến cao:', ans: 'An, Chi, Bình, Dũng' },
            { q: 'Tính chiều cao trung bình của bốn bạn:', ans: '(132 + 138 + 134 + 140) : 4 = 136 cm' },
          ],
        }),
      ]
    }

    // lt
    return [
      mk('barchart', 'Thử thách đọc biểu đồ cột (ẩn số trên đỉnh cột — tự đối chiếu trục tung):', {
        chartTitle: 'Số ki-lô-gam giấy vụn các lớp khối 4 thu gom',
        unit: 'kg',
        hideValues: true,
        bars: [
          { label: 'Lớp 4A', value: 30 },
          { label: 'Lớp 4B', value: 45 },
          { label: 'Lớp 4C', value: 25 },
          { label: 'Lớp 4D', value: 40 },
        ],
        questions: [
          { q: 'Cả khối 4 thu gom được tổng cộng bao nhiêu ki-lô-gam giấy vụn?', ans: '140 kg' },
          { q: 'Trung bình mỗi lớp thu gom được bao nhiêu ki-lô-gam?', ans: '35 kg' },
          { q: 'Những lớp nào thu gom vượt mức trung bình của cả khối?', ans: 'Lớp 4B (45 kg) và Lớp 4D (40 kg)' },
        ],
      }),
      shuffleMcq(
        rng,
        'Vận dụng xác suất thực nghiệm:',
        `Mai tung một con xúc xắc 20 lần: mặt 6 chấm xuất hiện 5 lần, mặt 1 chấm xuất hiện 3 lần, các mặt còn lại xuất hiện 12 lần. Khẳng định nào đúng?`,
        'Số lần xuất hiện mặt 6 chấm nhiều hơn mặt 1 chấm là 2 lần.',
        ['Chắc chắn lần thứ 21 sẽ ra mặt 6 chấm.', 'Không thể xuất hiện mặt 1 chấm.', 'Tổng số lần tung là 18 lần.'],
      ),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Phân tích xác suất hộp bóng):', {
        question: 'Trong hộp kín có 4 quả bóng đỏ, 2 quả bóng xanh và 1 quả bóng vàng. Nhắm mắt lấy ra 1 quả bóng rồi trả lại vào hộp, lặp lại 30 lần. Theo em, màu bóng nào có khả năng xuất hiện nhiều lần nhất? Nêu tất cả các sự kiện có thể xảy ra.',
        answer: 'Các sự kiện có thể xảy ra: lấy được bóng đỏ, bóng xanh hoặc bóng vàng. Bóng màu đỏ có khả năng xuất hiện nhiều nhất.',
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 10: PHÂN SỐ (BÀI 53–59)
  // =========================================================================
  if (kind === 'g4v2_frac_intro' || kind === 'g4v2_frac_div') {
    const isDiv = kind === 'g4v2_frac_div'
    const pairs = [
      { shape: 'strip', num: rng.int(2, 4), den: 5 },
      { shape: 'circle', num: rng.int(3, 5), den: 8 },
      { shape: 'strip', num: rng.int(2, 5), den: 6 },
    ]
    const nA = rng.int(3, 8), dA = rng.int(5, 11)

    if (goal === 'kp') {
      return [
        mk('discovery', isDiv ? 'Khám phá · Phân số và phép chia số tự nhiên:' : 'Khám phá · Khái niệm phân số (Tử số và Mẫu số):', {
          badge: 'KHÁM PHÁ',
          exampleTitle: isDiv ? `Thương của phép chia số tự nhiên có thể viết thành phân số` : 'Chia đều hình thành các phần bằng nhau và tô màu',
          steps: isDiv
            ? [
                `Thương của phép chia số tự nhiên cho số tự nhiên (khác 0) viết thành phân số: tử số là số bị chia, mẫu số là số chia.`,
                `Ví dụ: ${nA} : ${dA} = ${nA}/${dA}. Mọi số tự nhiên đều viết được thành phân số có mẫu số là 1 (ví dụ: 7 = 7/1).`,
                'Nếu tử số < mẫu số thì phân số < 1; tử số = mẫu số thì phân số = 1; tử số > mẫu số thì phân số > 1.',
              ]
            : [
                'Chia băng giấy thành 5 phần bằng nhau, tô màu 3 phần → ta có phân số 3/5 (đọc là: ba phần năm).',
                'Số viết trên gạch ngang là TỬ SỐ (số phần đã lấy); số viết dưới gạch ngang là MẪU SỐ (tổng số phần bằng nhau, luôn khác 0).',
              ],
          formula: isDiv ? 'a : b = a/b  (b ≠ 0)   |   a = a/1' : 'Phân số gồm Tử số (trên) và Mẫu số (dưới, khác 0)',
          blanks: [
            isDiv
              ? { pre: `Viết thương ${nA} : ${dA} dưới dạng phân số:`, post: '', ans: `${nA}/${dA}` }
              : { pre: 'Phân số 5/8 có tử số là 5 và mẫu số là:', post: '', ans: '8' },
          ],
        }),
        mk('vizrow', 'Quan sát hình chia phần đều nhau rồi viết phân số chỉ phần đã tô màu:', {
          items: pairs.map((p) => ({ vizType: 'fracModel4', h: 112, params: { ...p, showAnswer: true } })),
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: 'Mẫu số của một phân số luôn là số tự nhiên khác 0.', v: true },
            { text: 'Thương của phép chia 4 : 9 viết dưới dạng phân số là 9/4.', v: false },
            { text: 'Mọi số tự nhiên đều có thể viết thành phân số có mẫu số bằng 1.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      const wNum = rng.int(4, 9), cN1 = rng.int(2, 4), cN2 = rng.int(2, 4)
      const cakes = rng.pick([3, 5, 7]), kids = rng.pick([4, 6, 8])
      return [
        mk('fill', 'Viết thương của mỗi phép chia dưới dạng phân số (và ngược lại):', {
          items: [
            eq2(`${nA} : ${dA} =`, '', `${nA}/${dA}`),
            eq2('11 : 6 =', '', '11/6'),
            eq2(`${wNum} =`, '(mẫu số là 1)', `${wNum}/1`),
            eq2(`${wNum * 4} : 4 = ${wNum * 4}/4 =`, '', String(wNum)),
          ],
        }),
        mk('fracops', 'So sánh các phân số với 1 hoặc cùng mẫu số:', {
          mode: 'compare',
          items: [
            { label: 'a)', n1: cN1, d1: 5, n2: cN2, d2: 5 },
            { label: 'b)', n1: 7, d1: 8, n2: 1, d2: 1 },
            { label: 'c)', n1: 6, d1: 6, n2: 1, d2: 1 },
            { label: 'd)', n1: 9, d1: 7, n2: 1, d2: 1 },
          ],
        }),
        word1Step(
          'Giải bài toán gắn với phép chia và phân số:',
          `Có ${cakes} cái bánh pizza như nhau chia đều cho ${kids} bạn nhỏ. Hỏi mỗi bạn nhận được mấy phần của cái bánh pizza?`,
          [`${cakes} cái bánh chia đều cho ${kids} bạn`, 'Mỗi bạn: ? cái bánh'],
          'Mỗi bạn nhỏ nhận được số phần cái bánh là:',
          `${cakes} : ${kids} = ${fmtFrac(cakes, kids)} (cái bánh)`,
          `Đáp số: ${fmtFrac(cakes, kids)} cái bánh pizza.`,
        ),
      ]
    }

    // lt
    return [
      mk('g4_balance', 'So sánh phân số với 1 trên cân thăng bằng (điền >, <, =):', {
        items: [
          { kind: 'frac', n1: 5, d1: 7, n2: 1, d2: 1 },
          { kind: 'frac', n1: 9, d1: 8, n2: 1, d2: 1 },
          { kind: 'frac', n1: 12, d1: 12, n2: 1, d2: 1 },
          { kind: 'frac', n1: 15, d1: 5, n2: 3, d2: 1 },
        ],
      }),
      makeMatch(rng, 'Nối phép chia hoặc cách đọc với phân số tương ứng:', [
        ['7 : 9', '7/9'],
        ['Năm phần mười hai', '5/12'],
        ['18 : 6', '3'],
        ['Mười một phần bảy', '11/7'],
      ]),
      mk('g4_maze4', 'Mê cung Phân số bé hơn 1 — Tô đường đi qua các ô có PHÂN SỐ < 1:', {
        cols: 4,
        cells: [
          { n: 2, d: 5, ok: true }, { n: 3, d: 4, ok: true }, { n: 7, d: 5, ok: false }, { n: 6, d: 6, ok: false },
          { n: 9, d: 8, ok: false }, { n: 5, d: 9, ok: true }, { n: 4, d: 7, ok: true }, { n: 8, d: 3, ok: false },
          { n: 5, d: 5, ok: false }, { n: 11, d: 9, ok: false }, { n: 1, d: 6, ok: true }, { n: 7, d: 8, ok: true },
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Viết phân số từ hai số tự nhiên):', {
        question: 'Từ hai số 5 và 9, hãy viết hai phân số: một phân số bé hơn 1 và một phân số lớn hơn 1.',
        answer: 'Phân số bé hơn 1 là 5/9; phân số lớn hơn 1 là 9/5.',
      }),
    ]
  }

  if (kind === 'g4v2_frac_prop' || kind === 'g4v2_frac_reduce') {
    const isReduce = kind === 'g4v2_frac_reduce'
    const f1 = rng.pick([2, 3, 4, 5, 6]), f2 = rng.pick([3, 4, 5, 7])

    if (goal === 'kp') {
      return [
        mk('discovery', isReduce ? 'Khám phá · Quy tắc rút gọn phân số về phân số tối giản:' : 'Khám phá · Tính chất cơ bản của phân số:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: isReduce ? 'Chia cả tử số và mẫu số cho cùng một số tự nhiên > 1' : 'Phân số bằng nhau trên băng giấy trực quan',
          steps: isReduce
            ? [
                'Xét xem tử số và mẫu số cùng chia hết cho số tự nhiên nào lớn hơn 1.',
                'Chia tử số và mẫu số cho số đó. Làm như vậy cho đến khi nhận được phân số tối giản (tử và mẫu không cùng chia hết cho số nào > 1).',
                `Ví dụ: ${2 * f1}/${3 * f1} = (${2 * f1} : ${f1})/(${3 * f1} : ${f1}) = 2/3.`,
              ]
            : [
                'Nếu nhân cả tử số và mẫu số của một phân số với cùng một số tự nhiên khác 0 thì được một phân số bằng phân số đã cho.',
                'Nếu chia hết cả tử số và mẫu số cho cùng một số tự nhiên khác 0 thì cũng được một phân số bằng phân số đã cho.',
              ],
          formula: 'a/b = (a × k)/(b × k)   |   a/b = (a : k)/(b : k)   (k ≠ 0)',
          blanks: [
            { pre: `Rút gọn phân số ${3 * f2}/${4 * f2} về phân số tối giản được:`, post: '', ans: '3/4' },
          ],
        }),
        mk('vizrow', 'Quan sát hai băng giấy bằng nhau để nhận biết phân số bằng nhau:', {
          items: [
            { vizType: 'fracModel4', h: 112, params: { shape: 'strip', num: 4, den: 6, showAnswer: true } },
            { vizType: 'fracModel4', h: 112, params: { shape: 'strip', num: 2, den: 3, showAnswer: true } },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: 'Phân số 3/5 là phân số tối giản.', v: true },
            { text: 'Phân số 6/9 là phân số tối giản.', v: false },
            { text: 'Hai phân số 2/3 và 8/12 bằng nhau.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      const wheelPair = rng.pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 7]])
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
        mk('fill', isReduce ? 'Viết nhanh kết quả rút gọn về phân số tối giản:' : 'Viết phân số bằng phân số đã cho:', {
          items: isReduce
            ? [
                eq2(`${6 * f1}/${8 * f1} =`, '', '3/4'),
                eq2(`${5 * f2}/${10 * f2} =`, '', '1/2'),
                eq2('12/18 =', '', '2/3'),
                eq2('15/25 =', '', '3/5'),
              ]
            : [
                eq2(`2/5 = ?/${5 * f1} → ? =`, '', String(2 * f1)),
                eq2(`3/4 = ${3 * f2}/? → ? =`, '', String(4 * f2)),
                eq2('1/3 = ?/12 → ? =', '', '4'),
                eq2('4/9 = 12/? → ? =', '', '27'),
              ],
        }),
        mk('g4_fracwheel', 'Hoàn thành Bánh xe Phân số bằng nhau:', {
          baseN: wheelPair[0],
          baseD: wheelPair[1],
          spokes: [
            { k: 2, hide: 'n' }, { k: 3, hide: 'd' }, { k: 4, hide: 'n' },
            { k: 5, hide: 'd' }, { k: 6, hide: 'n' }, { k: 8, hide: 'd' },
          ],
        }),
      ]
    }

    // lt
    return [
      mk('g4_maze4', 'Mê cung Phân số tối giản — Tô đường đi qua các ô chứa PHÂN SỐ TỐI GIẢN:', {
        cols: 4,
        cells: [
          { n: 2, d: 3, ok: true }, { n: 5, d: 7, ok: true }, { n: 4, d: 8, ok: false }, { n: 6, d: 9, ok: false },
          { n: 10, d: 15, ok: false }, { n: 4, d: 9, ok: true }, { n: 7, d: 10, ok: true }, { n: 12, d: 18, ok: false },
          { n: 9, d: 12, ok: false }, { n: 14, d: 21, ok: false }, { n: 8, d: 15, ok: true }, { n: 11, d: 13, ok: true },
        ],
      }),
      makeMatch(rng, 'Nối mỗi phân số với phân số tối giản bằng nó:', [
        ['12/18', '2/3'],
        ['15/20', '3/4'],
        ['14/35', '2/5'],
        ['25/30', '5/6'],
      ]),
      mk('fill', 'Tìm số thích hợp thay cho dấu ? để hai phân số bằng nhau:', {
        items: [
          eq2('3/5 = ?/25 → ? =', '', '15'),
          eq2('18/24 = 3/? → ? =', '', '4'),
          eq2('?/16 = 5/8 → ? =', '', '10'),
          eq2('28/35 = ?/5 → ? =', '', '4'),
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tính nhanh thương tích bằng rút gọn):', {
        question: 'Tính nhanh giá trị phân số: (3 × 5 × 7) / (5 × 7 × 9) bằng cách chia nhẩm thừa số giống nhau ở tử và mẫu.',
        answer: 'Cùng chia cho 5 và 7 còn 3/9 = 1/3.',
      }),
    ]
  }

  if (kind === 'g4v2_frac_common' || kind === 'g4v2_frac_cmp' || kind === 'g4v2_ch10_rev') {
    const isCmp = kind === 'g4v2_frac_cmp'

    if (goal === 'kp') {
      const qMul = rng.pick([2, 3, 4])
      const mNum1 = rng.pick([2, 3]), mNum2 = rng.pick([5, 7])
      return [
        mk('discovery', isCmp ? 'Khám phá · 3 cách so sánh hai phân số:' : 'Khám phá · Quy đồng mẫu số các phân số:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: isCmp ? 'So sánh cùng mẫu, khác mẫu và cùng tử số' : 'Chọn mẫu số chung khi một mẫu chia hết cho mẫu kia',
          steps: isCmp
            ? [
                'Cùng mẫu số: Phân số nào có tử số lớn hơn thì lớn hơn (ví dụ: 5/8 > 3/8).',
                'Khác mẫu số: Quy đồng mẫu số rồi so sánh hai tử số mới (ví dụ: 3/4 = 6/8 > 5/8).',
                'Mẹo nâng cao: So sánh qua trung gian 1 (nếu một phân số < 1 và phân số kia > 1) hoặc cùng tử số (mẫu bé hơn thì phân số lớn hơn).',
              ]
            : [
                `Ví dụ quy đồng 2/3 và 5/${3 * qMul}: Nhận thấy ${3 * qMul} chia hết cho 3 (${3 * qMul} : 3 = ${qMul}) → Chọn mẫu số chung là ${3 * qMul}.`,
                `Quy đồng 2/3 = (2 × ${qMul})/(3 × ${qMul}) = ${2 * qMul}/${3 * qMul}; giữ nguyên phân số 5/${3 * qMul}.`,
              ],
          formula: 'Chọn mẫu số chung (MSC) → Tìm thừa số phụ → Nhân cả tử và mẫu với thừa số phụ.',
          blanks: [
            { pre: `Quy đồng 3/4 với mẫu số chung ${4 * qMul} ta được phân số:`, post: '', ans: `${3 * qMul}/${4 * qMul}` },
          ],
        }),
        mk('vizrow', 'Quan sát hai mô hình phân số rồi so sánh phần tô màu:', {
          items: [
            { vizType: 'fracModel4', h: 112, params: { shape: 'strip', num: mNum1, den: 4, showAnswer: true } },
            { vizType: 'fracModel4', h: 112, params: { shape: 'strip', num: mNum2, den: 8, showAnswer: true } },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: 'Trong hai phân số cùng mẫu số, phân số nào có tử số lớn hơn thì lớn hơn.', v: true },
            { text: 'Vì 5 > 3 nên 2/5 > 2/3.', v: false },
            { text: `Mẫu số chung nhỏ nhất của 3/4 và 5/${4 * qMul} là ${4 * qMul}.`, v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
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
        word1Step(
          'Giải bài toán vận dụng so sánh phân số:',
          'An ăn hết 3/4 cái bánh, Bình ăn hết 5/8 cái bánh cùng loại. Hỏi bạn nào ăn được nhiều bánh hơn?',
          ['An: 3/4 cái bánh', 'Bình: 5/8 cái bánh', 'Ai ăn nhiều hơn?'],
          'Quy đồng mẫu số: 3/4 = 6/8. So sánh hai phân số cùng mẫu:',
          '6/8 > 5/8 nên 3/4 > 5/8',
          'Đáp số: Bạn An ăn nhiều bánh hơn bạn Bình.',
        ),
      ]
    }

    // lt
    return [
      mk('g4_balance', 'So sánh nhanh phân số nâng cao (cùng tử số / trung gian 1 / quy đồng):', {
        items: [
          { kind: 'frac', n1: 5, d1: 7, n2: 5, d2: 9 },
          { kind: 'frac', n1: 7, d1: 8, n2: 9, d2: 8 },
          { kind: 'frac', n1: 4, d1: 5, n2: 7, d2: 6 },
          { kind: 'frac', n1: 6, d1: 9, n2: 10, d2: 15 },
        ],
      }),
      shuffleMcq(
        rng,
        'Sắp xếp dãy phân số theo thứ tự:',
        'Sắp xếp các phân số 1/2; 5/8; 3/4; 1/4 theo thứ tự từ bé đến lớn:',
        '1/4; 1/2; 5/8; 3/4',
        ['1/2; 1/4; 3/4; 5/8', '3/4; 5/8; 1/2; 1/4', '1/4; 5/8; 1/2; 3/4'],
      ),
      mk('g4_fracwheel', 'Tìm các phân số bằng phân số 3/5 (Bánh xe phân số):', {
        baseN: 3,
        baseD: 5,
        spokes: [
          { k: 2, hide: 'n' }, { k: 3, hide: 'd' }, { k: 4, hide: 'n' },
          { k: 5, hide: 'd' }, { k: 6, hide: 'n' }, { k: 7, hide: 'd' },
        ],
      }),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tìm phân số ở giữa):', {
        question: 'Hãy viết một phân số lớn hơn 1/3 và bé hơn 2/3 có mẫu số là 6.',
        answer: 'Quy đồng: 1/3 = 2/6 và 2/3 = 4/6. Phân số ở giữa là 3/6 (= 1/2).',
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 11: PHÉP CỘNG, PHÉP TRỪ PHÂN SỐ (BÀI 60–62)
  // =========================================================================
  if (kind === 'g4v2_frac_add' || kind === 'g4v2_frac_sub' || kind === 'g4v2_ch11_rev') {
    const isSub = kind === 'g4v2_frac_sub'
    const isRev = kind === 'g4v2_ch11_rev'

    if (goal === 'kp') {
      const stripA = rng.pick([2, 3, 4]), stripB = rng.pick([1, 2, 3])
      return [
        mk('discovery', isSub ? 'Khám phá · Quy tắc trừ hai phân số (cùng mẫu & khác mẫu):' : 'Khám phá · Quy tắc cộng hai phân số (cùng mẫu & khác mẫu):', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: isSub ? 'Trừ hai phân số bằng cách giữ nguyên mẫu chung' : 'Cộng hai phân số cùng mẫu và khác mẫu số',
          steps: isSub
            ? [
                'Cùng mẫu số: Trừ tử số thứ nhất cho tử số thứ hai và giữ nguyên mẫu số. Ví dụ: 7/9 − 2/9 = 5/9.',
                'Khác mẫu số: Quy đồng mẫu số hai phân số rồi trừ hai phân số đó. Ví dụ: 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2.',
                'Luôn rút gọn kết quả cuối cùng về phân số tối giản!',
              ]
            : [
                `Cùng mẫu số: Cộng hai tử số với nhau và giữ nguyên mẫu số. Ví dụ: ${stripA}/8 + ${stripB}/8 = ${stripA + stripB}/8.`,
                'Khác mẫu số: Quy đồng mẫu số hai phân số rồi cộng hai phân số đó. Ví dụ: 1/4 + 3/8 = 2/8 + 3/8 = 5/8.',
                'Luôn rút gọn kết quả cuối cùng về phân số tối giản!',
              ],
          formula: isSub ? 'a/m − b/m = (a − b)/m' : 'a/m + b/m = (a + b)/m',
          blanks: [
            isSub
              ? { pre: 'Tính nhanh theo mẫu: 7/8 − 3/8 = 4/8 =', post: '(tối giản)', ans: '1/2' }
              : { pre: `Tính nhanh theo mẫu: ${stripA}/8 + ${stripB}/8 =`, post: '(rút gọn tối giản)', ans: fmtFrac(stripA + stripB, 8) },
          ],
        }),
        mk('vizrow', 'Quan sát băng giấy phân số trực quan để minh họa phép tính:', {
          items: [
            { vizType: 'fracModel4', h: 108, params: { shape: 'strip', num: stripA, den: 8, showAnswer: true } },
            { vizType: 'fracModel4', h: 108, params: { shape: 'strip', num: stripB, den: 8, showAnswer: true } },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: '2/7 + 3/7 = 5/14.', v: false },
            { text: '5/6 − 1/6 = 4/6 = 2/3.', v: true },
            { text: 'Muốn cộng hai phân số khác mẫu số, ta quy đồng mẫu số rồi cộng.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
      const items = isSub
        ? [
            { label: 'a)', n1: 7, d1: 9, op: '−', n2: rng.int(2, 5), d2: 9 },
            { label: 'b)', n1: 5, d1: 6, op: '−', n2: 1, d2: 3 },
            { label: 'c)', n1: 7, d1: 8, op: '−', n2: 1, d2: 4 },
            { label: 'd)', n1: 9, d1: 10, op: '−', n2: 2, d2: 5 },
          ]
        : isRev
          ? [
              { label: 'a)', n1: rng.int(1, 3), d1: 5, op: '+', n2: rng.int(1, 3), d2: 10 },
              { label: 'b)', n1: 5, d1: 6, op: '−', n2: 1, d2: 2 },
              { label: 'c)', n1: rng.int(1, 2), d1: 3, op: '+', n2: rng.int(1, 4), d2: 6 },
              { label: 'd)', n1: 7, d1: 8, op: '−', n2: 3, d2: 4 },
            ]
          : [
              { label: 'a)', n1: rng.int(1, 3), d1: 7, op: '+', n2: rng.int(2, 4), d2: 7 },
              { label: 'b)', n1: rng.int(1, 3), d1: 4, op: '+', n2: rng.int(1, 3), d2: 8 },
              { label: 'c)', n1: rng.int(2, 4), d1: 5, op: '+', n2: rng.int(1, 3), d2: 10 },
              { label: 'd)', n1: rng.int(1, 2), d1: 3, op: '+', n2: rng.int(1, 5), d2: 6 },
            ]
      const pN1 = rng.pick([1, 2]), pN2 = rng.pick([1, 3])
      const sumN = pN1 * 2 + pN2
      const remN = 8 - sumN
      const mDen = rng.pick([5, 7, 9])
      return [
        mk('fracops', `Tính rồi rút gọn kết quả về phân số tối giản:`, {
          mode: 'arith',
          items,
        }),
        mk('fill', isSub ? 'Tính nhẩm nhanh (trừ phân số với 1 hoặc cùng mẫu):' : 'Tính nhẩm nhanh (cộng phân số cùng mẫu & với số tự nhiên):', {
          items: isSub
            ? [
                eq2(`1 − 2/${mDen} =`, '', `${mDen - 2}/${mDen}`),
                eq2(`1 − 3/8 =`, '', '5/8'),
                eq2('7/5 − 2/5 =', '', '1'),
                eq2('9/7 − 4/7 =', '', '5/7'),
              ]
            : [
                eq2(`1 + 2/${mDen} =`, '', `${mDen + 2}/${mDen}`),
                eq2(`3/${mDen} + 2/${mDen} =`, '', `${5}/${mDen}`),
                eq2('2/5 + 3/5 =', '', '1'),
                eq2('1 + 1/4 =', '', '5/4'),
              ],
        }),
        word2Step(
          'Giải bài toán cơ bản về cộng, trừ phân số:',
          `Một đội công nhân sửa đường: ngày thứ nhất sửa được ${pN1}/4 quãng đường, ngày thứ hai sửa được ${pN2}/8 quãng đường. Hỏi cả hai ngày đội sửa được mấy phần quãng đường và còn lại mấy phần quãng đường chưa sửa?`,
          [`Ngày 1: ${pN1}/4 quãng đường`, `Ngày 2: ${pN2}/8 quãng đường`, 'Cả 2 ngày: ? · Còn lại: ?'],
          'Cả hai ngày đội công nhân sửa được số phần quãng đường là:',
          `${pN1}/4 + ${pN2}/8 = ${pN1 * 2}/8 + ${pN2}/8 = ${fmtFrac(sumN, 8)} (quãng đường)`,
          'Số phần quãng đường còn lại chưa sửa là:',
          `1 − ${fmtFrac(sumN, 8)} = ${fmtFrac(remN, 8)} (quãng đường)`,
          `Đáp số: Đã sửa ${fmtFrac(sumN, 8)}; còn lại ${fmtFrac(remN, 8)} quãng đường.`,
        ),
      ]
    }

    // lt
    return [
      mk('convenient', 'Tính bằng cách thuận tiện nhất với phân số (nhóm cùng mẫu số):', {
        items: [
          { label: 'a)', expr: '3/7 + 2/5 + 4/7 + 3/5', step1: '(3/7 + 4/7) + (2/5 + 3/5)', step2: '1 + 1', step3: '2' },
          { label: 'b)', expr: '5/9 + 1/4 + 4/9 + 3/4', step1: '(5/9 + 4/9) + (1/4 + 3/4)', step2: '1 + 1', step3: '2' },
        ],
      }),
      mk('fill', 'Tìm phân số thích hợp thay cho dấu ? (rút gọn tối giản):', {
        items: [
          eq2('? + 2/5 = 4/5 → ? =', '', '2/5'),
          eq2('7/8 − ? = 1/4 → ? =', '', '5/8'),
          eq2('1/3 + ? = 5/6 → ? =', '', '1/2'),
          eq2('? − 1/2 = 3/4 → ? =', '', '5/4'),
        ],
      }),
      makeMatch(rng, 'Nối phép tính phân số với kết quả tối giản:', [
        ['1/2 + 1/4', '3/4'],
        ['5/6 − 1/3', '1/2'],
        ['3/5 + 2/5', '1'],
        ['7/8 − 3/8', '1/2'],
      ]),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Phân số còn lại):', {
        question: 'Vòi thứ nhất chảy đầy 1/3 bể, vòi thứ hai chảy đầy 1/6 bể. Hỏi cả hai vòi cùng chảy trong 1 giờ được mấy phần bể và còn mấy phần bể chưa có nước?',
        answer: 'Cả hai vòi: 1/3 + 1/6 = 3/6 = 1/2 bể. Còn lại: 1 − 1/2 = 1/2 bể.',
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 12: PHÉP NHÂN, PHÉP CHIA PHÂN SỐ (BÀI 63–66)
  // =========================================================================
  if (['g4v2_frac_mul', 'g4v2_frac_div_op', 'g4v2_frac_of_num', 'g4v2_ch12_rev'].includes(kind)) {
    const isDiv = kind === 'g4v2_frac_div_op'
    const isOfNum = kind === 'g4v2_frac_of_num'
    const baseNum = rng.int(4, 12) * 5
    const fracN = rng.pick([2, 3, 4])
    const fracRes = (baseNum * fracN) / 5

    if (goal === 'kp') {
      return [
        mk('discovery', isDiv ? 'Khám phá · Phân số đảo ngược và phép chia phân số:' : isOfNum ? 'Khám phá · Quy tắc tìm phân số của một số:' : 'Khám phá · Quy tắc nhân hai phân số:', {
          badge: 'QUAN SÁT MẪU',
          exampleTitle: isDiv ? 'Lấy phân số thứ nhất nhân với phân số đảo ngược của phân số thứ hai' : isOfNum ? `Tìm ${fracN}/5 của ${baseNum}` : 'Nhân tử số với tử số, mẫu số với mẫu số',
          steps: isDiv
            ? [
                'Phân số đảo ngược của phân số 2/3 là 3/2 (đổi chỗ tử số và mẫu số).',
                'Quy tắc chia: 4/5 : 2/3 = 4/5 × 3/2 = 12/10 = 6/5.',
              ]
            : isOfNum
              ? [
                  `Muốn tìm ${fracN}/5 của ${baseNum}, ta lấy số đó nhân với phân số: ${baseNum} × ${fracN}/5 = (${baseNum} × ${fracN}) : 5 = ${fracRes}.`,
                  'Hoặc chia cho mẫu số rồi nhân với tử số: (số : mẫu) × tử.',
                ]
              : [
                  'Muốn nhân hai phân số, ta lấy tử số nhân với tử số, mẫu số nhân với mẫu số.',
                  'Ví dụ: 3/4 × 2/5 = (3 × 2)/(4 × 5) = 6/20 = 3/10.',
                ],
          formula: isDiv ? 'a/b : c/d = a/b × d/c' : isOfNum ? 'm/n của A = A × m/n = (A : n) × m' : 'a/b × c/d = (a × c)/(b × d)',
          blanks: [
            isDiv
              ? { pre: 'Phân số đảo ngược của phân số 5/7 là:', post: '', ans: '7/5' }
              : isOfNum
                ? { pre: '2/3 của 18 là:', post: '', ans: '12' }
                : { pre: 'Tính nhanh theo mẫu: 2/3 × 3/5 = 6/15 =', post: '(tối giản)', ans: '2/5' },
          ],
        }),
        mk('vizrow', 'Quan sát mô hình chia phần để hình dung phân số của một đại lượng:', {
          items: [
            { vizType: 'fracModel4', h: 110, params: { shape: 'strip', num: fracN, den: 5, showAnswer: true } },
            { vizType: 'fracModel4', h: 110, params: { shape: 'circle', num: 3, den: 4, showAnswer: true } },
          ],
        }),
        mk('truefalse', 'Nhận diện nhanh — Đúng ghi Đ, sai ghi S:', {
          items: [
            { text: 'Phân số đảo ngược của 4/9 là 9/4.', v: true },
            { text: '3/4 × 2/5 = 5/9.', v: false },
            { text: '3/4 của 20 kg là 15 kg.', v: true },
          ],
        }),
      ]
    }

    if (goal === 'hd') {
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
        mk('fill', 'Tính nhanh phân số của một số:', {
          items: [
            eq2('2/3 của 24 là:', '', '16'),
            eq2('3/5 của 45 kg là:', 'kg', '27'),
            eq2('5/6 của 1 giờ (60 phút) là:', 'phút', '50'),
            eq2('3/4 của 100 m là:', 'm', '75'),
          ],
        }),
        word2Step(
          'Giải bài toán tìm phân số của một số chuẩn SGK:',
          `Một mảnh vườn có diện tích ${baseNum} m². Người ta dành ${fracN}/5 diện tích mảnh vườn để trồng hoa hồng, phần còn lại trồng rau xanh. Tính diện tích trồng hoa hồng và diện tích trồng rau xanh.`,
          [`Tổng diện tích: ${baseNum} m²`, `Trồng hoa: ${fracN}/5 mảnh vườn`, 'Hoa: ? m² · Rau: ? m²'],
          'Diện tích phần đất trồng hoa hồng là:',
          `${baseNum} × ${fracN} : 5 = ${fracRes} (m²)`,
          'Diện tích phần đất trồng rau xanh là:',
          `${baseNum} − ${fracRes} = ${baseNum - fracRes} (m²)`,
          `Đáp số: Hoa hồng: ${fracRes} m²; Rau xanh: ${baseNum - fracRes} m².`,
        ),
      ]
    }

    // lt
    const safeLen = rng.pick([12, 16, 20, 24, 28, 32])
    const safeWid = (safeLen * 3) / 4
    const remPages = rng.pick([24, 30, 36, 42, 48])
    return [
      mk('convenient', 'Tính bằng cách thuận tiện (tính chất phân phối với phân số):', {
        items: [
          { label: 'a)', expr: '3/5 × 4/7 + 3/5 × 3/7', step1: '3/5 × (4/7 + 3/7)', step2: '3/5 × 1', step3: '3/5' },
          { label: 'b)', expr: '5/8 × 7/9 + 5/8 × 2/9', step1: '5/8 × (7/9 + 2/9)', step2: '5/8 × 1', step3: '5/8' },
        ],
      }),
      mk('fill', 'Tìm phân số ẩn ? trong phép nhân, phép chia phân số:', {
        items: [
          eq2('? × 2/3 = 4/9 → ? =', '', '2/3'),
          eq2('5/6 : ? = 5/3 → ? =', '', '1/2'),
          eq2('? : 3/4 = 8/9 → ? =', '', '2/3'),
        ],
      }),
      word3Step(
        'Bài toán thực tế nâng cao (Phân số kết hợp hình học):',
        `Một thửa ruộng hình chữ nhật có chiều dài ${safeLen} m, chiều rộng bằng 3/4 chiều dài. Tính chu vi và diện tích thửa ruộng đó.`,
        [`Chiều dài: ${safeLen} m`, 'Chiều rộng: 3/4 chiều dài', 'Chu vi: ? m · Diện tích: ? m²'],
        'Chiều rộng thửa ruộng hình chữ nhật là:',
        `${safeLen} × 3 : 4 = ${safeWid} (m)`,
        'Chu vi thửa ruộng hình chữ nhật là:',
        `(${safeLen} + ${safeWid}) × 2 = ${(safeLen + safeWid) * 2} (m)`,
        'Diện tích thửa ruộng hình chữ nhật là:',
        `${safeLen} × ${safeWid} = ${safeLen * safeWid} (m²)`,
        `Đáp số: Chu vi ${(safeLen + safeWid) * 2} m; Diện tích ${safeLen * safeWid} m².`,
      ),
      mk('g4_logicquiz', 'Góc Thử thách Đố em! (Tư duy ngược phân số):', {
        question: `An đọc một quyển truyện. Ngày thứ nhất An đọc được 2/5 số trang, còn lại ${remPages} trang chưa đọc. Hỏi quyển truyện đó có tất cả bao nhiêu trang?`,
        answer: `Số trang còn lại ứng với 1 − 2/5 = 3/5 quyển truyện. Tổng số trang: ${remPages} : 3 × 5 = ${(remPages / 3) * 5} trang.`,
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 13: ÔN TẬP CUỐI NĂM (BÀI 67–73)
  // =========================================================================
  const bigAddA = rng.int(240000, 620000), bigAddB = rng.int(125000, 290000)
  const mulA = rng.int(215, 520), mulB = rng.int(14, 36)
  const divQ = rng.int(18, 42)
  const finMil = rng.int(12, 85) * 1000000 + rng.int(105, 895) * 1000 + rng.int(15, 95)
  const finAvg = rng.pick([25, 30, 35, 40, 45])

  if (goal === 'kp') {
    const finDeg = rng.pick([45, 60, 120, 135, 150])
    const b1 = rng.int(4, 8) * 5, b2 = rng.int(5, 9) * 5, b3 = rng.int(3, 7) * 5, b4 = rng.int(6, 10) * 5
    const bSum = b1 + b2 + b3 + b4
    return [
      mk('discovery', 'Khám phá · Hệ thống hóa kiến thức trọng tâm Cả năm Toán 4 – KNTT:', {
        badge: 'TỔNG HỢP CUỐI NĂM',
        exampleTitle: 'Sơ đồ tổng ôn 5 mảng kiến thức cốt lõi Lớp 4',
        steps: [
          '1. Số tự nhiên đến lớp triệu: Đọc, viết, so sánh, làm tròn, số chẵn/lẻ, biểu thức chữ.',
          '2. Bốn phép tính số tự nhiên: Nhân/chia 2 chữ số, tính thuận tiện, trung bình cộng, Tổng – Hiệu, Rút về đơn vị.',
          '3. Phân số: Rút gọn, quy đồng, so sánh, cộng – trừ – nhân – chia phân số, tìm phân số của một số.',
          '4. Hình học – Đo lường – Thống kê: Góc, vuông góc, song song, bình hành, thoi; tấn/tạ/yến, m²/dm²/cm²/mm², thế kỉ; biểu đồ cột & xác suất.',
        ],
        formula: 'Vững quy tắc → Thạo kĩ năng tính toán → Tự tin giải bài toán thực tế!',
        blanks: [
          { pre: 'Rút gọn phân số 18/24 về tối giản:', post: '', ans: '3/4' },
          { pre: `Trung bình cộng của ${finAvg - 10}; ${finAvg}; ${finAvg + 10} là:`, post: '', ans: String(finAvg) },
        ],
      }),
      kind === 'g4v2_fin_geomeas'
        ? mk('vizrow', 'Quan sát các hình học trọng tâm lớp 4 và gọi tên:', {
            items: [
              { vizType: 'protractor', h: 125, params: { deg: finDeg, showProtractor: true, vertex: 'O', ray1: 'x', ray2: 'y' } },
              { vizType: 'geo4', h: 125, params: { mode: 'parallelogram', showMarks: true } },
              { vizType: 'geo4', h: 125, params: { mode: 'rhombus', showMarks: true } },
            ],
          })
        : kind === 'g4v2_fin_stats'
          ? mk('barchart', 'Ôn đọc biểu đồ cột thống kê cuối năm:', {
              chartTitle: 'Số điểm 10 tuần cuối năm của 4 tổ',
              unit: 'điểm',
              hideValues: false,
              bars: [
                { label: 'Tổ 1', value: b1 },
                { label: 'Tổ 2', value: b2 },
                { label: 'Tổ 3', value: b3 },
                { label: 'Tổ 4', value: b4 },
              ],
              questions: [
                { q: 'Tổng số điểm 10 của cả 4 tổ là bao nhiêu?', ans: `${bSum} điểm` },
                { q: 'Trung bình mỗi tổ đạt bao nhiêu điểm 10?', ans: `${bSum % 4 === 0 ? bSum / 4 : (bSum / 4).toFixed(1)} điểm` },
              ],
            })
          : mk('placeclass', 'Ôn tập cấu tạo số đến lớp triệu (Hàng và Lớp):', {
              rows: [
                { num: String(finMil), hide: 'read', read: '' },
                { num: String(rng.int(2, 9) * 1000000 + rng.int(10, 450) * 1000 + 605), hide: 'digits', read: '' },
              ],
            }),
      mk('truefalse', 'Kiểm tra nhanh kiến thức cả năm — Đúng ghi Đ, sai ghi S:', {
        items: [
          { text: '3/4 + 1/8 = 7/8.', v: true },
          { text: '2 m² 5 dm² bằng 25 dm².', v: false },
          { text: 'Hình thoi có hai đường chéo vuông góc với nhau.', v: true },
        ],
      }),
    ]
  }

  if (goal === 'hd') {
    return [
      mk('vertical', 'Ôn tập cuối năm – Đặt tính rồi tính (Cộng, Nhân 2 chữ số):', {
        items: [
          { a: String(bigAddA), b: String(bigAddB), op: '+' },
          { a: String(mulA), b: String(mulB), op: '×' },
        ],
      }),
      mk('longdiv', 'Đặt tính chia cho số có hai chữ số:', {
        items: [
          { dividend: String(24 * divQ), divisor: '24' },
          { dividend: String(32 * rng.int(15, 36) + 5), divisor: '32' },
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
      mk('unitconv4', 'Đổi đơn vị đo đại lượng tổng hợp:', {
        items: [
          { label: 'a)', left: '3 tấn 4 tạ', ans: '3 400', unit: 'kg' },
          { label: 'b)', left: '5 m² 20 dm²', ans: '520', unit: 'dm²' },
          { label: 'c)', left: '2 phút 45 giây', ans: '165', unit: 'giây' },
          { label: 'd)', left: 'Năm 2026 thuộc thế kỉ', ans: 'XXI', unit: '' },
        ],
      }),
    ]
  }

  // lt (Ôn tập cuối năm tổng hợp nâng cao & trò chơi)
  const gHalf = rng.pick([48, 54, 60, 66, 72])
  const gDiff = rng.pick([6, 12, 18])
  const gLen = (gHalf + gDiff) / 2
  const gWid = gHalf - gLen
  const gArea = gLen * gWid
  const gFlower = (gArea * 2) / 3
  const cMult = rng.int(25, 78)
  return [
    mk('convenient', 'Tính bằng cách thuận tiện nhất (Số tự nhiên & Phân số):', {
      items: [
        { label: 'a)', expr: `125 × ${cMult} × 8`, step1: `(125 × 8) × ${cMult}`, step2: `1 000 × ${cMult}`, step3: fmtVN(1000 * cMult) },
        { label: 'b)', expr: '4/9 × 5/7 + 4/9 × 2/7', step1: '4/9 × (5/7 + 2/7)', step2: '4/9 × 1', step3: '4/9' },
      ],
    }),
    mk('g4_balance', 'So sánh tổng hợp cuối năm (điền >, <, =):', {
      items: [
        { kind: 'frac', n1: 5, d1: 6, n2: 7, d2: 9 },
        { left: '4 tấn 50 kg', right: '4 050 kg', sym: '=' },
        { left: '3 m² 8 dm²', right: '380 dm²', sym: '<' },
        { kind: 'frac', n1: 8, d1: 12, n2: 2, d2: 3 },
      ],
    }),
    word3Step(
      'Bài toán tổng hợp nâng cao (Tổng – Hiệu kết hợp Phân số):',
      `Một khu vườn hình chữ nhật có nửa chu vi là ${gHalf} m, chiều dài hơn chiều rộng ${gDiff} m. Người ta dùng 2/3 diện tích khu vườn để trồng cây ăn quả. Tính diện tích phần đất trồng cây ăn quả đó.`,
      [`Nửa chu vi: ${gHalf} m · Dài hơn rộng: ${gDiff} m`, 'Trồng cây ăn quả: 2/3 diện tích', 'Diện tích trồng cây: ? m²'],
      'Chiều dài khu vườn là:',
      `(${gHalf} + ${gDiff}) : 2 = ${gLen} (m); Chiều rộng là: ${gHalf} − ${gLen} = ${gWid} (m)`,
      'Diện tích toàn bộ khu vườn là:',
      `${gLen} × ${gWid} = ${gArea} (m²)`,
      'Diện tích phần đất trồng cây ăn quả là:',
      `${gArea} × 2 : 3 = ${gFlower} (m²)`,
      `Đáp số: ${gFlower} m².`,
    ),
    mk('g4_crossword', 'Trò chơi giải ô chữ Tổng kết Năm học — Tìm từ khóa:', {
      items: [
        { letter: 'V', expr: '25 × 4', ans: '100' },
        { letter: 'Ư', expr: '480 : 12', ans: '40' },
        { letter: 'Ợ', expr: '1 250 × 2', ans: '2 500' },
        { letter: 'T', expr: '900 − 450', ans: '450' },
        { letter: 'S', expr: '360 : 6', ans: '60' },
        { letter: 'Ó', expr: '125 × 8', ans: '1 000' },
        { letter: 'N', expr: '50 × 6', ans: '300' },
        { letter: 'G', expr: '720 : 8', ans: '90' },
      ],
    }),
  ]
}
